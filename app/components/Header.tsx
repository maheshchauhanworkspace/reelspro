"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import {
    Clapperboard,
    Compass,
    ImageIcon,
    LogIn,
    LogOut,
    PlusSquare,
    User,
    UserPlus,
} from "lucide-react";
import { useNotification } from "./Notification";

export default function Header() {
    const { data: session } = useSession();
    const { showNotification } = useNotification();
    const router = useRouter();

    const handleSignOut = async () => {
        try {
            await signOut({ redirect: false });
            showNotification("Signed out successfully", "success");
            router.push("/");
            router.refresh();
        } catch {
            showNotification("Failed to sign out", "error");
        }
    };

    const username = session?.user?.email?.split("@")[0] ?? "Creator";

    return (
        <header className="sticky top-0 z-40 border-b border-base-300/80 bg-base-100/80 backdrop-blur-lg">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <Link
                    href="/"
                    className="flex items-center gap-2.5 group"
                    onClick={() =>
                        showNotification("Welcome to ReelsPro", "info")
                    }
                >
                    <span className="ig-gradient flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-md transition-transform duration-200 group-hover:scale-105">
                        <Clapperboard className="h-5 w-5" />
                    </span>
                    <span className="text-xl font-extrabold tracking-tight ig-gradient-text">
                        ReelsPro
                    </span>
                </Link>

                <div className="flex items-center gap-2 sm:gap-3">
                    <Link
                        href="/"
                        className="btn btn-ghost btn-sm gap-1.5 rounded-full text-base-content/80"
                    >
                        <Compass className="h-4 w-4" />
                        <span className="hidden sm:inline">Explore</span>
                    </Link>

                    {session ? (
                        <Link
                            href="/upload"
                            className="btn btn-sm rounded-full border-0 text-white ig-gradient-hover gap-1.5 px-4 shadow-sm"
                        >
                            <PlusSquare className="h-4 w-4" />
                            <span>Create</span>
                        </Link>
                    ) : (
                        <div className="hidden sm:flex items-center gap-2">
                            <Link
                                href="/login"
                                className="btn btn-ghost btn-sm rounded-full"
                            >
                                Log in
                            </Link>
                            <Link
                                href="/register"
                                className="btn btn-sm rounded-full border-0 text-white ig-gradient-hover px-4"
                            >
                                Sign up
                            </Link>
                        </div>
                    )}

                    <div className="dropdown dropdown-end">
                        <div
                            tabIndex={0}
                            role="button"
                            aria-label="User menu"
                            className="cursor-pointer rounded-full p-0.5 transition-transform hover:scale-105"
                        >
                            <div
                                className={
                                    session
                                        ? "ig-ring rounded-full"
                                        : "rounded-full border border-base-300 p-[2px]"
                                }
                            >
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-base-100 text-xs font-bold uppercase">
                                    {session ? (
                                        username.slice(0, 2)
                                    ) : (
                                        <User className="h-4 w-4" />
                                    )}
                                </div>
                            </div>
                        </div>

                        <ul
                            tabIndex={0}
                            className="dropdown-content z-[50] mt-3 w-60 rounded-2xl border border-base-300/80 bg-base-100 p-2 shadow-xl"
                        >
                            {session ? (
                                <>
                                    <li className="px-3 py-2">
                                        <p className="text-xs text-base-content/60">
                                            Signed in as
                                        </p>
                                        <p className="truncate text-sm font-semibold">
                                            @{username}
                                        </p>
                                    </li>
                                    <li className="divider my-1" />
                                    <li>
                                        <Link
                                            href="/upload"
                                            className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm hover:bg-base-200"
                                        >
                                            <PlusSquare className="h-4 w-4 text-[#dc2743]" />
                                            Upload Reel
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/upload?tab=image"
                                            className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm hover:bg-base-200"
                                        >
                                            <ImageIcon className="h-4 w-4 text-[#bc1888]" />
                                            Upload Photo
                                        </Link>
                                    </li>
                                    <li>
                                        <button
                                            type="button"
                                            onClick={handleSignOut}
                                            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm text-error hover:bg-base-200"
                                        >
                                            <LogOut className="h-4 w-4" />
                                            Sign Out
                                        </button>
                                    </li>
                                </>
                            ) : (
                                <>
                                    <li>
                                        <Link
                                            href="/login"
                                            className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm hover:bg-base-200"
                                        >
                                            <LogIn className="h-4 w-4 text-[#dc2743]" />
                                            Log in
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/register"
                                            className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm hover:bg-base-200"
                                        >
                                            <UserPlus className="h-4 w-4 text-[#bc1888]" />
                                            Create Account
                                        </Link>
                                    </li>
                                </>
                            )}
                        </ul>
                    </div>
                </div>
            </div>
        </header>
    );
}
