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
        className="bg-green-600 text-white px-6 py-3 rounded-lg"
      >
        Continue Shopping
      </Link>
    </div>
  );
}