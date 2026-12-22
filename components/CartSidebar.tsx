"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import { FaTruckLoading } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { MdDelete, MdFrontLoader } from "react-icons/md";
import { TbMarquee } from "react-icons/tb";

interface Cart {
    items: {
        productId: {
            _id: string;
            name: string;
            image: string;
            price: string;
        };
        quantity: number;
    }[];
}

export default function CartSidebar() {

    const [cartData, setCartData] = useState<Cart>({ items: [] });
    const [message, setMessage] = useState("")
    const [cartLoading, setCartLoading] = useState(false);
    const [checkoutLoading, setCheckoutLoading] = useState(false);

    async function fetchCartData() {
        try {
            setMessage("");
            const response = await fetch("/api/cart");
            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || "Failed to fetch cart data");
            }
            setCartData(data.cart);
        } catch (error) {
            console.error("Error fetching cart data:", error);
            throw error;
        }
    }

    async function handleUpdateQuantity(productId: string, quantity: number) {
        setCartLoading(true)
        try {

            if (quantity < 1) {
                setMessage("Quantity must be at least 1");
                return;
            }
            const response = await fetch("/api/cart", {
                method: "PATCH",
                body: JSON.stringify({ productId, quantity }),
            });
            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || "Failed to update cart");
            }
            window.dispatchEvent(new Event("cart-updated"));
        } catch (error) {
            console.error("Error updating cart:", error);
            throw error;
        } finally {
            setCartLoading(false)
        }
    }

    async function handleRemoveItem(productId: string) {
        setCartLoading(true)
        try {

            const response = await fetch(`/api/cart`, {
                method: "DELETE",
                body: JSON.stringify({ productId }),
            });
            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || "Failed to delete item from cart");
            }
            window.dispatchEvent(new Event("cart-updated"));
        } catch (error) {
            console.error("Error deleting item from cart:", error);
            throw error;
        } finally {
            setCartLoading(false)
        }

    }

    async function handleCheckout() {
        try {
            setCheckoutLoading(true);

            const response = await fetch("/api/checkout", {
                method: "POST",
            });

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || "Checkout failed");
                return;
            }

            window.location.href = data.url;

        } catch (error) {
            console.error(error);
            setMessage("Something went wrong");
        } finally {
            setCheckoutLoading(false);
        }
    }

    useEffect(() => {
        fetchCartData();

        window.addEventListener("cart-updated", fetchCartData);

        return () => {
            window.removeEventListener("cart-updated", fetchCartData);
        };
    }, []);

    const totalAmount = cartData?.items?.reduce((total, item) => {
        return total + (item.quantity * Number(item.productId?.price));
    }, 0);

    return (
        <div className="min-w-full">
            {cartData?.items?.length > 0 ? (
                <div className="flex flex-col justify-between max-h-[80vh] overflow-y-auto">
                    <ul className="">
                        {cartData?.items?.map((item) => (
                            <li key={item.productId._id} className="flex flex-row items-center justify-between bg-white text-black shadow-lg rounded-lg p-1 mb-2">
                                <div className="w-full flex items-start">

                                    <img src={item.productId?.image} alt={item.productId?.name} className="w-15 h-15 object-cover rounded-lg" />
                                    <div className="flex flex-col">

                                        <span className="text-wrap text-lg font-bold">{item.productId?.name}</span>
                                        <span>Price: ₹{item.productId?.price}/kg</span>
                                    </div>
                                </div>
                                <div className="flex space-y-2 w-full flex-row justify-between items-center">

                                    <p>Total: ₹{item.quantity * Number(item.productId?.price)}</p>
                                    <div className="flex gap-2">
                                        {item.quantity === 1 && (
                                            <button onClick={() => handleRemoveItem(item.productId._id)} className="bg-red-500 text-white py-1 px-3 rounded hover:bg-red-600">
                                                <MdDelete className="w-4 h-4" />
                                            </button>
                                        )}
                                        <div className="flex items-center border rounded justify-between">
                                            <button onClick={() => handleUpdateQuantity(item.productId?._id, item.quantity - 1)} className="px-3 cursor-pointer">-</button>
                                            <span className="border-x-1 px-3 p-1">

                                                {cartLoading ? (<FaTruckLoading />) : item.quantity}</span>
                                            <button onClick={() => handleUpdateQuantity(item.productId?._id, item.quantity + 1)} className="px-3 cursor-pointer">+</button>
                                        </div>

                                    </div>

                                </div>
                            </li>
                        ))}

                    </ul>
                    <div className="fixed bottom-0 w-full py-4 pr-8 flex justify-center">
                        <button className="rounded bg-[#285c38] shadow-lg text-white py-2 rounded w-70 mx-auto cursor-pointer shadow-green-900/20 transition hover:-translate-y-1 hover:bg-[#1e482b] disabled:opacity-50" onClick={handleCheckout} disabled={checkoutLoading}>{checkoutLoading ? "Redirecting..." : ` Checkout | ₹${totalAmount}`}</button>
                    </div>
                </div>
            ) : (
                <div className="flex flex-col justify-center items-center h-full mt-30">
                    <FaCartShopping size={75} color="gray" />
                    <p className="text-center text-gray-500 mt-5">Your cart is empty.</p>
                    <Link
                        href="/products"
                        onClick={() => {
                            const drawer = document.getElementById('my-drawer-5') as HTMLInputElement | null;
                            if (drawer) drawer.checked = false;
                        }}
                        className="mx-auto mt-4 block w-60 sm:w-72 rounded bg-[#285c38] shadow-lg py-2 text-center font-medium text-white transition hover:bg-[#1e482b]"
                    >
                        Continue Shopping
                    </Link>
                </div>
            )}
            <p className="text-center mt-5">{message}</p>

        </div>
    );

}
