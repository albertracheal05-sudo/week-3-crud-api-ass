const express = require("express");
const app = express();
app.use(express.json());

let todos = [
  { id: 1, task: "Learn Express", completed: false },
  { id: 2, task: "Build CRUD API", completed: true },
];
let nextId = 3;

// HOME route (new)
app.get("/", (req, res) => {
  res.send("Todo API is running. Go to /todos to see the todos.");
});

// HOME route
app.get("/", (req, res) => {
  res.send("Todo API is running. Go to /todos to see the todos.");
});



// READ all
app.get("/todos", (req, res) => res.json(todos));

// BONUS: active todos (must be ABOVE /todos/:id)
app.get("/todos/active", (req, res) => {
  res.json(todos.filter((t) => !t.completed));
});

// READ one
app.get("/todos/:id", (req, res) => {
  const todo = todos.find((t) => t.id === parseInt(req.params.id));
  if (!todo) return res.status(404).json({ error: "Todo not found" });
  res.json(todo);
});

// CREATE with validation
app.post("/todos", (req, res) => {
  const { task } = req.body;
  if (!task || typeof task !== "string" || !task.trim()) {
    return res.status(400).json({ error: "The 'task' field is required" });
  }
  const todo = { id: nextId++, task: task.trim(), completed: false };
  todos.push(todo);
  res.status(201).json(todo);
});

// UPDATE
app.put("/todos/:id", (req, res) => {
  const todo = todos.find((t) => t.id === parseInt(req.params.id));
  if (!todo) return res.status(404).json({ error: "Todo not found" });
  if (req.body.task !== undefined) todo.task = req.body.task;
  if (req.body.completed !== undefined) todo.completed = req.body.completed;
  res.json(todo);
});

// DELETE
app.delete("/todos/:id", (req, res) => {
  const index = todos.findIndex((t) => t.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Todo not found" });
  const [removed] = todos.splice(index, 1);
  res.json(removed);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));