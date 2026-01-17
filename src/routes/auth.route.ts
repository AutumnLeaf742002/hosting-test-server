import { Router } from "express"
import { loginController, logOutController, registerController } from "../controllers"
import { check } from "express-validator"

import { expressValidator } from "../middelwares"

const router = Router()

router.post("/login",
    [
        check("email", "El email es obligatio").notEmpty(),
        check("password", "La contraseña es obligatoria").notEmpty(),

        expressValidator
    ]
    , loginController)

router.post("/register",
    [
        check("name", "El nombre es obligatio").notEmpty().isLength({ min: 4, max: 20 }).withMessage("El nombre debe tener entre 4 y 20 caracteres"),
        check("email", "El email es obligatio").notEmpty(),
        check("password", "La contraseña es obligatoria").notEmpty().isLength({ min: 6, max: 16 }).withMessage("La contraseña debe tener entre 6 y 16 caracteres"),

        expressValidator
    ],

    registerController)

router.post("/logout", logOutController)

export default router