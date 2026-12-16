import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { getAuthUser } from "@/lib/auth";
import Order from "@/models/Order";
import Product from "@/models/Product";
import mongoose from "mongoose";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const authUser = getAuthUser(request);

    if (!authUser) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    if (authUser.role !== "farmer") {
      return NextResponse.json(
        { message: "Forbidden" },
        { status: 403 }
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { message: "Invalid order ID" },
        { status: 400 }
      );
    }

    const { orderStatus } = await request.json();

    if (!["shipped", "delivered"].includes(orderStatus)) {
      return NextResponse.json(
        { message: `Invalid order status` },
        { status: 400 },
      );
    }

    await connectDB();

    const order = await Order.findById(id);

    if (!order) {
      return NextResponse.json(
        { message: "Order not found" },
        { status: 404 }
      );
    }

    if (order.paymentStatus !== "paid") {
      return NextResponse.json(
        { message: "Order has not been paid" },
        { status: 400 }
      );
    }

    // Get the products belonging to this farmer.
    const productIds = order.items.map((item: any) => item.productId);

    const farmerProducts = await Product.find({
      _id: { $in: productIds },
      farmerId: authUser.userId,
    }).select("_id");

    if (farmerProducts.length === 0) {
      return NextResponse.json(
        { message: "You cannot update this order" },
        { status: 403 }
      );
    }

    // Basic status transition validation.
    if (
      orderStatus === "shipped" &&
      order.orderStatus !== "processing"
    ) {
      return NextResponse.json(
        { message: "Order cannot be marked as shipped" },
        { status: 400 }
      );
    }

    if (
      orderStatus === "delivered" &&
      order.orderStatus !== "shipped"
    ) {
      return NextResponse.json(
        { message: "Order must be shipped first" },
        { status: 400 }
      );
    }

    order.orderStatus = orderStatus;
    await order.save();

    return NextResponse.json({
      message: "Order status updated",
      order,
    });
  } catch (error) {
    console.error("Update order status error:", error);

    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}