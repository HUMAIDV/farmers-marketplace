"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddToCartButton({
    productId,
}: {
    productId: string;
}) {
    const router = useRouter();

    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    async function handleAddToCart() {
        try {
            setLoading(true);
            setMessage("");

            const response = await fetch("/api/cart", {
                method: "POST",
                body: JSON.stringify({
                    productId,
                    quantity,
                }),
            });


            if (!response.ok) {
                const data = await response.json();

                if (response.status === 401) {
                    router.push("/login");
                    return;
                }

                setMessage(data.message || "Unable to add product to cart.");
                return;
            }
                
            setMessage("Product added to cart successfully!");
            router.refresh()
            window.dispatchEvent(new Event("cart-updated"));

        } catch (error) {
            setMessage("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="space-y-3">
            <div className="flex justify-between items-center w-full flex-wrap gap-2">
                <div>

                    <input
                        type="number"
                        min="1"
                        value={quantity}
                        onChange={(e) => setQuantity(Number(e.target.value))}
                        className="w-20 rounded border p-2 mr-2"
                    />KG
                </div>

                <button
                    type="button"
                    onClick={handleAddToCart}
                    disabled={loading || quantity < 1}
                    className="rounded bg-[#285c38] px-5 py-2 text-white hover:bg-green-700 disabled:opacity-50 disabled:!cursor-not-allowed"
                >
                    {loading ? "Adding..." : "Add to Cart"}
                </button>

            </div>
            {message && (
                <p className="text-sm">{message}</p>
            )}
        </div>
    );
}