import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ImageDetail, { ImageDetailSkeleton } from "./ImageDetail";

export default function ImageDetailPage({
    params,
}: PageProps<"/images/[id]">) {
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
                <ImageDetailLoader params={params} />
            </Suspense>
        </div>
    );
}

async function ImageDetailLoader({
    params,
}: Pick<PageProps<"/images/[id]">, "params">) {
    const { id } = await params;

    return <ImageDetail id={id} />;
}
