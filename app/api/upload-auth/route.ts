import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { getUploadAuthParams } from "@imagekit/next/server";
import { authOptions } from "@/lib/auth";

export async function GET() {
    const session = await getServerSession(authOptions);
    if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
        const publicKey = process.env.NEXT_PUBLIC_PUBLIC_KEY;

        if (!privateKey || !publicKey) {
            return NextResponse.json(
                { error: "ImageKit API keys are not configured" },
                { status: 500 }
            );
        }

        const { token, expire, signature } = getUploadAuthParams({
            privateKey,
            publicKey,
        });

        return NextResponse.json({
            token,
            expire,
            signature,
            publicKey,
        });
    } catch (error) {
        console.error("ImageKit upload auth error:", error);
        return NextResponse.json(
            { error: "Failed to generate upload auth parameters" },
            { status: 500 }
        );
    }
}
