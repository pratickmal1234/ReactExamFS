import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    }, description: {
        type: String,
        required: true
    }, userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "userSchema",
        required: true
    }
}, { timestamps: true })

export default mongoose.model("taskData", taskSchema)