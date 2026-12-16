import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import stripe from "@/lib/stripe";
import Order from "@/models/Order";
import Cart from "@/models/Cart";
import Product from "@/models/Product";
import mongoose from "mongoose";

export async function POST(request: Request) {

    const body = await request.text();

    const signature = request.headers.get("stripe-signature");

    if (!signature) {
        return NextResponse.json(
            { message: "Missing Stripe signature" },
            { status: 400 }
        );
    }

    let event;

    try {
        event = stripe.webhooks.constructEvent(
            body,
            signature,
            process.env.STRIPE_WEBHOOK_SECRET!
        );
    } catch (error) {
        console.error("Webhook signature verification failed:", error);

        return NextResponse.json(
            { message: "Invalid signature" },
            { status: 400 }
        );
    }

    try {
        await connectDB();
        if (event.type === "checkout.session.completed") {
            const checkoutSession = event.data.object;

            if (checkoutSession.payment_status === "paid") {

                const dbSession = await mongoose.startSession();

                try {
                    await dbSession.withTransaction(async () => {
                        // Find the pending order
                        const order = await Order.findOne({
                            stripeSessionId: checkoutSession.id,
                        }).session(dbSession);

                        if (!order) {
                            throw new Error("Order not found");
                        }

                        // Prevent duplicate stock deduction
                        if (order.paymentStatus === "paid") {
                            return;
                        }

                        // Reduce stock for every purchased product
                        for (const item of order.items) {
                            const result = await Product.updateOne(
                                {
                                    _id: item.productId,
                                    quantity: { $gte: item.quantity },
                                },
                                {
                                    $inc: { quantity: -item.quantity },
                                },
                                { session: dbSession }
                            );

                            if (result.modifiedCount !== 1) {
                                throw new Error(
                                    `Insufficient stock for product ${item.productId}`
                                );
                            }
                        }

                        // Update payment status
                        order.paymentStatus = "paid";

                        order.stripePaymentIntentId =
                            typeof checkoutSession.payment_intent === "string"
                                ? checkoutSession.payment_intent
                                : checkoutSession.payment_intent?.id;

                        await order.save({ session: dbSession });

                        // Empty cart items
                        await Cart.findOneAndUpdate(
                            { userId: order.userId },
                            { $set: { items: [] } },
                            { session: dbSession }
                        );
                    });

                    console.log("Order processed successfully:", checkoutSession.id);
                } finally {
                    await dbSession.endSession();
                }
            }
        }

        return NextResponse.json({ received: true });
    } catch (error) {
        console.error("Webhook processing error:", error);

        return NextResponse.json(
            { message: "Webhook processing failed" },
            { status: 500 }
        );
    }
}