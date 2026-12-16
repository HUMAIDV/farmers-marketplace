"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateProductPage() {
  const router = useRouter();

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "fruits",
    price: "",
    quantity: "",
    image: "",
  });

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

      const response = await fetch("/api/products", {
        method: "POST",
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message);
        return;
      }

      router.push("/products");
    } catch (error) {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f5f8ef]">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-4 rounded-xl bg-white p-8 shadow"
      >
        <h1 className="text-2xl font-bold text-center">
          Create Product
        </h1>

        <input
          name="name"
          placeholder="Full Name"
          value={formData.name}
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
          type="number"
          placeholder="Quantity"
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
          className="w-full rounded bg-[#285c38] shadow-lg p-3 text-white hover:bg-green-700 disabled:opacity-50"
        >
          {loading ? "Creating..." : "Create Product"}
        </button>

        {message && (
          <p className="text-center text-sm">{message}</p>
        )}
      </form>
    </div>
  );
}