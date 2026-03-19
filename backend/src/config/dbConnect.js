import mongoose from "mongoose";
import dotenv from "dotenv/config"

export async function dbConnect() {
    try {
        await mongoose.connect(process.env.url)
        console.log("db  connected");

    } catch (error) {
        console.log("db not connected", error);

    }
}