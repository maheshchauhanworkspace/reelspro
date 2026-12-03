import withAuth from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
    function middleware() {
        return NextResponse.next();
    },
    {
        callbacks: {
            authorized: ({ token, req }) => {
                const { pathname } = req.nextUrl;

                //allow auth related routes
                if (
                    pathname.startsWith("/api/auth") ||
                    pathname === "/login" ||
                    pathname === "/register"
                ) {
                    return true
                }

                //public
                if (
                    pathname === "/" ||
                    pathname.startsWith("/api/videos") ||
                    pathname.startsWith("/videos") ||
                    pathname.startsWith("/api/images") ||
                    pathname.startsWith("/images") ||
                    pathname.startsWith("/api/likes") ||
                    pathname.startsWith("/api/comments")
                ) {
                    return true
                }

                return !!token
            }
        }
    }
)

export const config = {
    matcher: ["/((?!_next/static|_next/image|favicon.ico|public/).*)"],
}