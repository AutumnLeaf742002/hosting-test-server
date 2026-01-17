import { Response } from "express";

const { COOKIE_SECURE, COOKIE_SAMESITE, COOKIE_MAX_AGE } = process.env

if (!COOKIE_SECURE || !COOKIE_SAMESITE || !COOKIE_MAX_AGE) throw new Error("COOKIE_SECURE, COOKIE_SAMESITE or COOKIE_MAX_AGE are not defined int the .env file")

export const setCookie = (res: Response, token: string) => {

    res.cookie("token", token, {
        httpOnly: true,
        secure: COOKIE_SECURE === "true",
        sameSite: COOKIE_SAMESITE as "lax" | "strict" | "none",
        maxAge: Number(COOKIE_MAX_AGE),
        path: "/",
    })
}