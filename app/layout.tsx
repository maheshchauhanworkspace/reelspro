import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import Providers from "./components/Providers";
import Header from "./components/Header";
import Footer from "./components/Footer";
import "./globals.css";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "ReelsPro — Share Vertical Reels",
    description:
        "Upload, stream, and discover crisp vertical video reels powered by ImageKit and Next.js.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col bg-base-200/40">
                <Providers>
                    <Header />
                    <main className="flex-1">{children}</main>
                    <Suspense fallback={null}>
                        <Footer />
                    </Suspense>
                </Providers>
            </body>
        </html>
    );
}
