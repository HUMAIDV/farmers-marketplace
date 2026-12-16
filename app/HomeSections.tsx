import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import connectDB from "@/lib/db";
import Product from "@/models/Product";
import User from "@/models/User";
import { getCurrentUser } from "@/lib/server-auth";

async function FeaturedProducts() {
  await connection();
  await connectDB();

  const products = await Product.find()
    .populate({
      path: "farmerId",
      model: User,
      select: "name location",
    })
    .sort({ createdAt: -1 })
    .limit(6)
    .lean();

  return (
    <section className="bg-white px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-semibold uppercase tracking-widest text-green-700">
              Fresh from the farms
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#183b2a] sm:text-4xl">
              Featured Products
            </h2>
            <p className="mt-3 text-gray-500">
              Discover fresh produce recently added by local farmers.
            </p>
          </div>

          <Link
            href="/products"
            className="font-semibold text-green-800 transition hover:text-green-600"
          >
            View All Products →
          </Link>
        </div>

        {products.length === 0 ? (
          <div className="mt-12 rounded-2xl bg-[#f5f8ef] p-10 text-center">
            <p className="text-gray-600">
              No products available yet. Check back soon!
            </p>
          </div>
        ) : (
          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product: any) => (
              <Link
                key={product._id.toString()}
                href={`/products/${product._id}`}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="h-56 overflow-hidden bg-[#f5f8ef]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-5">
                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold capitalize text-green-800">
                    {product.category}
                  </span>

                  <h3 className="mt-4 text-xl font-bold text-[#183b2a]">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    📍 {product.location}
                  </p>

                  <div className="mt-5 flex items-center justify-between">
                    <p className="text-xl font-bold text-green-800">
                      ₹{product.price}
                      <span className="ml-1 text-sm font-normal text-gray-500">
                        / unit
                      </span>
                    </p>

                    <span className="font-semibold text-green-700">
                      View →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function BrowseCategories() {
  const categories = [
    {
      name: "Fruits",
      value: "fruits",
      emoji: "🍎",
      description: "Fresh and seasonal fruits",
    },
    {
      name: "Vegetables",
      value: "vegetables",
      emoji: "🥦",
      description: "Farm-fresh vegetables",
    },
    {
      name: "Dairy",
      value: "dairy",
      emoji: "🥛",
      description: "Fresh dairy products",
    },
    {
      name: "Grains",
      value: "grains",
      emoji: "🌾",
      description: "Naturally grown grains",
    },
  ];

  return (
    <section className="bg-[#f5f8ef] px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="font-semibold uppercase tracking-widest text-green-700">
            Explore our marketplace
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#183b2a] sm:text-4xl">
            Browse by Category
          </h2>

          <p className="mt-3 text-gray-500">
            Find exactly what you need, straight from local farms.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.value}
              href={`/products?category=${category.value}`}
              className="group rounded-2xl border border-green-100 bg-white p-8 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-lg"
            >
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#f0f6e8] text-4xl transition group-hover:scale-110">
                {category.emoji}
              </div>

              <h3 className="mt-5 text-xl font-bold text-[#183b2a]">
                {category.name}
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                {category.description}
              </p>

              <p className="mt-5 font-semibold text-green-700">
                Explore →
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const benefits = [
    {
      emoji: "🌱",
      title: "Fresh Produce",
      description:
        "Discover fresh, seasonal produce sourced directly from local farms.",
    },
    {
      emoji: "👨‍🌾",
      title: "Support Local Farmers",
      description:
        "Every purchase helps local farmers grow their businesses and communities.",
    },
    {
      emoji: "🤝",
      title: "Direct Purchasing",
      description:
        "Connect directly with farmers and make your purchases through one marketplace.",
    },
  ];

  return (
    <section className="bg-white px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="font-semibold uppercase tracking-widest text-green-700">
            The difference is natural
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#183b2a] sm:text-4xl">
            Why Choose Us?
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-gray-500">
            We're making it easier to bring farmers and customers together.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-2xl bg-[#f5f8ef] p-8 text-center transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="text-5xl">{benefit.emoji}</div>

              <h3 className="mt-6 text-xl font-bold text-[#183b2a]">
                {benefit.title}
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FarmerCTA() {
  return (
    <section className="bg-[#183b2a] px-6 py-20 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 rounded-3xl bg-[#285c38] px-8 py-14 text-center sm:px-14 lg:flex-row lg:text-left">
        <div className="max-w-2xl">
          <p className="font-semibold uppercase tracking-widest text-green-200">
            Grow with us
          </p>

          <h2 className="mt-4 sm:text-3xl text-lg font-bold leading-tight text-white sm:text-4xl">
            Are You a Farmer?
            <br />
            Bring Your Harvest to More People.
          </h2>

          <p className="mt-5 sm:text-md text-sm leading-7 text-green-100">
            Join our marketplace, showcase your fresh produce, and connect
            with customers looking for quality local products.
          </p>
        </div>

        <Link
          href="/register"
          className="shrink-0 rounded-xl bg-white px-8 py-4 font-bold text-[#183b2a] shadow-lg transition hover:-translate-y-1 hover:bg-green-50"
        >
          Join as a Farmer →
        </Link>
      </div>
    </section>
  );
}

export const instant = false;

export default async function HomeSections() {

  const user = await getCurrentUser();

  return (
    <>
      <Suspense
        fallback={
          <div className="px-6 py-20 text-center text-gray-500">
            Loading featured products...
          </div>
        }
      >
        <FeaturedProducts />
      </Suspense>

      <BrowseCategories />
      <WhyChooseUs />
      {user?.role !== 'farmer' && (
        <FarmerCTA />
      )}
    </>
  );
}