"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTask = exports.createTask = exports.getTasks = void 0;
const uuid_1 = require("uuid");
const store_1 = require("../store/store");
const validation_1 = require("../validations/validation");
const getTasks = (req, res) => {
    return res.json({
        success: true,
        data: store_1.tasks,
    });
};
exports.getTasks = getTasks;
const createTask = (req, res) => {
    const data = validation_1.taskSchema.safeParse(req.body);
    if (!data.success) {
        return res.status(400).json({
            success: false,
            errors: data.error.message,
        });
    }
    const task = {
        id: (0, uuid_1.v4)(),
        ...data.data,
    };
    store_1.tasks.push(task);
    return res.status(201).json({
        success: true,
        data: task,
    });
};
exports.createTask = createTask;
const deleteTask = (req, res) => {
    const { id } = req.params;
    const index = store_1.tasks.findIndex((task) => task.id === id);
    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Task not found",
        });
    }
    store_1.tasks.splice(index, 1);
    return res.json({
        success: true,
        message: "Task Deleted successfully",
    });
};
exports.deleteTask = deleteTask;
