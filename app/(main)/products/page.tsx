import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import connectDB from "@/lib/db";
import Product from "@/models/Product";
import User from "@/models/User";
import ProductFilters from "./ProductFilters";
import { notFound } from "next/navigation";

async function ProductsList({
  searchParams,
}: {
  searchParams: Promise<{
    category?: string;
    location?: string;
    minPrice?: string;
    maxPrice?: string;
  }>;
}) {
  await connection();

  const params = await searchParams;

  await connectDB();

  const filter: any = {};

  if (params.category) {
    filter.category = params.category;
  }

  if (params.location) {
    filter.location = {
      $regex: params.location,
      $options: "i",
    };
  }

  if (params.minPrice || params.maxPrice) {
    filter.price = {};

    if (params.minPrice) {
      filter.price.$gte = Number(params.minPrice);
    }

    if (params.maxPrice) {
      filter.price.$lte = Number(params.maxPrice);
    }
  }

  const products = await Product.find(filter)
    .populate({
      path: "farmerId",
      model: User,
      select: "name location",
    })
    .sort({ createdAt: -1 })
    .lean();

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
      {/* Heading */}
      <div className="mb-10">
        <p className="sm:text-xl text-sm font-semibold uppercase tracking-widest text-green-700">
          Explore our marketplace
        </p>

        <h1 className="mt-3 text-2xl sm:text-4xl font-bold text-[#183b2a]">
          Fresh From Local Farms
        </h1>

        <p className="sm:text-xl text-xs mt-3 text-gray-500">
          Discover quality produce directly from farmers near you.
        </p>
      </div>

      {/* Filters */}
      <ProductFilters />

      {/* Results */}
      <div className="mb-6 mt-10 flex items-center justify-between">
        <h2 className="sm:text-xl text-sm font-bold text-[#183b2a]">
          Available Products
        </h2>

        <p className="sm:text-sm text-xs text-gray-500">
          {products.length} products found
        </p>
      </div>

      {products.length === 0 ?
      (
        <div className="rounded-2xl bg-[#f5f8ef] px-6 py-20 text-center">
          <div className="text-5xl">🌾</div>

          <h3 className="mt-5 text-2xl font-bold text-[#183b2a]">
            No products found
          </h3>

          <p className="mt-3 text-gray-500">
            Try changing your filters or check back later.
          </p>

          <Link
            href="/products"
            className="mt-6 inline-block rounded-xl bg-[#285c38] px-6 py-3 font-semibold text-white hover:bg-[#1e482b]"
          >
            View All Products
          </Link>
        </div>
      ) :
       (
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product: any) => (
            <Link
              key={product._id.toString()}
              href={`/products/${product._id}`}
              className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="h-60 overflow-hidden bg-[#f5f8ef]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold capitalize text-green-800">
                    {product.category}
                  </span>

                  <span
                    className={`text-xs font-medium ${
                      product.quantity > 0
                        ? "text-green-700"
                        : "text-red-500"
                    }`}
                  >
                    {product.quantity > 0 ? "In Stock" : "Out of Stock"}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold text-[#183b2a]">
                  {product.name}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  📍 {product.farmerId.location}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                  <div>
                    <p className="text-xl font-bold text-green-800">
                      ₹{product.price} / kg.
                    </p>

                    <p className="text-xs text-gray-500">
                      {product.quantity} available
                    </p>
                  </div>

                  <span className="font-semibold text-green-700">
                    View Details →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{
    category?: string;
    location?: string;
    minPrice?: string;
    maxPrice?: string;
  }>;
}) {
  return (
    <main className="min-h-screen bg-[#fafbf7]">
      <Suspense
        fallback={
          <div className="p-10 text-center text-gray-500">
            Loading products...
          </div>
        }
      >
        <ProductsList searchParams={searchParams} />
      </Suspense>
    </main>
  );
}