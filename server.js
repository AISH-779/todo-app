const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(express.json());
app.use(cors());

// ✅ Serve static frontend files
app.use(express.static(path.join(__dirname, "public")));

// ✅ Connect to MongoDB Atlas
mongoose.connect("mongodb+srv://todoUser:todoP1@cluster0.6lfmxcv.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
  .then(() => console.log("✅ MongoDB Atlas Connected"))
  .catch(err => console.error("❌ MongoDB Connection Error:", err));

// ✅ Define schema + model
const taskSchema = new mongoose.Schema({
  name: String,
  dueDate: String,
  priority: { type: String, default: "Medium" },
  done: { type: Boolean, default: false }
});

const Task = mongoose.model("Task", taskSchema);

// ✅ API Routes
app.get("/api/tasks", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

app.post("/api/tasks", async (req, res) => {
  const { name, dueDate, priority } = req.body;
  const task = new Task({ name, dueDate, priority });
  await task.save();
  res.json(task);
});

app.put("/api/tasks/:id", async (req, res) => {
  const { name, done, dueDate, priority } = req.body;
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    { name, done, dueDate, priority },
    { new: true }
  );
  res.json(task);
});

app.delete("/api/tasks/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Task deleted" });
});

// ✅ Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
