import { DataTypes, Model } from "sequelize"
import sequelize from "../database/sequelize"

class Product extends Model {
    public uid!: string
    public name!: string
    public description!: string

    static associate(models: any) {

        Product.belongsTo(models.User, {
            foreignKey: "userId",
            as: "user"
        })
    }
}

Product.init(
    {
        uid: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            unique: true,
            allowNull: false,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        description: {
            type: DataTypes.TEXT,
        },
    }, { sequelize, modelName: "Product" })

export default Product
