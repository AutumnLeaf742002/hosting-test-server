import { Sequelize } from "sequelize"

const db = process.env.DB
const user = process.env.DB_USER
const password = process.env.DB_PASSWORD

if (!db || !user || !password) throw new Error("DB, DB_USER or DB_PASSWORD are not defined int the .env file")

const sequelize = new Sequelize(
    db,
    user,
    password,
    {
        host: "localhost",
        dialect: "mysql",
        logging: false,
    }
)

export default sequelize
