"use client";

import { useState } from "react";
import { Film, ImageIcon } from "lucide-react";
import VideoUploadForm from "../components/VideoUploadForm";
import ImageUploadForm from "../components/ImageUploadForm";

type UploadTab = "video" | "image";

export default function UploadStudio({
    initialTab = "video",
}: {
    initialTab?: UploadTab;
}) {
    const [activeTab, setActiveTab] = useState<UploadTab>(initialTab);

    return (
        <div className="overflow-hidden rounded-3xl border border-base-300/80 bg-base-100 shadow-xl">
            <div className="ig-gradient h-1.5 w-full" />
            <div className="p-6 sm:p-8">
                <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3">
                        <div className="ig-gradient flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-md">
                            {activeTab === "video" ? (
                                <Film className="h-5 w-5" />
                            ) : (
                                <ImageIcon className="h-5 w-5" />
                            )}
                        </div>
                        <div>
                            <h1 className="text-2xl font-extrabold tracking-tight ig-gradient-text">
                                {activeTab === "video"
                                    ? "Upload New Reel"
                                    : "Upload New Photo"}
                            </h1>
                            <p className="text-sm text-base-content/65">
                                {activeTab === "video"
                                    ? "Share a vertical video with the ReelsPro feed"
                                    : "Share a crisp photo post via ImageKit"}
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
                            aria-selected={activeTab === "video"}
                            onClick={() => setActiveTab("video")}
                            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-semibold transition-all ${
                                activeTab === "video"
                                    ? "ig-gradient text-white shadow-sm"
                                    : "text-base-content/70 hover:text-base-content"
                            }`}
                        >
                            <Film className="h-4 w-4" />
                            Reel
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={activeTab === "image"}
                            onClick={() => setActiveTab("image")}
                            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-semibold transition-all ${
                                activeTab === "image"
                                    ? "ig-gradient text-white shadow-sm"
                                    : "text-base-content/70 hover:text-base-content"
                            }`}
                        >
                            <ImageIcon className="h-4 w-4" />
                            Photo
                        </button>
                    </div>
                </div>

                {activeTab === "video" ? (
                    <VideoUploadForm />
                ) : (
                    <ImageUploadForm />
                )}
            </div>
        </div>
    );
}
