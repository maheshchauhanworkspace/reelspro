import { connectToDatabase } from "@/lib/db";
import ImageModel from "@/models/Images";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
    _request: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await context.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json(
                { error: "Invalid image ID" },
                { status: 400 }
            );
        }

        await connectToDatabase();
        const image = await ImageModel.findById(id).lean();

        if (!image) {
            return NextResponse.json(
                { error: "Image not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(image, { status: 200 });
    } catch (error) {
        console.error("Failed to fetch image:", error);
        return NextResponse.json(
            { error: "Failed to fetch image" },
            { status: 500 }
        );
    }
}
