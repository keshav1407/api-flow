const express = require("express");
const router = express.Router();

const {
    getAllTasks,
    createTask,
    getTaskById,
    updateTask,
    deleteTask
} = require("../controllers/taskController");

// GET all tasks
router.get("/", getAllTasks);

// POST new task
router.post("/", createTask);


router.get("/:id", getTaskById);


router.put("/:id", updateTask);


router.delete("/:id", deleteTask);

module.exports = router;