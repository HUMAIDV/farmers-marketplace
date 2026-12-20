import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Product from "@/models/Product";
import User from "@/models/User";
import { getAuthUser } from "@/lib/auth";
import Pusher from "pusher";

const pusher = new Pusher({
    appId: process.env.PUSHER_APP_ID!,
    key: process.env.PUSHER_KEY!,
    secret: process.env.PUSHER_SECRET!,
    cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
    useTLS: true,
});

export async function GET(request: Request) {
    try {
        await connectDB();

        const { searchParams } = new URL(request.url);

        const category = searchParams.get("category");
        const location = searchParams.get("location");
        const minPrice = searchParams.get("minPrice");
        const maxPrice = searchParams.get("maxPrice");

        const filter: Record<string, any> = {};

        if (category) filter.category = category;

        if (location) {
            filter.location = { $regex: location, $options: "i" };
        }

        if (minPrice || maxPrice) {
            filter.price = {};

            if (minPrice) filter.price.$gte = Number(minPrice);
            if (maxPrice) filter.price.$lte = Number(maxPrice);
        }

        const products = await Product.find(filter)
            .populate({
                path: "farmerId",
                model: User,
                select: "name location",
            })
            .sort({ createdAt: -1 });

        return NextResponse.json({ products }, { status: 200 });
    } catch (error) {
        console.error("Fetch products error:", error);

        return NextResponse.json(
            { message: "Failed to fetch products" },
            { status: 500 }
        );
    }
}

export async function POST(request: Request) {
    try {
        const authUser = getAuthUser(request);

        if (!authUser) {
            return NextResponse.json(
                { message: "Unauthorized" },
                { status: 401 }
            );
        }

        if (authUser.role !== "farmer") {
            return NextResponse.json(
                { message: "Only farmers can create products" },
                { status: 403 }
            );
        }

        await connectDB();

        const { name, description, price, quantity, category, image } =
            await request.json();

        if (
            !name ||
            !description ||
            price == null ||
            quantity == null ||
            !category ||
            !image
        ) {
            return NextResponse.json(
                { message: "Please provide all product fields" },
                { status: 400 }
            );
        }

        const product = await Product.create({
            name,
            description,
            price,
            quantity,
            category,
            image,
            farmerId: authUser.userId,
        });

        await pusher.trigger("products", "product-updated", {
            name: product.name,
        });

        return NextResponse.json(
            { message: "Product created successfully", product },
            { status: 201 }
        );
    } catch (error) {
        console.error("Create product error:", error);

        return NextResponse.json(
            { message: "Failed to create product" },
            { status: 500 }
        );
    }
}