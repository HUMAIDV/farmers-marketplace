"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function CartRefresh() {
    const router = useRouter();

    useEffect(() => {
        const handleCartUpdate = () => {
            router.refresh();
        };

        window.addEventListener("cart-updated", handleCartUpdate);

        return () => {
            window.removeEventListener("cart-updated", handleCartUpdate);
        };
    }, [router]);

    return null;
}