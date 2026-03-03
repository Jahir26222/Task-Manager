const mongoose = require('mongoose')

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Ttile is required for task"],
        trim: true
    },
    completed: {
        type:Boolean,
        default: false
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: true
    }
}, { timestamps: true })

const taskModel = mongoose.model("task", taskSchema)
module.exports = taskModel