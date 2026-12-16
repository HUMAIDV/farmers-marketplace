"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FaTrash } from "react-icons/fa6";

export default function DeleteProductButton({ id }: { id: string }) {

  const router = useRouter();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showDelete, setShowDelete] = useState(false)

  async function handleDelete() {

    try {
      setMessage("");
      setLoading(true);

      if (!id) return;

      const response = await fetch(`/api/products/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message);
        return;
      }

      router.push("/products");
      router.refresh();

    } catch (error) {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }
  return (
    <div>
      <button className="btn" onClick={() => setShowDelete(true)}>
        <FaTrash />
      </button>
      {showDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowDelete(false)}
          />

          <div className="relative z-10 w-full max-w-md scale-100 rounded-xl bg-white p-6 shadow-xl transition-all dark:bg-neutral-800">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              Confirm Deletion
            </h3>

            <p className="my-4 text-sm text-gray-500 dark:text-gray-400">
              Are you sure you want to delete this product? This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                className="rounded-lg bg-[#f5f8ef] px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 dark:bg-neutral-700 dark:text-gray-200 dark:hover:bg-neutral-600"
                onClick={() => setShowDelete(false)}
              >
                Cancel
              </button>

              <button
                type="button"
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 active:bg-red-800"
                onClick={handleDelete}
              >
                {loading ? "Deleting..." : "Delete"}
              </button>
            </div>
            {message}
          </div>
        </div>
      )}

    </div>
  )
}