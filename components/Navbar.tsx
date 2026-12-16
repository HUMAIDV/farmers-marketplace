import CartSidebar from "./CartSidebar";
import Link from "next/link";
import { getCurrentUser } from "@/lib/server-auth";
import LogoutButton from "./LogoutButton";
import { Suspense } from "react";
import { FaCartShopping } from "react-icons/fa6";
import Cart from "@/models/Cart";
import CartRefresh from "./CartRefresh";
import { FaHamburger } from "react-icons/fa";
import Image from "next/image";
import logo from '../public/logo1.svg'

async function Navlist() {

    const user = await getCurrentUser();

    let cartCount = 0;

    if (user?.role === "buyer") {
        const cart = await Cart.findOne({
            userId: user.userId,
        }).lean();

        cartCount = cart?.items.reduce(
            (total: any, item: any) => total + item.quantity,
            0
        ) ?? 0;
    }

    return (
        <>
            <CartRefresh />
            <div className="drawer">

                <div className="drawer-content flex flex-col">

                    {/* Navbar */}
                    <div className="navbar bg-white w-full shadow-sm text-[#285c38] pr-5 sm:px-10 fixed top-0 z-100">


                        {/* Logo */}
                        <div className="mx-2 flex-1 px-2">
                            <Link href="/" className="flex items-center gap-2">
                                <span className="text-xl font-bold max-w-60">
                                    <Image src={logo} alt="FarmCart" />
                                </span>
                            </Link>
                        </div>

                        {/* Desktop Navigation */}
                        <div className="hidden flex-none md:block">
                            <ul className="menu menu-horizontal items-center gap-2 font-bold">

                                <li>
                                    <Link href="/products">
                                        Products
                                    </Link>
                                </li>

                                {user ? (
                                    <>
                                        {user.role === "buyer" && (
                                            <>
                                                <li>
                                                    <Link href="/orders">
                                                        My Orders
                                                    </Link>
                                                </li>

                                            </>
                                        )}

                                        {user.role === "farmer" && (
                                            <>
                                                <li>
                                                    <Link href="/dashboard">
                                                        Dashboard
                                                    </Link>
                                                </li>

                                                <li>
                                                    <Link href="/products/create">
                                                        Add Product
                                                    </Link>
                                                </li>
                                                <li>
                                                </li>
                                            </>
                                        )}
                                    </>
                                ) : (
                                    <>
                                        <li>
                                            <Link
                                                href="/login"
                                                className="btn"
                                            >
                                                Login
                                            </Link>
                                        </li>
                                    </>
                                )}

                            </ul>
                        </div>
                        {user?.role === "buyer" && (
                            <div className="drawer drawer-end ml-5 max-w-fit">

                                <input
                                    id="my-drawer-5"
                                    type="checkbox"
                                    className="drawer-toggle"
                                />

                                <div className="drawer-content">
                                    <label
                                        htmlFor="my-drawer-5"
                                        className="drawer-button cursor-pointer rounded hover:opacity-90 text-3xl"
                                    >
                                        <FaCartShopping />
                                    </label>
                                    {cartCount > 0 && (
                                        <span className="absolute -top-1 -right-1 border- border-red-500 px-1 rounded-full text-xs bg-white shadow-lg">{cartCount}</span>
                                    )}
                                </div>

                                <div className="drawer-side z-50">
                                    <label
                                        htmlFor="my-drawer-5"
                                        aria-label="close sidebar"
                                        className="drawer-overlay"
                                    />

                                    <ul className="menu bg-base-200 min-h-full max-w-70 sm:max-w-80 p-4">
                                        <li className="menu-title">
                                            Your Cart
                                        </li>
                                        <CartSidebar />
                                    </ul>
                                </div>
                            </div>
                        )}
                        {user && (
                            <LogoutButton />
                        )}

                    </div>
                </div>

            </div>
        </>
    );
}

export default async function Navbar() {
    return (
        <Suspense fallback={<p className="p-10 text-center text-gray-500 bg-transparent">Authenticating...</p>}>
            <Navlist />
        </Suspense>
    )
}