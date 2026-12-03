import mongoose, { Schema } from "mongoose";

export interface IComment {
    _id?: mongoose.Types.ObjectId;
    user: mongoose.Types.ObjectId;
    email?: string;
    text: string;
    createdAt?: Date;
}

const commentSchema = new Schema<IComment>(
    {
        user: { type: Schema.Types.ObjectId, ref: "User", required: true },
        email: { type: String, default: "" },
        text: { type: String, required: true, trim: true, maxlength: 500 },
    },
    { timestamps: { createdAt: true, updatedAt: false } }
);

export default commentSchema;
