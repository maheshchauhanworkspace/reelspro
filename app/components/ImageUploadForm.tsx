"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Image, type UploadResponse } from "@imagekit/next";
import { CheckCircle2, Loader2, Sparkles } from "lucide-react";
import { useNotification } from "./Notification";
import { apiClient } from "@/lib/api-client";
import FileUpload from "./FileUpload";

interface FormErrors {
    title?: string;
    description?: string;
}

export default function ImageUploadForm() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [errors, setErrors] = useState<FormErrors>({});
    const [loading, setLoading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const { showNotification } = useNotification();
    const router = useRouter();

    const handleUploadSuccess = (response: UploadResponse) => {
        const uploadedPath = response.filePath ?? response.url ?? "";
        if (!uploadedPath) {
            showNotification(
                "Upload succeeded, but image URL was missing",
                "error"
            );
            return;
        }
        setImageUrl(uploadedPath);
        showNotification("Image uploaded successfully!", "success");
    };

    const handleUploadProgress = (progress: number) => {
        setUploadProgress(progress);
    };

    const validateForm = (): boolean => {
        const nextErrors: FormErrors = {};
        if (!title.trim()) {
            nextErrors.title = "Title is required";
        }
        if (!description.trim()) {
            nextErrors.description = "Description is required";
        }
        setErrors(nextErrors);
        return Object.keys(nextErrors).length === 0;
    };

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!validateForm()) return;

        if (!imageUrl) {
            showNotification("Please upload an image first", "error");
            return;
        }

        setLoading(true);
        try {
            await apiClient.createImage({
                title: title.trim(),
                description: description.trim(),
                imageUrl,
            });
            showNotification("Photo published successfully!", "success");

            setTitle("");
            setDescription("");
            setImageUrl("");
            setErrors({});
            setUploadProgress(0);
            router.push("/");
            router.refresh();
        } catch (error) {
            showNotification(
                error instanceof Error
                    ? error.message
                    : "Failed to publish photo",
                "error"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <div className="form-control">
                <label htmlFor="image-title" className="label">
                    <span className="label-text font-medium">Title</span>
                </label>
                <input
                    id="image-title"
                    type="text"
                    placeholder="Give your photo a title..."
                    value={title}
                    onChange={(e) => {
                        setTitle(e.target.value);
                        if (errors.title) {
                            setErrors((prev) => ({
                                ...prev,
                                title: undefined,
                            }));
                        }
                    }}
                    className={`input input-bordered w-full rounded-xl ${
                        errors.title ? "input-error" : ""
                    }`}
                />
                {errors.title && (
                    <span className="mt-1 text-sm text-error">
                        {errors.title}
                    </span>
                )}
            </div>

            <div className="form-control">
                <label htmlFor="image-description" className="label">
                    <span className="label-text font-medium">Caption</span>
                </label>
                <textarea
                    id="image-description"
                    placeholder="Write a caption or #hashtags..."
                    value={description}
                    onChange={(e) => {
                        setDescription(e.target.value);
                        if (errors.description) {
                            setErrors((prev) => ({
                                ...prev,
                                description: undefined,
                            }));
                        }
                    }}
                    className={`textarea textarea-bordered h-24 w-full rounded-xl ${
                        errors.description ? "textarea-error" : ""
                    }`}
                />
                {errors.description && (
                    <span className="mt-1 text-sm text-error">
                        {errors.description}
                    </span>
                )}
            </div>

            <div className="form-control">
                <label className="label">
                    <span className="label-text font-medium">
                        Upload Photo (JPEG, PNG, or WebP)
                    </span>
                </label>
                <div className="rounded-2xl border border-dashed border-base-300 bg-base-200/40 p-4">
                    <FileUpload
                        fileType="image"
                        onSuccess={handleUploadSuccess}
                        onProgress={handleUploadProgress}
                    />
                    {uploadProgress > 0 && (
                        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-base-300">
                            <div
                                className="ig-gradient h-full rounded-full transition-all duration-300"
                                style={{ width: `${uploadProgress}%` }}
                            />
                        </div>
                    )}
                    {imageUrl && (
                        <div className="mt-3 space-y-2">
                            <p className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                                <CheckCircle2 className="h-4 w-4" />
                                Photo uploaded and ready to publish
                            </p>
                            <div
                                className="relative mx-auto w-40 overflow-hidden rounded-xl border border-base-300"
                                style={{ aspectRatio: "4/5" }}
                            >
                                <Image
                                    src={imageUrl}
                                    alt={title || "Uploaded preview"}
                                    width={400}
                                    height={500}
                                    transformation={[{ width: 400, height: 500 }]}
                                    className="h-full w-full object-cover"
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <button
                type="submit"
                className="btn w-full rounded-xl border-0 text-white ig-gradient-hover disabled:opacity-50"
                disabled={loading || !imageUrl}
            >
                {loading ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Publishing Photo...
                    </>
                ) : (
                    <>
                        <Sparkles className="mr-1.5 h-4 w-4" />
                        Publish Photo
                    </>
                )}
            </button>
        </form>
    );
}
