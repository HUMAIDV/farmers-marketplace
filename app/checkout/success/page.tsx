import Link from "next/link";

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold text-green-600">
        Payment Successful!
      </h1>

      <p className="text-gray-600">
        Thank you for your purchase.
      </p>

      <Link
        href="/products"
        className="rounded bg-[#285c38] shadow-lg text-white py-2 rounded w-70 mx-auto cursor-pointer shadow-green-900/20 transition hover:-translate-y-1 hover:bg-[#1e482b]"
      >
        Continue Shopping
      </Link>
    </div>
  );
}