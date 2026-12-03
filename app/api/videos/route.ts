import { authOptions } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { serializeContent } from "@/lib/social";
import Video, { IVideo } from "@/models/Videos";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
    try {
        const session = await getServerSession(authOptions);
        await connectToDatabase();
        const videos = await Video.find({}).sort({ createdAt: -1 }).lean();

        return NextResponse.json(
            videos.map((video) => serializeContent(video, session?.user?.id)),
            { status: 200 }
        );
    } catch (error) {
        console.error("Failed to fetch videos:", error);
        return NextResponse.json(
            { error: "Failed to fetch videos" },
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
        const body: IVideo = await request.json();

        if (
            !body.title ||
            !body.description ||
            !body.videoUrl ||
            !body.thumbnailUrl
        ) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        const videoData = {
            title: body.title,
            description: body.description,
            videoUrl: body.videoUrl,
            thumbnailUrl: body.thumbnailUrl,
            controls: body.controls ?? true,
            transformation: {
                height: body.transformation?.height ?? 1920,
                width: body.transformation?.width ?? 1080,
                quality: body.transformation?.quality ?? 100,
            },
        };

        const newVideo = await Video.create(videoData);

        return NextResponse.json(newVideo, { status: 201 });
    } catch (error) {
        console.error("Failed to create video:", error);
        return NextResponse.json(
            { error: "Failed to create a video" },
            { status: 500 }
        );
    }
}
