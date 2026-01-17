import { Router } from "express"
import { check } from "express-validator"

import { createProduct, deleteProduct, getAllProducts, updateProduct } from "../controllers"
import { expressValidator, validateToken } from "../middelwares"

const router = Router()

router.use(validateToken)

router.get("/", getAllProducts)

router.post("/create",
    [
        check("name", "El nombre es obligatorio").notEmpty().isLength({ min: 3, max: 50 }).withMessage("El nombre debe estar entre 3 y 50 caracteres"),
        check("description", "La descripcion es obligatoria").notEmpty().isLength({ max: 250 }).withMessage("La descripcion debe puede tener maximo 250 caracteres"),

        expressValidator
    ],

    createProduct
)

router.put("/:id",
    [
        check("name", "El nombre es obligatorio").notEmpty().isLength({ min: 3, max: 50 }).withMessage("El nombre debe estar entre 3 y 50 caracteres"),
        check("description", "La descripcion es obligatoria").notEmpty().isLength({ max: 250 }).withMessage("La descripcion debe puede tener maximo 250 caracteres"),

        expressValidator
    ],

    updateProduct
)

router.delete("/:id", deleteProduct)

export default router