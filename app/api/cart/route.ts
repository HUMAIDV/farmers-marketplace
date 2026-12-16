import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Cart from "@/models/Cart";
import Product from "@/models/Product";
import { getAuthUser } from "@/lib/auth";
import mongoose from "mongoose";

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
        { message: "Only buyers can add products to cart" },
        { status: 403 }
      );
    }

    const { productId, quantity = 1 } = await request.json();

    if (
      !mongoose.Types.ObjectId.isValid(productId) ||
      !Number.isInteger(quantity) ||
      quantity < 1
    ) {
      return NextResponse.json(
        { message: "Invalid product ID or quantity" },
        { status: 400 }
      );
    }

    const product = await Product.findById(productId);

    if (!product) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 }
      );
    }

    if (product.quantity < quantity) {
      return NextResponse.json(
        { message: "Insufficient product stock" },
        { status: 400 }
      );
    }

    let cart = await Cart.findOne({ userId: authUser.userId });

    if (!cart) {
      cart = new Cart({
        userId: authUser.userId,
        items: [],
      });
    }

    const existingItem = cart.items.find(
      (item: any) => item.productId.toString() === productId
    );

    if (existingItem) {
      const newQuantity = existingItem.quantity + quantity;

      if (newQuantity > product.quantity) {
        return NextResponse.json(
          { message: "Requested quantity exceeds available stock" },
          { status: 400 }
        );
      }

      existingItem.quantity = newQuantity;
    } else {
      cart.items.push({
        productId: product._id,
        quantity,
      });
    }

    await cart.save();

    await cart.populate({
      path: "items.productId",
      model: Product,
    });

    return NextResponse.json(
      {
        message: "Product added to cart successfully",
        cart,
      },
      { status: 200 }
    );

  } catch (error) {
    console.error("Add to cart error:", error);

    return NextResponse.json(
      { message: "Failed to add product to cart" },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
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
        { message: "Only buyers can view their cart" },
        { status: 403 }
      );
    }

    const cart = await Cart.findOne({ userId: authUser.userId }).populate({
      path: "items.productId",
      model: Product,
    });

    return NextResponse.json(
      {
        message: "Cart retrieved successfully",
        cart,
      },
      { status: 200 },
    );

  } catch (error) {
    console.error("View cart error:", error);

    return NextResponse.json(
      { message: "Failed to retrieve cart" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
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
        { message: "Only buyers can update their cart" },
        { status: 403 }
      );
    }

    const { productId, quantity = 1 } = await request.json();

    if (!productId || !mongoose.Types.ObjectId.isValid(productId) || !Number.isInteger(quantity) || quantity < 1) {
      return NextResponse.json(
        { message: "Invalid request payload" },
        { status: 400 }
      );
    }

    const product = await Product.findById(productId);

    if (!product) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 }
      );
    }

    if (quantity > product.quantity) {
      return NextResponse.json(
        { message: "Requested quantity exceeds available stock" },
        { status: 400 }
      );
    }

    const cart = await Cart.findOneAndUpdate(
      { userId: authUser.userId, "items.productId": productId },
      { $set: { "items.$.quantity": quantity } },
      { new: true }
    );

    if (!cart) {
      return NextResponse.json(
        { message: "Cart or product not found" },
        { status: 404 }
      );
    }

    await cart.populate({
      path: "items.productId",
      model: Product,
    });

    return NextResponse.json(
      {
        message: "Cart updated successfully",
        cart,
      },
      { status: 200 }
    );

  } catch (error) {
    console.error("Update cart error:", error);

    return NextResponse.json(
      { message: "Failed to update cart" },
      { status: 500 }
    );
  }
}


export async function DELETE(request: Request) {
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
        { message: "Only buyers can delete items from their cart" },
        { status: 403 }
      );
    }

    const { productId } = await request.json();

    if (!productId || !mongoose.Types.ObjectId.isValid(productId)) {
      return NextResponse.json(
        { message: "Invalid request payload" },
        { status: 400 }
      );
    }

    const product = await Product.findById(productId);

    if (!product) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 }
      );
    }

    const cart = await Cart.findOneAndUpdate(
      { userId: authUser.userId },
      {
        $pull: {
          items: { productId: productId },
        },
      },
      { new: true }
    );

    if (!cart) {
      return NextResponse.json(
        { message: "Cart or product not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        message: "Item removed from cart successfully",
        cart,
      },
      { status: 200 }
    );

  } catch (error) {
    console.error("Delete item from cart error:", error);

    return NextResponse.json(
      { message: "Failed to delete item from cart" },
      { status: 500 }
    );
  }
}