"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Image } from "@imagekit/next";
import { ArrowLeft, ImageIcon } from "lucide-react";
import { apiClient } from "@/lib/api-client";
import { type IImage } from "@/models/Images";

function ImageDetailSkeleton() {
    return (
        <div className="mx-auto max-w-sm rounded-3xl border border-base-300 bg-base-100 p-4">
            <div
                className="skeleton w-full rounded-2xl"
                style={{ aspectRatio: "4/5" }}
            />
            <div className="mt-4 space-y-2">
                <div className="skeleton h-5 w-2/3" />
                <div className="skeleton h-4 w-full" />
            </div>
        </div>
    );
}

function ImageDetailContent() {
    const params = useParams<{ id: string }>();
    const [image, setImage] = useState<IImage | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!params?.id) return;

        const loadImage = async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await apiClient.getAnImage(params.id);
                setImage(data);
            } catch {
                setError("Photo not found or could not be loaded.");
            } finally {
                setLoading(false);
            }
        };

        loadImage();
    }, [params?.id]);

    if (loading) {
        return <ImageDetailSkeleton />;
    }

    if (error || !image) {
        return (
            <div className="rounded-3xl border border-base-300 bg-base-100 p-10 text-center">
                <p className="text-base font-semibold text-error">
                    {error ?? "Photo not found"}
                </p>
                <Link
                    href="/"
                    className="btn btn-sm mt-4 rounded-full border-0 text-white ig-gradient-hover"
                >
                    Return Home
                </Link>
            </div>
        );
    }

    const width = image.transformation?.width ?? 1080;
    const height = image.transformation?.height ?? 1350;

    return (
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
            <div className="ig-ring mx-auto w-full max-w-sm rounded-3xl shadow-2xl">
                <div
                    className="overflow-hidden rounded-[22px] bg-base-200"
                    style={{ aspectRatio: "4/5" }}
                >
                    <Image
                        src={image.imageUrl}
                        alt={image.title}
                        width={width}
                        height={height}
                        transformation={[{ width, height }]}
                        className="h-full w-full object-cover"
                    />
                </div>
            </div>

            <div className="rounded-3xl border border-base-300/80 bg-base-100 p-6 shadow-lg">
                <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-base-200 px-3 py-1 text-xs font-semibold">
                    <ImageIcon className="h-3.5 w-3.5 text-[#bc1888]" />
                    ReelsPro Photo
                </div>
                <h1 className="text-2xl font-extrabold tracking-tight">
                    {image.title}
                </h1>
                {image.description && (
                    <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-base-content/75">
                        {image.description}
                    </p>
                )}
            </div>
        </div>
    );
}

export default function ImageDetailPage() {
    return (
        <div className="container mx-auto max-w-4xl px-4 py-10">
            <Link
                href="/"
                className="btn btn-ghost btn-sm mb-6 gap-1.5 rounded-full"
            >
                <ArrowLeft className="h-4 w-4" />
                Back to Feed
            </Link>

            <Suspense fallback={<ImageDetailSkeleton />}>
                <ImageDetailContent />
            </Suspense>
        </div>
    );
}
