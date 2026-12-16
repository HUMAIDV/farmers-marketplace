import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { getAuthUser } from "@/lib/auth";
import Cart from "@/models/Cart";
import Product from "@/models/Product";
import stripe from "@/lib/stripe";
import Order from "@/models/Order";

export async function POST(request: Request) {
    try {
        await connectDB();

        const authUser = getAuthUser(request);

        if (!authUser) {
            return NextResponse.json(
                { message: "Unauthorized" },
                { status: 401 }
            );
        }

        if (authUser.role !== "buyer") {
            return NextResponse.json(
                { message: "Only buyers can checkout" },
                { status: 403 }
            );
        }

        const cart = await Cart.findOne({
            userId: authUser.userId,
        }).populate("items.productId");

        if (!cart || cart.items.length === 0) {
            return NextResponse.json(
                { message: "Your cart is empty" },
                { status: 400 }
            );
        }

        const lineItems = [];

        for (const item of cart.items) {
            const product = item.productId;

            if (!product) {
                return NextResponse.json(
                    { message: "A product in your cart no longer exists" },
                    { status: 400 }
                );
            }

            if (product.quantity < item.quantity) {
                return NextResponse.json(
                    {
                        message: `${product.name} has insufficient stock`,
                    },
                    { status: 400 }
                );
            }

            if (product.price <= 0) {
                return NextResponse.json(
                    { message: `Invalid price for ${product.name}` },
                    { status: 400 }
                );
            }

            lineItems.push({
                price_data: {
                    currency: "inr",
                    product_data: {
                        name: product.name,
                    },
                    unit_amount: Math.round(product.price * 100),
                },
                quantity: item.quantity,
            });
        }

        const session = await stripe.checkout.sessions.create({
            line_items: lineItems,
            mode: "payment",
            success_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/products`,
            metadata: {
                userId: authUser.userId,
            },
        });

        await Order.create({
            userId: authUser.userId,

            items: cart.items.map((item: any) => ({
                productId: item.productId._id,
                name: item.productId.name,
                price: item.productId.price,
                quantity: item.quantity,
                image: item.productId.image,
            })),

            totalAmount: cart.items.reduce(
                (total: number, item: any) =>
                    total + item.productId.price * item.quantity,
                0
            ),

            stripeSessionId: session.id,
            paymentStatus: "pending",
        });

        return NextResponse.json({
            url: session.url,
        });
    } catch (error) {
        console.error("Checkout error:", error);

        return NextResponse.json(
            { message: "Failed to create checkout session" },
            { status: 500 }
        );
    }
}