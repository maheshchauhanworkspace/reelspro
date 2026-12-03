import { authOptions } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { serializeComments, serializeContent } from "@/lib/social";
import Video from "@/models/Videos";
import mongoose from "mongoose";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
    _request: NextRequest,
    context: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await context.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json(
                { error: "Invalid video ID" },
                { status: 400 }
            );
        }

        const session = await getServerSession(authOptions);
        const userId = session?.user?.id;

        await connectToDatabase();
        const video = await Video.findById(id).lean();

        if (!video) {
            return NextResponse.json(
                { error: "Video not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(
            {
                ...serializeContent(video, userId),
                comments: serializeComments(video.comments, userId),
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Failed to fetch video:", error);
        return NextResponse.json(
            { error: "Failed to fetch video" },
            { status: 500 }
        );
    }
}
