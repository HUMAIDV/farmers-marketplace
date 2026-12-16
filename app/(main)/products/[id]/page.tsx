import { connection } from "next/server";
import { notFound, redirect } from "next/navigation";
import mongoose from "mongoose";

import connectDB from "@/lib/db";
import Product from "@/models/Product";
import User from "@/models/User";

import AddToCartButton from "./AddToCartButton";

import { Suspense } from "react";
import Link from "next/link";

async function ProductData({ id }: { id: string }) {
  await connection();
  await connectDB();

  if (!mongoose.Types.ObjectId.isValid(id)) {
    notFound()
  }

  const product: any = await Product.findById(id)
    .populate({
      path: "farmerId",
      model: User,
      select: "name location",
    })
    .lean();

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#fafbf7] px-6 py-12 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Breadcrumb */}
        <div className="mb-8 text-sm text-gray-500">
          <Link href="/products" className="hover:text-green-700">
            Products
          </Link>
          <span className="mx-2">/</span>
          <Link href={`/products?category=${product.category}`} className="hover:text-green-700 capitalize">{product.category}</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-800">{product.name}</span>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">

          {/* Product Image */}
          <div className="overflow-hidden rounded-3xl bg-white shadow-sm max-h-fit">
            <img
              src={product.image}
              alt={product.name}
              className="h-[350px] w-full object-cover sm:h-[500px]"
            />
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">

            <span className="w-fit rounded-full bg-green-100 px-4 py-2 text-sm font-semibold capitalize text-green-800">
              {product.category}
            </span>

            <h1 className="mt-5 text-4xl font-bold text-[#183b2a] sm:text-5xl">
              {product.name}
            </h1>

            <p className="mt-4 text-gray-500">
              📍 {product.farmerId.location}
            </p>

            <div className="mt-8">
              <p className="text-4xl font-bold text-green-800">
                ₹{product.price}
              </p>

              <p className="mt-2 text-sm text-gray-500">
                Per unit
              </p>
            </div>

            <div className="mt-7 flex items-center gap-3">
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  product.quantity > 0 ? "bg-green-500" : "bg-red-500"
                }`}
              />

              <p className="font-medium text-gray-700">
                {product.quantity > 0
                  ? `${product.quantity} units available`
                  : "Currently out of stock"}
              </p>
            </div>

            {/* Description */}
            <div className="mt-8 border-t border-gray-200 pt-7">
              <h2 className="text-lg font-bold text-[#183b2a]">
                Product Description
              </h2>

              <p className="mt-3 leading-7 text-gray-600">
                {product.description}
              </p>
            </div>

            {/* Farmer Information */}
            <div className="mt-8 rounded-2xl bg-[#f0f5e9] p-5">
              <p className="text-sm font-semibold uppercase tracking-wider text-green-700">
                Sold by
              </p>

              <h3 className="mt-2 text-lg font-bold text-[#183b2a]">
                👨‍🌾 {product.farmerId?.name || "Local Farmer"}
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                {product.farmerId?.location || product.location}
              </p>
            </div>

            {/* Add to Cart */}
            <div className="mt-8">
              {product.quantity > 0 ? (
                <AddToCartButton
                  productId={product._id.toString()}
                />
              ) : (
                <button
                  disabled
                  className="w-full cursor-not-allowed rounded-xl bg-gray-300 px-6 py-4 font-semibold text-gray-600"
                >
                  Out of Stock
                </button>
              )}
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}

async function ProductPageContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <ProductData id={id} />;
}

export default function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<p className="p-10 text-center text-gray-500">Loading product...</p>}>
      <ProductPageContent params={params} />
    </Suspense>
  );
}