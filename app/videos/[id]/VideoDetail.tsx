"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Video } from "@imagekit/next";
import { Film, MessageCircle } from "lucide-react";
import { apiClient, type VideoDTO } from "@/lib/api-client";
import LikeButton from "../../components/LikeButton";
import CommentSection from "../../components/CommentSection";

export function VideoDetailSkeleton() {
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

export default function VideoDetail({ id }: { id: string }) {
    const [video, setVideo] = useState<VideoDTO | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!id) return;

        let active = true;

        const loadVideo = async () => {
            try {
                const data = await apiClient.getAVideo(id);
                if (active) setVideo(data);
            } catch {
                if (active) setError("Reel not found or could not be loaded.");
            } finally {
                if (active) setLoading(false);
            }
        };

        loadVideo();

        return () => {
            active = false;
        };
    }, [id]);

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

    const videoId = video._id?.toString() ?? id;

    return (
        <div className="space-y-8">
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
                            playsInline
                            preload="metadata"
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

                    <div className="mt-5 flex items-center gap-5 border-t border-base-200 pt-4">
                        <LikeButton
                            type="video"
                            id={videoId}
                            likeCount={video.likeCount}
                            likedByMe={video.likedByMe}
                            size="lg"
                        />
                        <span className="inline-flex items-center gap-1.5 text-sm text-base-content/70">
                            <MessageCircle className="h-5 w-5" />
                            {video.commentCount ?? 0}
                        </span>
                    </div>
                </div>
            </div>

            <div id="comments" className="mx-auto max-w-2xl">
                <CommentSection
                    type="video"
                    id={videoId}
                    initialComments={video.comments ?? []}
                />
            </div>
        </div>
    );
}
