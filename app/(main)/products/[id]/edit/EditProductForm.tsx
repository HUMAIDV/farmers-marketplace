"use client";

import { useEffect, useState } from "react";
import { notFound, useParams, useRouter } from "next/navigation";
import mongoose from "mongoose";

interface Product {
    _id: string;
    name: string;
    description: string;
    price: number;
    quantity: number;
    category: string;
    image: string;
    farmerId: {
        name: string;
    };
}

export default function EditProductForm() {

    const router = useRouter();
    const params = useParams();
    const [formData, setFormData] = useState<Partial<Product>>({});

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        try {
            setLoading(true);
            setMessage("");

            const response = await fetch(`/api/products/${params.id}`, {
                method: "PUT",
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message);
                return;
            }

            router.push("/dashboard");

        } catch (error) {
            setMessage("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        const fetchProductData = async () => {
            try {
                setLoading(true);
                const response = await fetch(`/api/products/${params.id}`);

                const data = await response.json();

                if (response.ok) {
                    setFormData(data.product);
                }
            } catch (error) {
                setError("Failed to load product");
            } finally {
                setLoading(false);
            }
        };

        fetchProductData();
    }, [params.id]);

    if (loading) return <p className="w-full text-center mt-10">Loading product...</p>;

    if (error) return <p>{error}</p>;

    return (

        <div className="flex min-h-screen items-center justify-center bg-[#f5f8ef]">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md space-y-4 rounded-xl bg-white p-8 shadow"
            >
                <h1 className="text-2xl font-bold text-center">
                    Edit Product
                </h1>

                <input
                    name="name"
                    placeholder="Full Name"
                    value={formData?.name}
                    onChange={handleChange}
                    required
                    className="w-full rounded border p-3"
                />

                <textarea
                    name="description"
                    placeholder="Description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                    className="w-full rounded border p-3"
                />

                <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full rounded border p-3"
                >
                    <option value="fruits">Fruits</option>
                    <option value="vegetables">Vegetables</option>
                    <option value="dairy">Dairy</option>
                    <option value="grains">Grains</option>
                    <option value="other">Other</option>
                </select>

                <input
                    name="price"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="Price"
                    value={formData.price}
                    onChange={handleChange}
                    required
                    className="w-full rounded border p-3"
                />

                <input
                    name="quantity"
                    placeholder="Quantity"
                    type="number"
                    min="0"
                    value={formData.quantity}
                    onChange={handleChange}
                    className="w-full rounded border p-3"
                />


                <input
                    name="image"
                    type="url"
                    placeholder="Product Image URL"
                    value={formData.image}
                    onChange={handleChange}
                    required
                    className="w-full rounded border p-3"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded bg-[#285c38] p-3 text-white hover:bg-green-700 disabled:opacity-50 shadow-lg"
                >
                    {loading ? "Updating..." : "Update Product"}
                </button>

                {message && (
                    <p className="text-center text-sm">{message}</p>
                )}
            </form>
        </div>

    );
}