import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { verifyRefreshToken, signAccessToken } from "@/lib/auth";

export async function POST(req: Request) {
    try {
        const refreshToken = req.headers.get("cookie")
            ?.split("; ")
            .find((row) => row.startsWith("refreshToken="))
            ?.split("=")[1];

        if (!refreshToken) {
            return NextResponse.json({ error: "Refresh token not found" }, { status: 401 });
        }

        const payload: any = verifyRefreshToken(refreshToken);
        if (!payload) {
            return NextResponse.json({ error: "Invalid refresh token" }, { status: 401 });
        }

        const savedToken = await prisma.refreshToken.findUnique({
            where: { token: refreshToken },
        });

        if (!savedToken || savedToken.expiresAt < new Date()) {
            return NextResponse.json({ error: "Refresh token expired or invalid" }, { status: 401 });
        }

        const newAccessToken = signAccessToken({
            userId: payload.userId,
            role: payload.role,
            email: payload.email,
        });

        return NextResponse.json({ accessToken: newAccessToken });
    } catch (error) {
        console.error("Refresh error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
