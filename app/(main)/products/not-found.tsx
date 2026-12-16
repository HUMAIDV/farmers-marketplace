import Link from "next/link";

export default function NotFound() {
  return (
 
    <div className=" px-6 py-20 text-center">
              <div className="text-5xl">🌾</div>
    
              <h3 className="mt-5 text-2xl font-bold text-[#183b2a]">
                Product Not Found
              </h3>
    
              <p className="mt-3 text-gray-500">
                Requested product does not exist.
              </p>
    
              <Link
                href="/products"
                className="mt-6 inline-block rounded-xl bg-[#285c38] px-6 py-3 font-semibold text-white hover:bg-[#1e482b]"
              >
                View All Products
              </Link>
            </div>
  );
}