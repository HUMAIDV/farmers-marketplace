"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function ProductFilters() {
    
    const router = useRouter();
    const searchParams = useSearchParams();

    const [category, setCategory] = useState(
        searchParams.get("category") || ""
    );

    const [location, setLocation] = useState(
        searchParams.get("location") || ""
    );

    const [minPrice, setMinPrice] = useState(
        searchParams.get("minPrice") || ""
    );

    const [maxPrice, setMaxPrice] = useState(
        searchParams.get("maxPrice") || ""
    );

    function handleFilter() {
        const params = new URLSearchParams();

        if (category) params.set("category", category);
        if (location.trim()) params.set("location", location.trim());
        if (minPrice) params.set("minPrice", minPrice);
        if (maxPrice) params.set("maxPrice", maxPrice);

        router.push(`/products?${params.toString()}`);
    }

    function clearFilters() {
        setCategory("");
        setLocation("");
        setMinPrice("");
        setMaxPrice("");

        router.push("/products");
    }

    return (
        <div className="flex flex-wrap items-center gap-3 my-5 sm:text-lg text-xs">

            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="rounded border p-2"
            >
                <option value="">All Categories</option>
                <option value="fruits">Fruits</option>
                <option value="vegetables">Vegetables</option>
                <option value="dairy">Dairy</option>
                <option value="grains">Grains</option>
                <option value="other">Other</option>
            </select>

            <input
                type="text"
                placeholder="Farm location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="rounded border p-2"
            />

            <input
                type="number"
                min="0"
                placeholder="Min price"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-28 rounded border p-2"
            />

            <input
                type="number"
                min={minPrice || 0}
                placeholder="Max price"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-28 rounded border p-2"
            />

            <button
                onClick={handleFilter}
                className="rounded bg-[#285c38] px-4 py-2 text-white shadow-lg"
            >
                Apply Filters
            </button>

            <button
                onClick={clearFilters}
                className="rounded border px-4 py-2"
            >
                Clear
            </button>

        </div>
    );
}