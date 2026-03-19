import express from "express"
import { Login, Logout, Register } from "../controller/userCOntroller.js"
import { userValidateSchema, validateUser } from "../validation/userValidate.js"
import { hasToken } from "../middleware/hastoken.js"
const userRout = express.Router()

userRout.post("/register", validateUser(userValidateSchema), Register)
userRout.post("/login", Login)
userRout.post("/logout", hasToken, Logout)

export default userRout