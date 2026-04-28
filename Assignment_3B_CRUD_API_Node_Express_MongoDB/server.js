const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const port = 4000;
let mongoReady = false;
let memoryTasks = [];

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/task_manager")
    .then(() => {
        mongoReady = true;
        console.log("MongoDB connected");
    })
    .catch(() => console.log("MongoDB not connected. Start MongoDB first."));

const taskSchema = new mongoose.Schema({
    title: String,
    description: String,
    status: String,
    dueDate: String
});

const Task = mongoose.model("Task", taskSchema);

app.post("/api/tasks", async (req, res) => {
    if (!mongoReady) {
        const task = { id: Date.now().toString(), ...req.body };
        memoryTasks.push(task);
        res.json(task);
        return;
    }

    const task = new Task(req.body);
    const savedTask = await task.save();
    res.json(savedTask);
});

app.get("/api/tasks", async (req, res) => {
    if (!mongoReady) {
        res.json(memoryTasks);
        return;
    }

    const tasks = await Task.find();
    res.json(tasks);
});

app.put("/api/tasks/:id", async (req, res) => {
    if (!mongoReady) {
        memoryTasks = memoryTasks.map((task) => {
            if (task.id === req.params.id) {
                return { ...task, ...req.body };
            }
            return task;
        });
        res.json(memoryTasks.find((task) => task.id === req.params.id));
        return;
    }

    const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedTask);
});

app.delete("/api/tasks/:id", async (req, res) => {
    if (!mongoReady) {
        memoryTasks = memoryTasks.filter((task) => task.id !== req.params.id);
        res.json({ message: "Task deleted" });
        return;
    }

    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task deleted" });
});

app.get("/", (req, res) => {
    res.send("Task Manager CRUD API by Atharv Sonmale");
});

app.listen(port, () => {
    console.log("API running on http://localhost:" + port);
});
