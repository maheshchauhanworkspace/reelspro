"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import {
    Clapperboard,
    Film,
    ImageIcon,
    PlusSquare,
    Sparkles,
    Zap,
} from "lucide-react";
import { apiClient, type ImageDTO, type VideoDTO } from "@/lib/api-client";
import VideoFeed from "./components/VideoFeed";
import ImageFeed from "./components/ImageFeed";

type FeedTab = "all" | "videos" | "images";

export default function Home() {
    const [videos, setVideos] = useState<VideoDTO[]>([]);
    const [images, setImages] = useState<ImageDTO[]>([]);
    const [activeTab, setActiveTab] = useState<FeedTab>("all");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [reloadKey, setReloadKey] = useState(0);
    const { data: session } = useSession();

    useEffect(() => {
        let active = true;

        Promise.all([apiClient.getVideos(), apiClient.getImages()])
            .then(([videoData, imageData]) => {
                if (!active) return;
                setVideos(Array.isArray(videoData) ? videoData : []);
                setImages(Array.isArray(imageData) ? imageData : []);
                setError(null);
            })
            .catch((err) => {
                if (!active) return;
                console.error("Error fetching feed:", err);
                setError(
                    "Could not load the feed right now. Please try again."
                );
            })
            .finally(() => {
                if (!active) return;
                setLoading(false);
            });

        return () => {
            active = false;
        };
    }, [reloadKey]);

    return (
        <div className="relative overflow-hidden">
            {/* Subtle Instagram-inspired ambient glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex justify-center blur-3xl"
            >
                <div className="h-72 w-[42rem] rounded-full opacity-20 ig-gradient" />
            </div>

            {/* Hero Landing Section */}
            <section className="container mx-auto px-4 pt-10 pb-8 md:pt-14 md:pb-12">
                <div className="relative overflow-hidden rounded-3xl border border-base-300/80 bg-base-100/90 p-8 shadow-xl backdrop-blur-md md:p-12">
                    <div className="ig-gradient absolute inset-x-0 top-0 h-1" />

                    <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                        <div className="max-w-2xl space-y-4">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-base-300 bg-base-200/70 px-3.5 py-1 text-xs font-semibold">
                                <Sparkles className="h-3.5 w-3.5 text-[#dc2743]" />
                                Vertical Reels &amp; Photo Studio
                            </span>

                            <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
                                Create &amp; share{" "}
                                <span className="ig-gradient-text">
                                    vibrant reels &amp; photos
                                </span>{" "}
                                in seconds.
                            </h1>

                            <p className="text-base text-base-content/75 sm:text-lg">
                                Upload crisp 9:16 vertical videos and sharp
                                photos powered by ImageKit streaming, and share
                                your stories with the ReelsPro community.
                            </p>

                            <div className="flex flex-wrap items-center gap-3 pt-2">
                                {session ? (
                                    <>
                                        <Link
                                            href="/upload"
                                            className="btn rounded-full border-0 px-6 text-white ig-gradient-hover gap-2"
                                        >
                                            <PlusSquare className="h-4 w-4" />
                                            Upload Reel
                                        </Link>
                                        <Link
                                            href="/upload?tab=image"
                                            className="btn btn-outline rounded-full px-6 gap-2"
                                        >
                                            <ImageIcon className="h-4 w-4" />
                                            Upload Photo
                                        </Link>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            href="/register"
                                            className="btn rounded-full border-0 px-6 text-white ig-gradient-hover gap-2"
                                        >
                                            <Zap className="h-4 w-4" />
                                            Get Started
                                        </Link>
                                        <Link
                                            href="/login"
                                            className="btn btn-outline rounded-full px-6"
                                        >
                                            Log in
                                        </Link>
                                    </>
                                )}
                                <a
                                    href="#reels-feed"
                                    className="btn btn-ghost rounded-full"
                                >
                                    Browse Feed
                                </a>
                            </div>
                        </div>

                        <div className="hidden lg:flex items-center gap-4">
                            <div className="ig-ring rounded-3xl shadow-2xl">
                                <div className="flex h-48 w-32 flex-col items-center justify-center gap-2 rounded-[22px] bg-base-100 p-4 text-center">
                                    <div className="ig-gradient flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-md">
                                        <Clapperboard className="h-6 w-6" />
                                    </div>
                                    <span className="text-xs font-bold">
                                        Reels &amp; Photos
                                    </span>
                                    <span className="text-[11px] text-base-content/60">
                                        ImageKit CDN
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Live Feed Tabs */}
            <section id="reels-feed" className="container mx-auto px-4 pb-12">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                        <span className="ig-gradient flex h-8 w-8 items-center justify-center rounded-lg text-white">
                            <Film className="h-4 w-4" />
                        </span>
                        <div>
                            <h2 className="text-xl font-bold tracking-tight">
                                Community Feed
                            </h2>
                            <p className="text-xs text-base-content/60">
                                Fresh reels and photos from creators
                            </p>
                        </div>
                    </div>

                    <div
                        role="tablist"
                        className="inline-flex rounded-full bg-base-200 p-1"
                    >
                        <button
                            type="button"
                            role="tab"
                            aria-selected={activeTab === "all"}
                            onClick={() => setActiveTab("all")}
                            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                                activeTab === "all"
                                    ? "ig-gradient text-white shadow-sm"
                                    : "text-base-content/70 hover:text-base-content"
                            }`}
                        >
                            All ({videos.length + images.length})
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={activeTab === "videos"}
                            onClick={() => setActiveTab("videos")}
                            className={`inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                                activeTab === "videos"
                                    ? "ig-gradient text-white shadow-sm"
                                    : "text-base-content/70 hover:text-base-content"
                            }`}
                        >
                            <Film className="h-3.5 w-3.5" />
                            Reels ({videos.length})
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={activeTab === "images"}
                            onClick={() => setActiveTab("images")}
                            className={`inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                                activeTab === "images"
                                    ? "ig-gradient text-white shadow-sm"
                                    : "text-base-content/70 hover:text-base-content"
                            }`}
                        >
                            <ImageIcon className="h-3.5 w-3.5" />
                            Photos ({images.length})
                        </button>
                    </div>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {[1, 2, 3, 4].map((item) => (
                            <div
                                key={item}
                                className="rounded-2xl border border-base-300 bg-base-100 p-3"
                            >
                                <div
                                    className="skeleton w-full rounded-xl"
                                    style={{ aspectRatio: "9/16" }}
                                />
                                <div className="mt-3 space-y-2">
                                    <div className="skeleton h-4 w-2/3" />
                                    <div className="skeleton h-3 w-full" />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : error ? (
                    <div className="alert alert-error rounded-2xl">
                        <span>{error}</span>
                        <button
                            type="button"
                            onClick={() => {
                                setLoading(true);
                                setError(null);
                                setReloadKey((key) => key + 1);
                            }}
                            className="btn btn-sm btn-ghost"
                        >
                            Retry
                        </button>
                    </div>
                ) : (
                    <div className="space-y-12">
                        {(activeTab === "all" || activeTab === "videos") && (
                            <div className="space-y-4">
                                {activeTab === "all" && (
                                    <h3 className="flex items-center gap-2 text-lg font-bold">
                                        <Film className="h-4 w-4 text-[#dc2743]" />
                                        Reels
                                    </h3>
                                )}
                                <VideoFeed videos={videos} />
                            </div>
                        )}

                        {(activeTab === "all" || activeTab === "images") && (
                            <div className="space-y-4">
                                {activeTab === "all" && (
                                    <h3 className="flex items-center gap-2 text-lg font-bold">
                                        <ImageIcon className="h-4 w-4 text-[#bc1888]" />
                                        Photos
                                    </h3>
                                )}
                                <ImageFeed images={images} />
                            </div>
                        )}
                    </div>
                )}
            </section>
        </div>
    );
}
