"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className=" px-6 py-20 text-center">
      <h3 className="mt-5 text-2xl font-bold text-[#183b2a]">Something went wrong!</h3>
      <p className="mt-3 text-gray-500">Error : {error.message}</p>

      <button onClick={() => reset()}
        className="mt-6 inline-block rounded-xl bg-[#285c38] px-6 py-3 font-semibold text-white hover:bg-[#1e482b]"
      >
        Try Again
      </button>
    </div>
  );
}