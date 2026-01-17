import { Request, Response } from "express";

import { loginService, registerService } from "../services/auth.service";
import { getToken, setCookie } from "../helpers";

// /api/login
export const loginController = async (req: Request, res: Response) => {

    const { email, password } = req.body

    try {

        const user = await loginService({ email, password })

        const jwt = await getToken(user.uid, user.email, user.name)
        setCookie(res, jwt)

        res.status(200).json({
            ok: true,
            user: {
                ...user
            }
        })

    } catch (error: any) {

        if (error.message === "NOT_MATCH") {

            res.status(400).json({
                ok: false,
                message: "Email o contraseña incorrectos"
            })
        }
        else {

            console.log(error)
            res.status(500).json({
                ok: false,
                message: "Internal server error",
            })
        }
    }
}

// /api/register
export const registerController = async (req: Request, res: Response) => {

    const { name, email, password } = req.body

    try {

        const newUser = await registerService({ name, email, password })

        res.status(201).json({
            ok: true,
            message: "Usuario registrado",
            user: {
                ...newUser
            }
        })

    } catch (error: any) {

        console.log(`Ha ocurrido un error: ${error}`)

        if (error.message == "EMAIL_ALREADY_EXISTS") {

            res.status(400).json({
                ok: false,
                message: "Este email ya esta en uso",
            })
        }
        else {

            console.log(error)
            res.status(500).json({
                ok: false,
                message: "Internal server error",
            })
        }
    }

}

export const logOutController = (req: Request, res: Response) => {

    const { COOKIE_SECURE, COOKIE_SAMESITE } = process.env

    if (!COOKIE_SECURE || !COOKIE_SAMESITE) throw new Error("COOKIE_SECURE or COOKIE_SAMESITE are not defined int the .env file")

    res.clearCookie("token", {

        httpOnly: true,
        secure: COOKIE_SECURE === "true",
        sameSite: COOKIE_SAMESITE as "lax" | "strict" | "none",
    })

    return res.status(200).json({
        ok: true,
        msg: "Sesion terminada"
    })
}