"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DeleteProductButton from "@/components/DeleteProductButton";
import Link from "next/link";

interface ProductActionsProps {
    productId: string;
    farmerId: string;
}

export default function ProductActions({
    productId,
    farmerId,
}: ProductActionsProps) {
    const router = useRouter();
    const [isOwner, setIsOwner] = useState(false);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");

        if (!storedUser) return;

        try {
            const user = JSON.parse(storedUser);

            if (user.id === farmerId) {
                setIsOwner(true);
            }
        } catch {
            console.error("Invalid user data");
        }
    }, [farmerId]);

    if (!isOwner) return null;

    return (
        <div className="flex gap-3">
            <Link href={`${productId}/edit`}>Edit Product</Link>
            <DeleteProductButton id={productId} />
        </div>
    );
}