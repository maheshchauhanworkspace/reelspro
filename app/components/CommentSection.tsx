"use client";

import { useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { Loader2, MessageCircle, Send } from "lucide-react";
import { apiClient, type CommentDTO, type ContentType } from "@/lib/api-client";
import { useNotification } from "./Notification";

interface CommentSectionProps {
    type: ContentType;
    id: string;
    initialComments?: CommentDTO[];
}

function formatDate(value: string) {
    return new Date(value).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
}

export default function CommentSection({
    type,
    id,
    initialComments = [],
}: CommentSectionProps) {
    const { status } = useSession();
    const { showNotification } = useNotification();
    const [comments, setComments] = useState<CommentDTO[]>(initialComments);
    const [text, setText] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const value = text.trim();
        if (!value || !id || submitting) return;

        if (status !== "authenticated") {
            showNotification("Log in to comment", "info");
            return;
        }

        setSubmitting(true);
        try {
            const { comment } = await apiClient.addComment(type, id, value);
            setComments((prev) => [...prev, comment]);
            setText("");
        } catch (error) {
            showNotification(
                error instanceof Error ? error.message : "Could not post comment",
                "error"
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <section className="rounded-3xl border border-base-300/80 bg-base-100 p-6 shadow-lg">
            <h2 className="flex items-center gap-2 text-lg font-bold">
                <MessageCircle className="h-4 w-4 text-[#dc2743]" />
                Comments
                <span className="rounded-full bg-base-200 px-2 py-0.5 text-xs font-semibold text-base-content/70">
                    {comments.length}
                </span>
            </h2>

            <form onSubmit={handleSubmit} className="mt-4 space-y-2">
                <label htmlFor="comment-input" className="sr-only">
                    Write a comment
                </label>
                <textarea
                    id="comment-input"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    maxLength={500}
                    rows={3}
                    placeholder="Add a comment..."
                    className="textarea textarea-bordered w-full rounded-xl"
                />
                <div className="flex items-center justify-between gap-3">
                    <p className="text-xs text-base-content/60">
                        {status === "authenticated" ? (
                            <>
                                {text.length}/500 characters
                            </>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="font-semibold ig-gradient-text"
                                >
                                    Log in
                                </Link>{" "}
                                to join the conversation
                            </>
                        )}
                    </p>
                    <button
                        type="submit"
                        disabled={
                            submitting || !text.trim() || !id
                        }
                        className="btn btn-sm rounded-full border-0 text-white ig-gradient-hover gap-1.5 px-4 disabled:opacity-50"
                    >
                        {submitting ? (
                            <>
                                <Loader2 className="h-4 w-4 animate-spin" />
                                Posting
                            </>
                        ) : (
                            <>
                                <Send className="h-4 w-4" />
                                Post
                            </>
                        )}
                    </button>
                </div>
            </form>

            {comments.length === 0 ? (
                <p className="mt-5 rounded-2xl border border-dashed border-base-300 px-4 py-6 text-center text-sm text-base-content/60">
                    No comments yet. Be the first to share your thoughts.
                </p>
            ) : (
                <ul className="mt-5 space-y-3">
                    {comments.map((comment) => (
                        <li
                            key={comment.id}
                            className="flex gap-3 rounded-2xl bg-base-200/50 p-3"
                        >
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-base-100 text-xs font-bold uppercase">
                                {(comment.email || "?").slice(0, 2)}
                            </span>
                            <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="truncate text-sm font-semibold">
                                        {comment.email
                                            ? `@${comment.email.split("@")[0]}`
                                            : "Creator"}
                                    </span>
                                    {comment.isMine && (
                                        <span className="rounded-full bg-base-100 px-2 py-0.5 text-[10px] font-semibold text-base-content/60">
                                            You
                                        </span>
                                    )}
                                    <span className="text-[11px] text-base-content/50">
                                        {formatDate(comment.createdAt)}
                                    </span>
                                </div>
                                <p className="mt-0.5 break-words text-sm text-base-content/80">
                                    {comment.text}
                                </p>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}
