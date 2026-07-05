const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/tasks.json");

// Read all tasks
const getTasks = () => {
    const data = fs.readFileSync(filePath, "utf8");
    return JSON.parse(data);
};

// Save tasks
const saveTasks = (tasks) => {
    fs.writeFileSync(filePath, JSON.stringify(tasks, null, 2));
};

module.exports = {
    getTasks,
    saveTasks
};