"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Video } from "@imagekit/next";
import { ArrowLeft, Film } from "lucide-react";
import { apiClient } from "@/lib/api-client";
import { type IVideo } from "@/models/Videos";

function VideoDetailSkeleton() {
    return (
        <div className="mx-auto max-w-sm rounded-3xl border border-base-300 bg-base-100 p-4">
            <div
                className="skeleton w-full rounded-2xl"
                style={{ aspectRatio: "9/16" }}
            />
            <div className="mt-4 space-y-2">
                <div className="skeleton h-5 w-2/3" />
                <div className="skeleton h-4 w-full" />
            </div>
        </div>
    );
}

function VideoDetailContent() {
    const params = useParams<{ id: string }>();
    const [video, setVideo] = useState<IVideo | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!params?.id) return;

        const loadVideo = async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await apiClient.getAVideo(params.id);
                setVideo(data);
            } catch {
                setError("Reel not found or could not be loaded.");
            } finally {
                setLoading(false);
            }
        };

        loadVideo();
    }, [params?.id]);

    if (loading) {
        return <VideoDetailSkeleton />;
    }

    if (error || !video) {
        return (
            <div className="rounded-3xl border border-base-300 bg-base-100 p-10 text-center">
                <p className="text-base font-semibold text-error">
                    {error ?? "Reel not found"}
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

    return (
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2">
            <div className="ig-ring mx-auto w-full max-w-sm rounded-3xl shadow-2xl">
                <div
                    className="overflow-hidden rounded-[22px] bg-black"
                    style={{ aspectRatio: "9/16" }}
                >
                    <Video
                        src={video.videoUrl}
                        transformation={[
                            {
                                height: video.transformation?.height ?? 1920,
                                width: video.transformation?.width ?? 1080,
                            },
                        ]}
                        controls={video.controls ?? true}
                        className="h-full w-full object-cover"
                    />
                </div>
            </div>

            <div className="rounded-3xl border border-base-300/80 bg-base-100 p-6 shadow-lg">
                <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-base-200 px-3 py-1 text-xs font-semibold">
                    <Film className="h-3.5 w-3.5 text-[#dc2743]" />
                    ReelsPro Video
                </div>
                <h1 className="text-2xl font-extrabold tracking-tight">
                    {video.title}
                </h1>
                {video.description && (
                    <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-base-content/75">
                        {video.description}
                    </p>
                )}
            </div>
        </div>
    );
}

export default function VideoDetailPage() {
    return (
        <div className="container mx-auto max-w-4xl px-4 py-10">
            <Link
                href="/"
                className="btn btn-ghost btn-sm mb-6 gap-1.5 rounded-full"
            >
                <ArrowLeft className="h-4 w-4" />
                Back to Reels
            </Link>

            <Suspense fallback={<VideoDetailSkeleton />}>
                <VideoDetailContent />
            </Suspense>
        </div>
    );
}
