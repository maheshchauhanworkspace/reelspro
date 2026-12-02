"use client";

import { Video } from "@imagekit/next";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Film, Heart } from "lucide-react";
import { type IVideo } from "@/models/Videos";

export default function VideoComponent({ video }: { video: IVideo }) {
    const videoId = video._id?.toString() ?? "";
    const [liked, setLiked] = useState(false);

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
                        <button
                            type="button"
                            onClick={() => setLiked((prev) => !prev)}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-base-content/70 transition-colors hover:text-[#dc2743]"
                            aria-label={liked ? "Unlike reel" : "Like reel"}
                        >
                            <Heart
                                className={`h-4 w-4 transition-transform active:scale-125 ${
                                    liked
                                        ? "fill-[#dc2743] text-[#dc2743]"
                                        : ""
                                }`}
                            />
                            {liked ? "Liked" : "Like"}
                        </button>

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
