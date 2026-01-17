import jwt from "jsonwebtoken"

const jwtSeed = process.env.JWT_SEED

if (!jwtSeed) throw new Error("JWT_SEED is not defined in the .env file")

export const getToken = async (uid: string, email: string, name: string): Promise<string> => {

    return new Promise((resolve, reject) => {

        jwt.sign({

            uid,
            name,
            email

        }, jwtSeed, {

            expiresIn: "2h",

        }, (error, token) => {

            if (error || !token) {

                reject(error ?? new Error("JWT_NOT_CREATED"))
            } else {
                
                resolve(token)
            }
        })
    })
}