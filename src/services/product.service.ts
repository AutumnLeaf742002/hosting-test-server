import { User, Product } from "../models"

interface CreateProductInput {
    name: string,
    description: string,
    uid: string
}

interface UpdateProductInput {
    uid: string,
    name: string,
    description: string
}

export const createProduct = async ({ name, description, uid }: CreateProductInput) => {

    const user = await User.findOne({ where: { uid } })

    if (!user) {
        throw new Error("User not found")
    }

    const { id } = user?.dataValues

    const newProduct = await Product.create({ name, description, userId: id })

    return {
        uid: newProduct.dataValues.uid,
        name: newProduct.dataValues.name,
        description: newProduct.dataValues.description
    }
}

export const getAllProducts = async () => {

    const products = await Product.findAll({
        include: {
            association: "user",
            attributes: { exclude: ['id', 'createdAt', 'updatedAt', 'userId', 'password'] }
        },
        attributes: ["uid", "name", "description"]
    })

    return products
}

export const updateProduct = async ({ uid, name, description }: UpdateProductInput) => {

    const [affectedRows] = await Product.update({ name, description }, { where: { uid } })

    if (affectedRows === 0) {
        throw new Error("Product to update not found")
    }

    const product = await Product.findOne({
        where: { uid },
        attributes: ["uid", "name", "description"],
        include: {
            association: "user",
            attributes: ["uid", "name", "email"]
        }
    })

    return product
}

export const deleteProduct = async ({ uid }: { uid: string }) => {

    const affectedRows = await Product.destroy({ where: { uid } })

    if (affectedRows === 0) {
        throw new Error("Product to delete not found")
    }

    return true
}