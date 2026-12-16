"use client";

import { useRouter } from "next/navigation";
import { MdLogout } from "react-icons/md";

export default function LogoutButton() {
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
    <button onClick={handleLogout} className="btn hidden md:block">
      Logout
    </button>
    
    </>
  );
}