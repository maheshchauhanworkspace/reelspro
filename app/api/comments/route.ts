import { authOptions } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import {
    getContentModel,
    isContentType,
    serializeComments,
} from "@/lib/social";
import mongoose from "mongoose";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

const MAX_COMMENT_LENGTH = 500;

function parseTarget(type: string | null, id: string | null) {
    if (
        !isContentType(type) ||
        !id ||
        !mongoose.Types.ObjectId.isValid(id)
    ) {
        return null;
    }

    return { type, id };
}

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = request.nextUrl;
        const target = parseTarget(searchParams.get("type"), searchParams.get("id"));

        if (!target) {
            return NextResponse.json(
                { error: "Invalid content reference" },
                { status: 400 }
            );
        }

        const session = await getServerSession(authOptions);

        await connectToDatabase();
        const Content = getContentModel(target.type);
        const content = await Content.findById(target.id)
            .select("comments")
            .lean();

        if (!content) {
            return NextResponse.json(
                { error: "Content not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(
            serializeComments(content.comments, session?.user?.id),
            { status: 200 }
        );
    } catch (error) {
        console.error("Failed to fetch comments:", error);
        return NextResponse.json(
            { error: "Failed to fetch comments" },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        const userId = session?.user?.id;

        if (!userId) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await request.json();
        const { type, id } = body ?? {};
        const text = typeof body?.text === "string" ? body.text.trim() : "";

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

        if (!text) {
            return NextResponse.json(
                { error: "Comment cannot be empty" },
                { status: 400 }
            );
        }

        if (text.length > MAX_COMMENT_LENGTH) {
            return NextResponse.json(
                { error: `Comment must be under ${MAX_COMMENT_LENGTH} characters` },
                { status: 400 }
            );
        }

        await connectToDatabase();
        const Content = getContentModel(type);

        const content = await Content.findByIdAndUpdate(
            id,
            {
                $push: {
                    comments: {
                        user: new mongoose.Types.ObjectId(userId),
                        email: session?.user?.email ?? "",
                        text,
                    },
                },
            },
            { new: true }
        )
            .select("comments")
            .lean();

        if (!content) {
            return NextResponse.json(
                { error: "Content not found" },
                { status: 404 }
            );
        }

        const comments = serializeComments(content.comments, userId);
        const comment = comments[comments.length - 1];

        return NextResponse.json(
            { comment, commentCount: comments.length },
            { status: 201 }
        );
    } catch (error) {
        console.error("Failed to add comment:", error);
        return NextResponse.json(
            { error: "Failed to add comment" },
            { status: 500 }
        );
    }
}
