import Link from "next/link";
import { ImageIcon, PlusSquare } from "lucide-react";
import { type ImageDTO } from "@/lib/api-client";
import ImageComponent from "./ImageComponent";

interface ImageFeedProps {
    images: ImageDTO[];
}

export default function ImageFeed({ images }: ImageFeedProps) {
    if (images.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-base-300 bg-base-100/70 px-6 py-16 text-center">
                <div className="ig-ring mb-4 rounded-full">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-base-100">
                        <ImageIcon className="h-7 w-7 text-[#bc1888]" />
                    </div>
                </div>
                <h3 className="text-lg font-bold">No photos yet</h3>
                <p className="mt-1 max-w-sm text-sm text-base-content/70">
                    Upload your first high-resolution photo to start the feed.
                </p>
                <Link
                    href="/upload?tab=image"
                    className="btn btn-sm mt-5 rounded-full border-0 text-white ig-gradient-hover gap-1.5 px-5"
                >
                    <PlusSquare className="h-4 w-4" />
                    Upload your first photo
                </Link>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {images.map((image) => (
                <ImageComponent
                    key={image._id?.toString() ?? image.imageUrl}
                    image={image}
                />
            ))}
        </div>
    );
}
