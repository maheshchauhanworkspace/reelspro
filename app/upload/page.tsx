import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import UploadStudio from "./UploadStudio";

export default function VideoUploadPage({
    searchParams,
}: PageProps<"/upload">) {
    return (
        <div className="container mx-auto max-w-2xl px-4 py-10">
            <Link
                href="/"
                className="btn btn-ghost btn-sm mb-6 gap-1.5 rounded-full"
            >
                <ArrowLeft className="h-4 w-4" />
                Back to Feed
            </Link>

            <Suspense
                fallback={
                    <div className="rounded-3xl border border-base-300 bg-base-100 p-8">
                        <div className="skeleton h-8 w-48 mb-6" />
                        <div className="skeleton h-64 w-full rounded-2xl" />
                    </div>
                }
            >
                <UploadStudioLoader searchParams={searchParams} />
            </Suspense>
        </div>
    );
}

async function UploadStudioLoader({
    searchParams,
}: Pick<PageProps<"/upload">, "searchParams">) {
    const params = await searchParams;
    const initialTab = params?.tab === "image" ? "image" : "video";

    return <UploadStudio initialTab={initialTab} />;
}
