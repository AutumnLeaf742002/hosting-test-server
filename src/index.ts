import express from "express"
import "dotenv/config"
import sequelize from "./database/sequelize"
import "./models"
import cookieParser from "cookie-parser"

import authRoutes from "./routes/auth.route"
import productRoutes from "./routes/product.route"

const app = express()
const port = process.env.PORT

app.use(express.json())
app.use(cookieParser())

app.listen(port, () => {
    console.log(`App listening on port ${port}`)
})

const start = async () => {

    try {

        await sequelize.authenticate()
        console.log("DB connected")

        // await sequelize.sync({ force: true })
        // console.log("DB synchronized")

    } catch (error) {

        console.log(`Error to connect to BD ${error}`)
    }
}

start()

app.use("/api/auth", authRoutes)
app.use("/api/product", productRoutes)