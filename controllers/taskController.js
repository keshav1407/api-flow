const { getTasks, saveTasks } = require("../models/taskModel");
const { v4: uuidv4 } = require("uuid");

// GET /api/tasks
const getAllTasks = (req, res) => {
    const tasks = getTasks();

    res.status(200).json({
        success: true,
        count: tasks.length,
        data: tasks
    });
};

// POST /api/tasks
const createTask = (req, res) => {
    const { title, description } = req.body;

    // Validation
    if (!title || !description) {
        return res.status(400).json({
            success: false,
            message: "Title and Description are required."
        });
    }

    const tasks = getTasks();

    const newTask = {
        id: uuidv4(),
        title,
        description,
        status: "Pending",
        createdAt: new Date().toISOString()
    };

    tasks.push(newTask);
    saveTasks(tasks);

    res.status(201).json({
        success: true,
        message: "Task created successfully.",
        data: newTask
    });
};

// GET Task by ID
const getTaskById = (req, res) => {
    const tasks = getTasks();

    const task = tasks.find(task => task.id === req.params.id);

    if (!task) {
        return res.status(404).json({
            success: false,
            message: "Task not found."
        });
    }

    res.status(200).json({
        success: true,
        data: task
    });
};

// UPDATE Task
const updateTask = (req, res) => {
    const tasks = getTasks();

    const index = tasks.findIndex(task => task.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Task not found."
        });
    }

    const { title, description, status } = req.body;

    tasks[index] = {
        ...tasks[index],
        title: title || tasks[index].title,
        description: description || tasks[index].description,
        status: status || tasks[index].status
    };

    saveTasks(tasks);

    res.status(200).json({
        success: true,
        message: "Task updated successfully.",
        data: tasks[index]
    });
};

// DELETE Task
const deleteTask = (req, res) => {
    const tasks = getTasks();

    const index = tasks.findIndex(task => task.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: "Task not found."
        });
    }

    const deletedTask = tasks.splice(index, 1);

    saveTasks(tasks);

    res.status(200).json({
        success: true,
        message: "Task deleted successfully.",
        data: deletedTask[0]
    });
};

module.exports = {
    getAllTasks,
    createTask,
    getTaskById,
    updateTask,
    deleteTask
};