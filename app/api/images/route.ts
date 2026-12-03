import { authOptions } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { serializeContent } from "@/lib/social";
import ImageModel, { IMAGE_DIMENSIONS, type IImage } from "@/models/Images";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
    try {
        const session = await getServerSession(authOptions);
        await connectToDatabase();
        const images = await ImageModel.find({})
            .sort({ createdAt: -1 })
            .lean();

        return NextResponse.json(
            images.map((image) => serializeContent(image, session?.user?.id)),
            { status: 200 }
        );
    } catch (error) {
        console.error("Failed to fetch images:", error);
        return NextResponse.json(
            { error: "Failed to fetch images" },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json(
                { error: "Unauthorized" },
                { status: 401 }
            );
        }

        await connectToDatabase();
        const body: IImage = await request.json();

        if (!body.title || !body.description || !body.imageUrl) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        const imageData = {
            title: body.title,
            description: body.description,
            imageUrl: body.imageUrl,
            transformation: {
                height: body.transformation?.height ?? IMAGE_DIMENSIONS.height,
                width: body.transformation?.width ?? IMAGE_DIMENSIONS.width,
                quality: body.transformation?.quality ?? 90,
            },
        };

        const newImage = await ImageModel.create(imageData);

        return NextResponse.json(newImage, { status: 201 });
    } catch (error) {
        console.error("Failed to create image:", error);
        return NextResponse.json(
            { error: "Failed to create image" },
            { status: 500 }
        );
    }
}
