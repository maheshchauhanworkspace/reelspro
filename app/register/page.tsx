"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Clapperboard, Loader2 } from "lucide-react";
import { useNotification } from "../components/Notification";

export default function Register() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();
    const { showNotification } = useNotification();

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");

        if (password !== confirmPassword) {
            const msg = "Passwords do not match";
            setError(msg);
            showNotification(msg, "error");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch("/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                const msg = data.error || "Registration failed";
                setError(msg);
                showNotification(msg, "error");
                return;
            }

            showNotification(
                "Account created! Please sign in to continue.",
                "success"
            );
            router.push("/login");
        } catch {
            const msg = "Something went wrong. Please try again.";
            setError(msg);
            showNotification(msg, "error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto flex min-h-[75vh] items-center justify-center px-4 py-10">
            <div className="w-full max-w-md overflow-hidden rounded-3xl border border-base-300/80 bg-base-100 shadow-xl">
                <div className="ig-gradient h-1.5 w-full" />
                <div className="p-8">
                    <div className="mb-6 flex flex-col items-center text-center">
                        <div className="ig-gradient mb-3 flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-md">
                            <Clapperboard className="h-6 w-6" />
                        </div>
                        <h1 className="text-2xl font-extrabold tracking-tight ig-gradient-text">
                            Create your account
                        </h1>
                        <p className="mt-1 text-sm text-base-content/65">
                            Join ReelsPro and start sharing vertical videos
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="form-control">
                            <label htmlFor="email" className="label">
                                <span className="label-text font-medium">
                                    Email
                                </span>
                            </label>
                            <input
                                type="email"
                                id="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="input input-bordered w-full rounded-xl"
                            />
                        </div>

                        <div className="form-control">
                            <label htmlFor="password" className="label">
                                <span className="label-text font-medium">
                                    Password
                                </span>
                            </label>
                            <input
                                type="password"
                                id="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="input input-bordered w-full rounded-xl"
                            />
                        </div>

                        <div className="form-control">
                            <label htmlFor="confirmPassword" className="label">
                                <span className="label-text font-medium">
                                    Confirm Password
                                </span>
                            </label>
                            <input
                                type="password"
                                id="confirmPassword"
                                placeholder="••••••••"
                                value={confirmPassword}
                                onChange={(e) =>
                                    setConfirmPassword(e.target.value)
                                }
                                required
                                className="input input-bordered w-full rounded-xl"
                            />
                        </div>

                        {error && (
                            <p className="text-sm text-error">{error}</p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn w-full rounded-xl border-0 text-white ig-gradient-hover"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Creating account...
                                </>
                            ) : (
                                "Sign up"
                            )}
                        </button>
                    </form>

                    <p className="mt-6 text-center text-sm text-base-content/70">
                        Already have an account?{" "}
                        <Link
                            href="/login"
                            className="font-semibold ig-gradient-text hover:opacity-80"
                        >
                            Log in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
