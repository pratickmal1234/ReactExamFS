import taskSchema from "../model/taskSchema.js"


export const createTask = async (req, res) => {
    try {
        const { title, description } = req.body
        const existingTask = await taskSchema.findOne({ title })
        if (existingTask) {
            return res.status(400).json({
                success: false,
                message: "task already existing "
            })
        }
        const task = await taskSchema.create({ title, description, userId: req.userId })
        if (task) {
            return res.status(201).json({
                success: true,
                message: "task creating successfuly",
                task
            })
        } 
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const getAll = async (req, res) => {
    try {
        const tasks = await taskSchema.find({ userId: req.userId })
        if (tasks) {
            return res.status(200).json({
                success: true,
                message: " task fetch successfuly",
                tasks
            })
        } else {
            return res.status(400).json({
                success: false,
                message: "tasks are not found"
            })
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const delTask = async (req, res) => {
    try {
        const { id } = req.params
        if (!id || id === "") {
            return res.status(400).json({
                success: false,
                message: "id's not found"
            })
        }
        const deleteTask = await taskSchema.findByIdAndDelete({ _id: id, userId: req.userId })
        if (deleteTask) {
            return res.status(200).json({
                success: false,
                message: "deleted successfuly",
                deleteTask
            })
        } else {
            return res.status(400).json({
                success: false,
                message: "task is not deleted"
            })
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const updateTask = async (req, res) => {
    try {
        const { title, description } = req.body
        const { id } = req.params
        const existing = await taskSchema.findOne({
            userId: req.userId,
            _id: id
        })
        if (!existing) {
            return res.status(400).json({
                success: false,
                message: "user not found you con't update"
            })
        } else {
            existing.title = title
            existing.description = description
            existing.save()
            return res.status(200).json({
                success: false,
                message: "user update successfuly",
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
