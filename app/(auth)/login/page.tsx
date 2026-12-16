"use client";

import { useEffect, useState } from "react";
import { redirect, useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {

  const router = useRouter();

  const [user, setUser] = useState(false)
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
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

      const response = await fetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message);
        return;
      }

      localStorage.setItem('user', JSON.stringify(data.user))

      if (data.user.role === "farmer") {
        router.replace("/dashboard");
      } else {
        router.replace("/products");
      }
    } catch (error) {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function getUser() {
    const user = localStorage.getItem('user')
    if (user) {
      setUser(true)
    }
  }

  useEffect(() => {
    getUser();
  }, [])

  if (user) {
    router.back()
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-white sm:bg-[#f5f8ef]">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-4 rounded-xl bg-white p-8 sm:shadow"
      >
        <h1 className="text-2xl font-bold text-center">
          Welcome Back!
        </h1>

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full rounded border p-3"
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
          className="w-full rounded border p-3"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-[#285c38] px-7 py-4 font-semibold text-white shadow-lg shadow-green-900/20 transition hover:-translate-y-1 hover:bg-[#1e482b] disabled:opacity-50"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="w-full text-center">Don't have an account? <Link href={'/register'}><u>Create one</u></Link></p>

        {message && (
          <p className="text-center text-sm">{message}</p>
        )}
      </form>
    </div>
  );
}