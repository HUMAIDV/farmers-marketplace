import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";

import { getCurrentUser } from "@/lib/server-auth";
import connectDB from "@/lib/db";

import Product from "@/models/Product";
import Order from "@/models/Order";
import User from "@/models/User";
import Navbar from "@/components/Navbar";
import { Suspense } from "react";
import { FaCheckCircle, FaEdit, FaRegCheckCircle } from "react-icons/fa";
import DeleteProductButton from "@/components/DeleteProductButton";
import ChangeStatus from "./ChangeStatus";
import { FaCheckDouble } from "react-icons/fa6";

async function DashboardContent() {
    await connection();

    const user = await getCurrentUser();

    if (!user) {
        redirect("/login");
    }

    if (user.role !== "farmer") {
        redirect("/products");
    }

    await connectDB();

    // Fetch farmer's products
    const products = await Product.find({
        farmerId: user.userId,
    })
        .sort({ createdAt: -1 })
        .limit(5)
        .lean();

    // Get all product IDs belonging to this farmer
    const productIds = await Product.find({
        farmerId: user.userId,
    }).distinct("_id");

    // Fetch orders containing farmer's products
    const orders = productIds.length
        ? await Order.find({
            "items.productId": { $in: productIds },
        })
            .populate({
                path: "userId",
                model: User,
                select: "name email",
            })
            .sort({ createdAt: -1 })
            .lean()
        : [];

    // Calculate farmer-specific revenue
    let totalSales = 0;

    for (const order of orders) {
        if (order.paymentStatus === "paid") {
            for (const item of order.items) {
                if (
                    productIds.some(
                        (id) => id.toString() === item.productId.toString()
                    )
                ) {
                    totalSales += item.price * item.quantity;
                }
            }
        }
    }

    const pendingOrders = orders.filter(
        (order) =>
            order.paymentStatus === "paid" &&
            order.orderStatus === "processing"
    );

    const stats = [
        {
            title: "Total Products",
            value: products.length,
            icon: "🌾",
            description: "Recently listed products",
        },
        {
            title: "Total Orders",
            value: orders.length,
            icon: "📦",
            description: "Orders received",
        },
        {
            title: "Total Sales",
            value: `₹${totalSales.toLocaleString("en-IN")}`,
            icon: "💰",
            description: "From successful payments",
        },
        {
            title: "Pending Orders",
            value: pendingOrders.length,
            icon: "⏳",
            description: "Awaiting fulfilment",
        },
    ];

    return (
        <main className="min-h-screen bg-[#f5f8ef] px-6 py-10 lg:px-10">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-5">
                    <div>
                        <p className="font-semibold uppercase tracking-widest text-green-700">
                            Farmer Workspace
                        </p>

                        <h1 className="mt-2 text-3xl font-bold text-[#183b2a] sm:text-4xl">
                            Welcome to Your Dashboard 👋
                        </h1>

                        <p className="mt-3 text-gray-500">
                            Manage your farm products and keep track of your sales.
                        </p>
                    </div>

                    <Link
                        href="/products/create"
                        className="rounded-xl bg-[#285c38] px-6 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#1e482b]"
                    >
                        + Add New Product
                    </Link>
                </div>

                {/* Statistics */}
                <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {stats.map((stat) => (
                        <div
                            key={stat.title}
                            className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                        >
                            <div className="flex items-center justify-between">
                                <p className="font-medium text-gray-500">
                                    {stat.title}
                                </p>

                                <span className="text-3xl">
                                    {stat.icon}
                                </span>
                            </div>

                            <h2 className="mt-5 text-3xl font-bold text-[#183b2a]">
                                {stat.value}
                            </h2>

                            <p className="mt-2 text-sm text-gray-400">
                                {stat.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Products */}
                <section className="mt-12 rounded-2xl bg-white p-6 shadow-sm sm:p-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-bold text-[#183b2a]">
                                My Products
                            </h2>

                            <p className="mt-2 text-sm text-gray-500">
                                Manage your recently listed products.
                            </p>
                        </div>

                        <Link
                            href="/products"
                            className="font-semibold text-green-700 hover:text-green-900"
                        >
                            View Marketplace →
                        </Link>
                    </div>

                    {products.length === 0 ? (
                        <div className="py-12 text-center">
                            <p className="text-4xl">🌱</p>

                            <h3 className="mt-4 text-xl font-bold text-[#183b2a]">
                                No products yet
                            </h3>

                            <p className="mt-2 text-gray-500">
                                Start selling by adding your first product.
                            </p>

                            <Link
                                href="/products/create"
                                className="mt-5 inline-block rounded-xl bg-[#285c38] px-6 py-3 font-semibold text-white"
                            >
                                Add Product
                            </Link>
                        </div>
                    ) : (
                        <div className="mt-7 overflow-x-auto">
                            <table className="table">
                                <thead>
                                    <tr className="text-gray-500">
                                        <th>Product</th>
                                        <th>Category</th>
                                        <th>Price</th>
                                        <th>Stock</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {products.map((product: any) => (
                                        <tr key={product._id.toString()}>
                                            <td>
                                                <div className="flex items-center gap-3">
                                                    <img
                                                        src={product.image}
                                                        alt={product.name}
                                                        className="h-12 w-12 rounded-lg object-cover"
                                                    />

                                                    <span className="font-semibold text-[#183b2a]">
                                                        {product.name}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="capitalize">
                                                {product.category}
                                            </td>

                                            <td>₹{product.price}</td>

                                            <td>
                                                <span className={
                                                    product.quantity > 0
                                                        ? "text-green-700"
                                                        : "text-red-500"
                                                }>
                                                    {product.quantity}
                                                </span>
                                            </td>

                                            <td className="flex gap-2">
                                                <Link
                                                    href={`/products/${product._id}/edit`}
                                                    className="btn"
                                                >
                                                    <FaEdit />
                                                </Link>
                                                <DeleteProductButton id={product._id.toString()} />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>

                {/* Recent Orders */}
                <section className="mt-10 rounded-2xl bg-white p-6 shadow-sm sm:p-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-bold text-[#183b2a]">
                                Recent Orders
                            </h2>

                            <p className="mt-2 text-sm text-gray-500">
                                Keep track of your customer purchases.
                            </p>
                        </div>
                    </div>

                    {orders.length === 0 ? (
                        <div className="py-12 text-center">
                            <p className="text-4xl">📦</p>

                            <h3 className="mt-4 text-xl font-bold text-[#183b2a]">
                                No orders yet
                            </h3>

                            <p className="mt-2 text-gray-500">
                                Your customer orders will appear here.
                            </p>
                        </div>
                    ) : (
                        <div className="mt-7 overflow-x-auto">
                            <table className="table">
                                <thead>
                                    <tr className="text-gray-500">
                                        <th>Customer</th>
                                        <th>Products</th>
                                        <th>Total Amt.</th>
                                        <th>Payment</th>
                                        <th>Order Status</th>
                                        <th>Action</th>
                                        <th>Date</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {orders.slice(0, 10).map((order: any) => {
                                        const farmerItems = order.items.filter(
                                            (item: any) =>
                                                productIds.some(
                                                    (id) =>
                                                        id.toString() ===
                                                        item?.productId?.toString()
                                                )
                                        );

                                        return (
                                            <tr key={order._id.toString()}>
                                                <td>
                                                    {order.userId?.name || "Customer"}
                                                </td>

                                                <td>
                                                    {farmerItems.map(
                                                        (item: any) => (
                                                            <p key={item._id?.toString()}>
                                                                {item.name} × {item.quantity}
                                                            </p>
                                                        )
                                                    )}
                                                </td>
                                                <td>
                                                    <span>₹{order.totalAmount}</span>
                                                </td>
                                                <td>
                                                    <span className={`p-1 px-2 rounded-lg border-2 ${order.paymentStatus === 'paid' ? 'border-green-300 flex items-center gap-2 max-w-fit' : 'border-yellow-300'}`}>
                                                        {order.paymentStatus === 'paid' && (
                                                            <FaRegCheckCircle />
                                                        )}
                                                        {order.paymentStatus.toUpperCase()}
                                                    </span>
                                                </td>

                                                <td>
                                                    <span className={`p-1 px-2 rounded-lg ${order.orderStatus === 'shipped' ? 'bg-blue-200' : order.orderStatus === 'delivered' ? 'bg-green-300 flex items-center gap-2 max-w-fit' : 'bg-yellow-200'}`}>
                                                        {order.orderStatus === 'delivered' && (
                                                            <FaRegCheckCircle />
                                                        )}
                                                        {order.orderStatus.toUpperCase()}
                                                    </span>
                                                </td>
                                                <td>
                                                    {order.orderStatus !== 'delivered' ? (
                                                        <ChangeStatus orderId={order._id.toString()} currentStatus={order.orderStatus} />
                                                    ) : ("NA")}
                                                </td>

                                                <td>
                                                    {new Date(
                                                        order.createdAt
                                                    ).toLocaleDateString("en-IN")}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>

            </div >
        </main >
    );
}

export default function FarmerDashboardPage() {
    return (
        <Suspense fallback={<p className="p-10 text-center text-gray-500">Loading...</p>}>
            <DashboardContent />
        </Suspense>
    );
}