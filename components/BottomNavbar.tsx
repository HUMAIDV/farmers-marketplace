import Link from "next/link"
import { GoHomeFill } from "react-icons/go"
import { RiCalendarScheduleFill } from 'react-icons/ri'
import { MdAccountCircle, MdAddCard, MdDashboard, MdExplore, MdLibraryBooks, MdOutlineBookmarkAdd, MdOutlineBookmarkAdded, MdOutlinePendingActions, MdShoppingCart } from 'react-icons/md'
import { getCurrentUser } from "@/lib/server-auth"
import LogoutButton from "./LogoutButton"
import BottomLogoutButton from "./BottomLogoutButton"

export default async function BottomNavbar() {

    const user = await getCurrentUser();

    return (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 mt-10">
            {!user && (
                <div className="grid grid-cols-2 h-16">

                    <Link href="/" className="flex flex-col items-center justify-center gap-1">
                        <span className="text-xl"><GoHomeFill /></span>
                        <span className="text-[10px] font-semibold">Home</span>
                    </Link>

                    <Link href="/products" className="flex flex-col items-center justify-center gap-1 text-gray-500">
                        <span className="text-xl"><MdExplore /></span>
                        <span className="text-[10px]">Explore</span>
                    </Link>
                </div>
            )}
            {(user && user.role === 'farmer') && (
                <div className="grid grid-cols-3 h-16">

                    <Link href="/dashboard" className="flex flex-col items-center justify-center gap-1 text-gray-500">
                        <span className="text-xl"><MdDashboard /></span>
                        <span className="text-[10px]">Dashboard</span>
                    </Link>

                    <Link href="/products/create" className="flex flex-col items-center justify-center gap-1 text-gray-500">
                        <span className="text-xl"><MdAddCard /></span>
                        <span className="text-[10px]">Add Product</span>
                    </Link>

                    <Link href="/products" className="flex flex-col items-center justify-center gap-1 text-gray-500">
                        <span className="text-xl"><MdExplore /></span>
                        <span className="text-[10px]">Marketplace</span>
                    </Link>
                </div>
            )}
            {(user && user.role === 'buyer') && (

                <div className="grid grid-cols-3 h-16">

                    <Link href="/" className="flex flex-col items-center justify-center gap-1 text-gray-500">
                        <span className="text-xl"><GoHomeFill /></span>
                        <span className="text-[10px] font-semibold">Home</span>
                    </Link>

                    <Link href="/orders" className="flex flex-col items-center justify-center gap-1 text-gray-500">
                        <span className="text-xl"><MdLibraryBooks /></span>
                        <span className="text-[10px]">My Orders</span>
                    </Link>
                    <BottomLogoutButton />
                </div>
            )}


        </nav>

    )
}
