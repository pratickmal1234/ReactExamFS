import express from "express"
import dotenv from "dotenv/config"
import cors from "cors"
import { dbConnect } from "./src/config/dbConnect.js"
import userRout from "./src/routers/userRout.js"
import taskRout from "./src/routers/taskRour.js"

const app = express()
const port = process.env.port
app.use(cors());

dbConnect()

app.use(express.json())

app.use("/user", userRout)
app.use("/task", taskRout)

app.listen(port, () => {
    console.log(`the port is running on ${port}`);

})