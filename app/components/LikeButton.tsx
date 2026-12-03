"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Heart } from "lucide-react";
import { apiClient, type ContentType } from "@/lib/api-client";
import { useNotification } from "./Notification";

interface LikeButtonProps {
    type: ContentType;
    id: string;
    likeCount?: number;
    likedByMe?: boolean;
    size?: "sm" | "lg";
}

export default function LikeButton({
    type,
    id,
    likeCount = 0,
    likedByMe = false,
    size = "sm",
}: LikeButtonProps) {
    const { status } = useSession();
    const router = useRouter();
    const { showNotification } = useNotification();
    const [liked, setLiked] = useState(likedByMe);
    const [count, setCount] = useState(likeCount);
    const [pending, setPending] = useState(false);

    const handleClick = async () => {
        if (!id || pending) return;

        if (status !== "authenticated") {
            showNotification("Log in to like posts", "info");
            router.push("/login");
            return;
        }

        const nextLiked = !liked;
        setPending(true);
        setLiked(nextLiked);
        setCount((prev) => Math.max(0, prev + (nextLiked ? 1 : -1)));

        try {
            const result = await apiClient.toggleLike(type, id);
            setLiked(result.liked);
            setCount(result.likeCount);
        } catch (error) {
            setLiked(!nextLiked);
            setCount((prev) => Math.max(0, prev + (nextLiked ? -1 : 1)));
            showNotification(
                error instanceof Error ? error.message : "Could not update like",
                "error"
            );
        } finally {
            setPending(false);
        }
    };

    const iconClass = size === "lg" ? "h-5 w-5" : "h-4 w-4";

    return (
        <button
            type="button"
            onClick={handleClick}
            disabled={pending || !id}
            aria-pressed={liked}
            aria-label={liked ? "Unlike" : "Like"}
            className={`inline-flex items-center gap-1.5 font-medium text-base-content/70 transition-colors hover:text-[#dc2743] disabled:opacity-60 ${
                size === "lg" ? "text-sm" : "text-xs"
            }`}
        >
            <Heart
                className={`${iconClass} transition-transform active:scale-125 ${
                    liked ? "fill-[#dc2743] text-[#dc2743]" : ""
                }`}
            />
            {count > 0 ? count : "Like"}
        </button>
    );
}
