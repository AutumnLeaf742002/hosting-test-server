import { Request, Response } from "express";
import { createProduct as createProductService, getAllProducts as getAllProductsService, updateProduct as updateProductService, deleteProduct as deleteProductService } from "../services/product.service";

interface AuthRequestInput extends Request {
    name: string,
    email: string,
    uid: string
}

interface UpdateProductInput extends Request {
    uid: string,
    name: string,
    description: string
}

// GET /api/product/
export const getAllProducts = async (_: Request, res: Response) => {

    try {

        const products = await getAllProductsService()

        res.status(200).json({
            ok: true,
            products
        })

    } catch (error) {

        console.log(error)

        res.status(500).json({

            ok: false,
            message: "Internal server error",
            error
        })

    }
}

// POST /api/product/create
export const createProduct = async (req: Request, res: Response) => {

    const authReq = req as AuthRequestInput

    const { name, description } = req.body
    const uid = authReq.uid

    try {

        const product = await createProductService({ name, description, uid })

        res.status(201).json({
            ok: true,
            message: "Product created",
            product
        })

    } catch (error) {

        console.log(error)

        res.status(500).json({

            ok: false,
            message: "Internal server error",
            error
        })

    }
}

// PUT /api/product/:id
export const updateProduct = async (req: Request, res: Response) => {

    const productReq = req as UpdateProductInput

    const { id } = req.params

    if (!id) {

        return res.status(400).json({
            ok: false,
            message: "Product ID es obligatorio"
        })
    }

    const { name, description } = productReq.body

    try {

        const product = await updateProductService({ uid: id.toString(), name, description })

        res.status(200).json({
            ok: true,
            product
        })

    } catch (error) {

        console.log(error)

        res.status(500).json({

            ok: false,
            message: "Internal server error",
            error
        })

    }
}

// DELETE /api/product/:id
export const deleteProduct = async (req: Request, res: Response) => {

    const { id } = req.params

    if (!id) {

        return res.status(400).json({
            ok: false,
            message: "Product ID es obligatorio"
        })
    }

    try {

        await deleteProductService({ uid: id.toString() })

        res.status(200).json({
            ok: true,
            message: "Producto eliminado con exito"
        })

    } catch (error) {

        console.log(error)

        res.status(500).json({

            ok: false,
            message: "Internal server error",
            error
        })

    }
}
