import mongoose, { type Model } from "mongoose";
import ImageModel from "@/models/Images";
import Video from "@/models/Videos";
import type { IComment } from "@/models/Comment";
import type { CommentDTO, ContentType } from "./api-client";

interface SocialDoc {
    likes?: mongoose.Types.ObjectId[];
    comments?: IComment[];
}

export function isContentType(value: unknown): value is ContentType {
    return value === "video" || value === "image";
}

export function getContentModel(type: ContentType): Model<SocialDoc> {
    const model = type === "video" ? Video : ImageModel;
    return model as unknown as Model<SocialDoc>;
}

export function serializeContent<T extends SocialDoc>(doc: T, userId?: string) {
    const { likes = [], comments = [], ...rest } = doc;

    return {
        ...rest,
        likeCount: likes.length,
        likedByMe: Boolean(userId) && likes.some((like) => like.toString() === userId),
        commentCount: comments.length,
    };
}

export function serializeComments(
    comments: IComment[] | undefined,
    userId?: string
): CommentDTO[] {
    return (comments ?? []).map((comment) => ({
        id: comment._id ? comment._id.toString() : "",
        text: comment.text,
        email: comment.email ?? "",
        createdAt: comment.createdAt
            ? new Date(comment.createdAt).toISOString()
            : new Date().toISOString(),
        isMine: Boolean(userId) && comment.user?.toString() === userId,
    }));
}
