"use client";

import { useRouter } from "next/navigation";
import { FaSignOutAlt } from "react-icons/fa";
import { IoMdLogOut } from "react-icons/io";
import { MdLogout } from "react-icons/md";

export default function BottomLogoutButton() {
    const router = useRouter();

    async function handleLogout() {
        const response = await fetch("/api/auth/logout", {
            method: "POST",
        });

        if (response.ok) {
            localStorage.removeItem("user")
            router.replace("/login");
            router.refresh();
        }
    }

    return (
        <>
            <button onClick={handleLogout} className="md:hidden flex flex-col items-center justify-center gap-1 text-gray-500">
                <p className="text-xl"><IoMdLogOut /></p>
                <p className="text-[10px]">Logout</p>
            </button>
        </>
    );
}