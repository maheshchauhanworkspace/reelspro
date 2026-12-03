import mongoose, { Schema, model, models } from "mongoose";
import commentSchema, { type IComment } from "./Comment";

export const IMAGE_DIMENSIONS = {
    width: 1080,
    height: 1350,
} as const;

export interface IImage {
    _id?: mongoose.Types.ObjectId;
    title: string;
    description: string;
    imageUrl: string;
    transformation?: {
        height: number;
        width: number;
        quality?: number;
    };
    likes?: mongoose.Types.ObjectId[];
    comments?: IComment[];
    createdAt?: Date;
    updatedAt?: Date;
}

const imageSchema = new Schema<IImage>(
    {
        title: { type: String, required: true },
        description: { type: String, required: true },
        imageUrl: { type: String, required: true },
        transformation: {
            height: { type: Number, default: IMAGE_DIMENSIONS.height },
            width: { type: Number, default: IMAGE_DIMENSIONS.width },
            quality: { type: Number, min: 1, max: 100 },
        },
        likes: { type: [{ type: Schema.Types.ObjectId, ref: "User" }], default: [] },
        comments: { type: [commentSchema], default: [] },
    },
    { timestamps: true }
);

const ImageModel = models?.Image || model<IImage>("Image", imageSchema);

export default ImageModel;
