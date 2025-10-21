const express = require("express");
const app = express();

const cors = require("cors");
app.use(cors({
  origin: [
    "http://localhost:5173", // Vite dev
    "http://localhost:3000", // Create React App
    "https://your-frontend-domain.netlify.app" // Your deployed frontend
  ]
}));
const fs = require("fs");
const path = require("path");

app.use(express.json());

const taskFile = path.join(__dirname, "data", "task.json"); // return full path of the task.json

// Helper Function
function readFile() {
  try {
    const fileData = fs.readFileSync(taskFile, "utf-8");
    if (fileData) {
      return JSON.parse(fileData);
    } else {
      return [];
    }
  } catch (error) {
    console.log("Error from ReadFile: ", error.message);
    return res.status(500).json({
      message: "Something Went Wrong",
    });
  }
}

function writeFile(task) {
  try {
    fs.writeFileSync(taskFile, JSON.stringify(task, null, 2));
  } catch (error) {
    console.log("Error from WriteFile: ", error.message);
    return res.status(500).json({
      message: "Something Went Wrong",
    });
  }
}

// get all tasks
app.get("/api/task", (req, res) => {
  let allTask = readFile();

  return res.status(200).json({
    task: allTask,
  });
});

// create a task
app.post("/api/task", (req, res) => {
  try {
    const { title } = req.body;
    console.log(title)
    const prevTasks = readFile(); // Name suggest it prevTask from ReadFile function

    // Creating the new task object
    const newTask = {
      id: Date.now(),
      title: title,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    // Pushing the new task to prevTask
    prevTasks.push(newTask);

    // Passing it writeFile to write the newTask in PrevTask
    writeFile(prevTasks);

    return res.status(201).json({
      message: "Task Created Successfully",
      allTask: prevTasks,
    });
  } catch (error) {
    console.log("Error from post route /api/task", error.message);
    return res.status(500).json({
      message: "Something Went Wrong",
    });
  }
});

// updated Tasks
app.patch("/api/task/:id", (req, res) => {
  try {
    let taskId = parseInt(req.params.id);

    const task = readFile();

    let taskIndex = task.findIndex((task) => task.id === taskId);

    if (taskIndex === -1) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    task[taskIndex].completed = !task[taskIndex].completed;

    writeFile(task);

    return res.status(200).json({
      message: "Task Status Updated Successfully",
      task: task,
    });
  } catch (error) {
    console.log("Error from patch API: ", error.message);
    return res.status(500).json({
      message: "Something Went Wrong",
    });
  }
});

// delete Tasks
app.delete("/api/task/:id", (req, res) => {
  try {
    let taskId = parseInt(req.params.id);
    let task = readFile();

    const taskIndex = task.findIndex((task) => task.id === taskId);

    if (taskIndex === -1) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    // Here we are deleting Item from array using filter method
    const filteredData = task.filter((task) => {
      return task.id !== taskId;
    });

    // updating the task list after deleting the item
    writeFile(filteredData);

    return res.status(200).json({
      message: "Task Deleted Successfully",
      task: filteredData,
    });
  } catch (error) {
    console.log("Error from Delete API: ", error.message);
    return res.status(500).json({
      message: "Something Went Wrong",
    });
  }
});

module.exports = app;
