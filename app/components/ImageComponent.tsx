"use client";

import { Image } from "@imagekit/next";
import Link from "next/link";
import { ArrowUpRight, ImageIcon, MessageCircle } from "lucide-react";
import { type ImageDTO } from "@/lib/api-client";
import LikeButton from "./LikeButton";

export default function ImageComponent({ image }: { image: ImageDTO }) {
    const imageId = image._id?.toString() ?? "";

    const width = image.transformation?.width ?? 1080;
    const height = image.transformation?.height ?? 1350;

    return (
        <article className="group rounded-2xl bg-base-300/60 p-[1px] transition-all duration-300 hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:shadow-xl">
            <div className="flex h-full flex-col rounded-[15px] bg-base-100 p-3">
                <Link
                    href={`/images/${imageId}`}
                    className="relative block w-full overflow-hidden rounded-xl bg-base-200"
                    style={{ aspectRatio: "4/5" }}
                >
                    <Image
                        src={image.imageUrl}
                        alt={image.title}
                        width={width}
                        height={height}
                        transformation={[{ width, height }]}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="pointer-events-none absolute top-2.5 left-2.5 flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                        <ImageIcon className="h-3 w-3 text-[#f09433]" />
                        Photo
                    </span>
                </Link>

                <div className="mt-3 flex flex-1 flex-col justify-between gap-2 px-1">
                    <div>
                        <Link
                            href={`/images/${imageId}`}
                            className="inline-flex items-center gap-1 font-semibold text-base leading-snug transition-colors hover:text-[#dc2743]"
                        >
                            <span className="line-clamp-1">{image.title}</span>
                            <ArrowUpRight className="h-4 w-4 shrink-0 opacity-60" />
                        </Link>

                        {image.description && (
                            <p className="mt-1 text-sm text-base-content/70 line-clamp-2">
                                {image.description}
                            </p>
                        )}
                    </div>

                    <div className="flex items-center justify-between border-t border-base-200 pt-2.5">
                        <div className="flex items-center gap-3">
                            <LikeButton
                                type="image"
                                id={imageId}
                                likeCount={image.likeCount}
                                likedByMe={image.likedByMe}
                            />
                            <Link
                                href={`/images/${imageId}#comments`}
                                aria-label="Comments"
                                className="inline-flex items-center gap-1.5 text-xs font-medium text-base-content/70 transition-colors hover:text-[#dc2743]"
                            >
                                <MessageCircle className="h-4 w-4" />
                                {image.commentCount ?? 0}
                            </Link>
                        </div>

                        <Link
                            href={`/images/${imageId}`}
                            className="text-xs font-semibold ig-gradient-text hover:opacity-80"
                        >
                            Open Photo
                        </Link>
                    </div>
                </div>
            </div>
        </article>
    );
}
