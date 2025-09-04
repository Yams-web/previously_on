import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
    
    const { pathname } = request.nextUrl;

    const protectedPaths = ["/series", "/movies"];
    let securizePath = false;
    protectedPaths.forEach(path => {
        if (path.includes(pathname)) {
            securizePath = true;
        }
    })

    const token = request.cookies.get("access_token");
    if (securizePath) {
        if (!token) {
            return NextResponse.redirect(new URL("/", request.url));
        }

        return NextResponse.next();
    }
}

export const config = {
    matcher: ["/series/:path*", "/movies/:path*"]
}
