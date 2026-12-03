"use client";

import { Video } from "@imagekit/next";
import Link from "next/link";
import { ArrowUpRight, Film, MessageCircle } from "lucide-react";
import { type VideoDTO } from "@/lib/api-client";
import LikeButton from "./LikeButton";

export default function VideoComponent({ video }: { video: VideoDTO }) {
    const videoId = video._id?.toString() ?? "";

    return (
        <article className="group rounded-2xl bg-base-300/60 p-[1px] transition-all duration-300 hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:shadow-xl">
            <div className="flex h-full flex-col rounded-[15px] bg-base-100 p-3">
                <div
                    className="relative w-full overflow-hidden rounded-xl bg-black"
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
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover"
                    />
                    <span className="pointer-events-none absolute top-2.5 left-2.5 flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                        <Film className="h-3 w-3 text-[#f09433]" />
                        Reel
                    </span>
                </div>

                <div className="mt-3 flex flex-1 flex-col justify-between gap-2 px-1">
                    <div>
                        <Link
                            href={`/videos/${videoId}`}
                            className="inline-flex items-center gap-1 font-semibold text-base leading-snug transition-colors hover:text-[#dc2743]"
                        >
                            <span className="line-clamp-1">{video.title}</span>
                            <ArrowUpRight className="h-4 w-4 shrink-0 opacity-60" />
                        </Link>

                        {video.description && (
                            <p className="mt-1 text-sm text-base-content/70 line-clamp-2">
                                {video.description}
                            </p>
                        )}
                    </div>

                    <div className="flex items-center justify-between border-t border-base-200 pt-2.5">
                        <div className="flex items-center gap-3">
                            <LikeButton
                                type="video"
                                id={videoId}
                                likeCount={video.likeCount}
                                likedByMe={video.likedByMe}
                            />
                            <Link
                                href={`/videos/${videoId}#comments`}
                                aria-label="Comments"
                                className="inline-flex items-center gap-1.5 text-xs font-medium text-base-content/70 transition-colors hover:text-[#dc2743]"
                            >
                                <MessageCircle className="h-4 w-4" />
                                {video.commentCount ?? 0}
                            </Link>
                        </div>

                        <Link
                            href={`/videos/${videoId}`}
                            className="text-xs font-semibold ig-gradient-text hover:opacity-80"
                        >
                            Open Reel
                        </Link>
                    </div>
                </div>
            </div>
        </article>
    );
}
