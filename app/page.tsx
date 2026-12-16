import Link from "next/link";
import HomeSections from "./HomeSections";
import Navbar from "@/components/Navbar";
import { getCurrentUser } from "@/lib/server-auth";
import BottomNavbar from "@/components/BottomNavbar";

export const instant = false;

export default async function Home() {

  const user = await getCurrentUser();

  return (
    <main>
      <Navbar />
      <section className="relative overflow-hidden bg-[#f5f8ef] mt-10">
        <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:px-10">

          {/* Left Content */}
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-white px-4 py-2 text-sm font-medium text-green-800 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-green-500"></span>
              Fresh from local farms
            </span>

            <h1 className="mt-7 sm:text-5xl text-4xl font-bold leading-[1.15] tracking-tight text-[#183b2a] sm:text-6xl lg:text-7xl">
              Good Food.
              <br />
              <span className="text-[#6b9b45]">Grown Locally.</span>
              <br />
              Delivered Fresh.
            </h1>

            <p className="mt-6 max-w-lg sm:text-lg text-md leading-8 text-gray-600">
              Discover fresh, seasonal produce directly from local farmers.
              Support your community while bringing nature's goodness to your
              table.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/products"
                className="rounded-xl bg-[#285c38] px-7 py-4 font-semibold text-white shadow-lg shadow-green-900/20 transition hover:-translate-y-1 hover:bg-[#1e482b]"
              >
                Explore Products →
              </Link>
            {user?.role !== 'farmer' && (

              <Link
              href="/register"
              className="rounded-xl border border-[#285c38] px-7 py-4 font-semibold text-[#285c38] transition hover:bg-green-50"
              >
                Join as a Farmer
              </Link>
              )}
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 flex flex-wrap gap-8 border-t border-green-200 pt-7">
              <div>
                <p className="text-2xl font-bold text-[#285c38]">100%</p>
                <p className="mt-1 text-sm text-gray-500">Fresh Produce</p>
              </div>

              <div>
                <p className="text-2xl font-bold text-[#285c38]">Local</p>
                <p className="mt-1 text-sm text-gray-500">Farmers First</p>
              </div>

              <div>
                <p className="text-2xl font-bold text-[#285c38]">Direct</p>
                <p className="mt-1 text-sm text-gray-500">Farm to Table</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -right-8 -top-8 h-64 w-64 rounded-full bg-[#dcebc9] blur-3xl"></div>
            <div className="absolute -bottom-8 -left-8 h-64 w-64 rounded-full bg-[#e6d9ae] blur-3xl"></div>

            <div className="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-green-950/20">
              <img
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&q=85"
                alt="Fresh vegetables and produce at a local farmers market"
                className="h-[450px] w-full object-cover sm:h-[550px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/30 bg-white/90 p-5 shadow-xl backdrop-blur-md">
                <p className="text-sm font-medium text-green-700">
                  FROM LOCAL FARMS
                </p>
                <h3 className="mt-1 text-xl font-bold text-[#183b2a]">
                  Freshness you can trust.
                </h3>
                <p className="mt-1 text-sm text-gray-600">
                  Every purchase supports local farming communities.
                </p>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -left-6 top-12 hidden rounded-2xl bg-white p-4 shadow-xl sm:block">
              <span className="text-2xl">🌱</span>
              <p className="mt-2 font-bold text-[#285c38]">Grown with care</p>
              <p className="text-xs text-gray-500">Picked fresh for you</p>
            </div>
          </div>
        </div>
      </section>
      <HomeSections />
      <BottomNavbar />
    </main>
  );
}