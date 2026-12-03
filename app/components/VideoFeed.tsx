import Link from "next/link";
import { Clapperboard, PlusSquare } from "lucide-react";
import { type VideoDTO } from "@/lib/api-client";
import VideoComponent from "./VideoComponent";

interface VideoFeedProps {
    videos: VideoDTO[];
}

export default function VideoFeed({ videos }: VideoFeedProps) {
    if (videos.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-base-300 bg-base-100/70 px-6 py-16 text-center">
                <div className="ig-ring mb-4 rounded-full">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-base-100">
                        <Clapperboard className="h-7 w-7 text-[#dc2743]" />
                    </div>
                </div>
                <h3 className="text-lg font-bold">No reels yet</h3>
                <p className="mt-1 max-w-sm text-sm text-base-content/70">
                    Be the first creator to share a vertical reel with the
                    community.
                </p>
                <Link
                    href="/upload"
                    className="btn btn-sm mt-5 rounded-full border-0 text-white ig-gradient-hover gap-1.5 px-5"
                >
                    <PlusSquare className="h-4 w-4" />
                    Upload your first reel
                </Link>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {videos.map((video) => (
                <VideoComponent
                    key={video._id?.toString() ?? video.videoUrl}
                    video={video}
                />
            ))}
        </div>
    );
}
