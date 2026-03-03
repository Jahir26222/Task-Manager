const taskModel = require('../models/task.model')


async function createTask(req, res) {

    const { title } = req.body


    try {
        const task = await taskModel.create({
            title,
            user: req.user.id
        })

        res.status(201).json({
            message: "Task Created successfully",
            task
        })

    } catch (error) {
        return res.status(401).json({
            message: error
        })
    }


}

async function getTask(req, res) {

    try {
        const task = await taskModel.find({
            user: req.user.id
        }).sort({ createdAt: -1 })

        res.status(200).json({
            message: "Task fetched successfully",
            task
        })

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch task"
        })
    }
}

async function toggleTask(req, res) {

    try {

        const task = await taskModel.findOne({
            _id: req.params.id,
            user: req.user.id
        })

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        task.completed = !task.completed
        await task.save()

        res.status(200).json({
            message: "Task status updated ",
            task
        })

    } catch (error) {
        res.status(500).json({
            message: "Failed to update task",
        });

    }
}

async function deleteTask(req, res) {

    try {

        const task = await taskModel.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        })

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            })
        }

        res.status(200).json({
            message: "Task Deleted Successfully"
        })

    } catch (error) {
        res.status(500).json({ message: "Failed to delete task" });
    }

}
module.exports = {
    createTask,
    getTask,
    toggleTask,
    deleteTask
}