import { authOptions } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { getContentModel, isContentType } from "@/lib/social";
import mongoose from "mongoose";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        const userId = session?.user?.id;

        if (!userId) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await request.json();
        const { type, id } = body ?? {};

        if (
            !isContentType(type) ||
            typeof id !== "string" ||
            !mongoose.Types.ObjectId.isValid(id)
        ) {
            return NextResponse.json(
                { error: "Invalid content reference" },
                { status: 400 }
            );
        }

        await connectToDatabase();
        const Content = getContentModel(type);
        const content = await Content.findById(id).select("likes").lean();

        if (!content) {
            return NextResponse.json(
                { error: "Content not found" },
                { status: 404 }
            );
        }

        const likes = content.likes ?? [];
        const liked = likes.some((like) => like.toString() === userId);
        const userObjectId = new mongoose.Types.ObjectId(userId);

        await Content.updateOne(
            { _id: new mongoose.Types.ObjectId(id) },
            liked
                ? { $pull: { likes: userObjectId } }
                : { $addToSet: { likes: userObjectId } }
        );

        return NextResponse.json(
            {
                liked: !liked,
                likeCount: likes.length + (liked ? -1 : 1),
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Failed to toggle like:", error);
        return NextResponse.json(
            { error: "Failed to update like" },
            { status: 500 }
        );
    }
}
