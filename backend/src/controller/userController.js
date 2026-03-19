import userSchema from "../model/userSchema.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import sessionSchema from "../model/sessionSchema.js"




export const Register = async (req, res) => {
    try {
        const { name, email, password } = req.body
        const existing = await userSchema.findOne({ email })
        if (existing) {
            return res.status(400).json({
                success: false,
                message: "user already existing"
            })
        }
        const hasPassword = await bcrypt.hash(password, 10)
        const user = await userSchema.create({ name, email, password: hasPassword })
        if (user) {
            return res.status(201).json({
                success: true,
                message: "user register successfuly",
                user
            })
        } else {
            return res.status(400).json({
                success: false,
                message: "user not register"
            })
        }

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const Login = async (req, res) => {
    try {
        const { email, password } = req.body
        const existing = await userSchema.findOne({ email })
        if (!existing) {
            return res.status(400).json({
                success: false,
                message: "user not found register fast"
            })
        }
        const checkPassword = await bcrypt.compare(password, existing.password)
        if (!checkPassword) {
            return res.status(400).json({
                success: false,
                message: "incurrect password try again"
            })
        } else {

            await sessionSchema.create({ userId: existing._id })
            const accessToken = jwt.sign({ id: existing._id }, process.env.secretKey, { expiresIn: "5d" })
            const refressToken = jwt.sign({ id: existing._id }, process.env.secretKey, { expiresIn: "30d" })
            existing.isLoged = true;
            await existing.save()
            return res.status(200).json({
                success: true,
                message: "user login successfuly",
                accessToken: accessToken,
                refressToken: refressToken,
                existing
            })
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const Logout = async (req, res) => {
    try {
        const existing = await sessionSchema.findOne({ userId: req.userId })
        const user = await userSchema.findById({ _id: req.userId })
        if (existing) {
            await sessionSchema.findByIdAndDelete({ userId: req.userId })
            user.isLoged = false
            await user.save()
            return res.status(200).json({
                success: true,
                message: "user logout successfuly",
                user
            })
        } else {
            return res.status(400).json({
                success: false,
                message: "user not logout"
            })
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}