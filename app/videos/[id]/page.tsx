import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import VideoDetail, { VideoDetailSkeleton } from "./VideoDetail";

export default function VideoDetailPage({
    params,
}: PageProps<"/videos/[id]">) {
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
                <VideoDetailLoader params={params} />
            </Suspense>
        </div>
    );
}

async function VideoDetailLoader({
    params,
}: Pick<PageProps<"/videos/[id]">, "params">) {
    const { id } = await params;

    return <VideoDetail id={id} />;
}
