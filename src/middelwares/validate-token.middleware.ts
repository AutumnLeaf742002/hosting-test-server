import { NextFunction, Request, Response } from "express"
import jwt, { JwtPayload } from "jsonwebtoken"

interface CustomJwtPayload extends JwtPayload {
    uid: string
    name: string
    email: string
}

interface AuthRequest extends Request {
    uid: string
    name: string
    email: string
}


export const validateToken = (req: Request, res: Response, next: NextFunction) => {

    const token = req.cookies?.token
    const jwtSeed = process.env.JWT_SEED

    if (!jwtSeed) {

        throw new Error("JWT_SEED not defined in the env file")
    }

    if (!token) {

        return res.status(401).json({

            ok: false,
            message: "No autenticado",
            notAuthenticated: true
        })
    }

    try {

        const decoded = jwt.verify(token, jwtSeed)

        if (typeof decoded === "string") {
            return res.status(401).json({
                ok: false,
                message: "Token inválido"
            })
        }

        const payload = decoded as CustomJwtPayload

        const authReq = req as AuthRequest

        authReq.uid = payload.uid
        authReq.name = payload.name
        authReq.email = payload.email

        next()

    } catch (error) {

        return res.status(401).json({

            ok: false,
            message: "token invalido"
        })
    }
}