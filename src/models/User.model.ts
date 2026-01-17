import { DataTypes, Model } from "sequelize";
import sequelize from "../database/sequelize";

class User extends Model {

    public uid!: string
    public name!: string
    public email!: string
    public password!: string

    static associate(models: any) {

        User.hasMany(models.Product, {

            foreignKey: "userId",
            as: "products"
        })
    }
}

User.init(
    {
        uid: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            allowNull: false,
            unique: true
        },
        name: {
            type: DataTypes.STRING(100),
            allowNull: false
        },
        email: {
            type: DataTypes.STRING(150),
            allowNull: false,
            unique: true
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false
        }
    }, { sequelize, modelName: "User" })

export default User