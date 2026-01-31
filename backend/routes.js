const express = require("express");
const db = require("./db").default;
const router = express.Router();

// Add Task
router.post("/tasks", (req, res) => {
  const { title, description, status } = req.body;
  db.query(
    "INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)",
    [title, description, status],
    () => res.send("Task added")
  );
});

// Get Tasksmysql -u root -p

router.get("/tasks", (req, res) => {
  db.query("SELECT * FROM tasks", (err, result) => {
    res.json(result);
  });
});

// Delete Task
router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM tasks WHERE id=?",
    [req.params.id],
    () => res.send("Task deleted")
  );
});

module.exports = router;
