"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Clapperboard, Heart } from "lucide-react";
import { useSession } from "next-auth/react";

export default function Footer() {
    const { data: session } = useSession();
    const [year, setYear] = useState(2026);

    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);

    return (
        <footer className="mt-16 border-t border-base-300/80 bg-base-100/70 backdrop-blur-md">
            <div className="h-[2px] w-full ig-gradient opacity-80" />
            <div className="container mx-auto flex flex-col items-center justify-between gap-6 px-4 py-8 sm:flex-row">
                <div className="flex items-center gap-3">
                    <div className="ig-gradient flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-md">
                        <Clapperboard className="h-5 w-5" />
                    </div>
                    <div>
                        <span className="text-lg font-bold tracking-tight ig-gradient-text">
                            ReelsPro
                        </span>
                        <p className="text-xs text-base-content/60">
                            Share vertical stories in crisp clarity
                        </p>
                    </div>
                </div>

                <nav
                    aria-label="Footer navigation"
                    className="flex flex-wrap items-center justify-center gap-5 text-sm font-medium text-base-content/75"
                >
                    <Link
                        href="/"
                        className="transition-colors hover:text-[#dc2743]"
                    >
                        Explore
                    </Link>
                    {session ? (
                        <Link
                            href="/upload"
                            className="transition-colors hover:text-[#dc2743]"
                        >
                            Upload Reel
                        </Link>
                    ) : (
                        <>
                            <Link
                                href="/login"
                                className="transition-colors hover:text-[#dc2743]"
                            >
                                Login
                            </Link>
                            <Link
                                href="/register"
                                className="transition-colors hover:text-[#dc2743]"
                            >
                                Register
                            </Link>
                        </>
                    )}
                </nav>

                <p className="flex items-center gap-1.5 text-xs text-base-content/60">
                    Made with{" "}
                    <Heart className="h-3.5 w-3.5 fill-[#dc2743] text-[#dc2743]" />{" "}
                    &copy; {year} ReelsPro
                </p>
            </div>
        </footer>
    );
}
