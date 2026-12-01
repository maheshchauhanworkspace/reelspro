"use client";

import {
    ImageKitAbortError,
    ImageKitInvalidRequestError,
    ImageKitServerError,
    ImageKitUploadNetworkError,
    upload,
    type UploadResponse,
} from "@imagekit/next";
import { Loader2 } from "lucide-react";
import { useRef, useState } from "react";

interface FileUploadProps {
    onSuccess: (res: UploadResponse) => void;
    onProgress?: (progress: number) => void;
    fileType?: "image" | "video";
}

const MAX_VIDEO_SIZE_BYTES = 100 * 1024 * 1024; // 100MB
const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB
const VALID_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function FileUpload({
    onSuccess,
    onProgress,
    fileType = "image",
}: FileUploadProps) {
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [error, setError] = useState<string | null>(null);
    const abortControllerRef = useRef<AbortController | null>(null);

    const onError = (err: unknown) => {
        if (err instanceof ImageKitAbortError) {
            setError("Upload was cancelled");
        } else if (err instanceof ImageKitInvalidRequestError) {
            setError(err.message);
        } else if (err instanceof ImageKitUploadNetworkError) {
            setError("Network error during upload. Please try again.");
        } else if (err instanceof ImageKitServerError) {
            setError("ImageKit server error. Please try again.");
        } else {
            setError(err instanceof Error ? err.message : "Upload failed");
        }
        setUploading(false);
    };

    const handleSuccess = (response: UploadResponse) => {
        setUploading(false);
        setError(null);
        onSuccess(response);
    };

    const handleStartUpload = () => {
        setUploading(true);
        setProgress(0);
        setError(null);
    };

    const handleProgress = (event: ProgressEvent) => {
        if (event.lengthComputable) {
            const percent = Math.round((event.loaded / event.total) * 100);
            setProgress(percent);
            onProgress?.(percent);
        }
    };

    const validateFile = (file: File): boolean => {
        if (fileType === "video") {
            if (!file.type.startsWith("video/")) {
                setError("Please upload a valid video file");
                return false;
            }
            if (file.size > MAX_VIDEO_SIZE_BYTES) {
                setError("Video size must be less than 100MB");
                return false;
            }
        } else {
            if (!VALID_IMAGE_TYPES.includes(file.type)) {
                setError(
                    "Please upload a valid image file (JPEG, PNG, or WebP)"
                );
                return false;
            }
            if (file.size > MAX_IMAGE_SIZE_BYTES) {
                setError("File size must be less than 5MB");
                return false;
            }
        }
        return true;
    };

    const handleFileChange = async (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = e.target.files?.[0];
        if (!file || !validateFile(file)) return;

        handleStartUpload();

        const controller = new AbortController();
        abortControllerRef.current = controller;

        try {
            const authResponse = await fetch("/api/upload-auth");
            if (!authResponse.ok) {
                const errorText = await authResponse.text();
                throw new Error(
                    `Failed to authenticate upload (${authResponse.status}): ${errorText}`
                );
            }

            const { signature, expire, token, publicKey } =
                await authResponse.json();

            const uploadResponse = await upload({
                file,
                fileName: file.name,
                useUniqueFileName: true,
                folder: fileType === "video" ? "/videos" : "/images",
                publicKey,
                signature,
                expire,
                token,
                abortSignal: controller.signal,
                onProgress: handleProgress,
            });

            handleSuccess(uploadResponse);
        } catch (err) {
            onError(err);
        } finally {
            abortControllerRef.current = null;
        }
    };

    const handleCancel = () => {
        abortControllerRef.current?.abort();
    };

    return (
        <div className="space-y-2">
            <div className="flex items-center gap-2">
                <input
                    type="file"
                    accept={fileType === "video" ? "video/*" : "image/*"}
                    onChange={handleFileChange}
                    disabled={uploading}
                    className="file-input file-input-bordered w-full"
                />
                {uploading && (
                    <button
                        type="button"
                        onClick={handleCancel}
                        className="btn btn-outline btn-sm"
                    >
                        Cancel
                    </button>
                )}
            </div>

            {uploading && (
                <div className="flex items-center gap-2 text-sm text-primary">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Uploading... {progress}%</span>
                </div>
            )}

            {error && <div className="text-error text-sm">{error}</div>}
        </div>
    );
}
