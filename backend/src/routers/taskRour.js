import express from "express"
import { hasToken } from "../middleware/hastoken.js"
import { createTask, delTask, getAll, updateTask } from "../controller/taskController.js"
import { TaskValidateSchema, validateTask } from "../validation/taskValidate.js"

const taskRout = express.Router()

taskRout.post("/creatTask", validateTask(TaskValidateSchema),hasToken, createTask)
taskRout.get("/getAll", hasToken,getAll)
taskRout.delete("/deleteTask/:id", hasToken,delTask)
taskRout.patch("/updateTask/:id", updateTask)


export default taskRout