const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./db');


const app = express();
app.use(cors());
app.use(bodyParser.json());




// Get all tasks
app.get('/tasks', (req, res) => {
  db.query('SELECT * FROM tasks', (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// Get single task
app.get('/tasks/:id', (req, res) => {
  const id = req.params.id;
  db.query('SELECT * FROM tasks WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results[0]);
  });
});

// Create task
app.post('/tasks', (req, res) => {
  const { title, description, status } = req.body;
  db.query(
    'INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)',
    [title, description, status || 'Pending'],
    (err, results) => {
      if (err) return res.status(500).send(err);
      res.json({ message: 'Task created', id: results.insertId });
    }
  );
});

// Update task
app.put('/tasks/:id', (req, res) => {
  const id = req.params.id;
  const { title, description, status } = req.body;
  db.query(
    'UPDATE tasks SET title = ?, description = ?, status = ? WHERE id = ?',
    [title, description, status, id],
    (err) => {
      if (err) return res.status(500).send(err);
      res.json({ message: 'Task updated' });
    }
  );
});

// Delete task
app.delete('/tasks/:id', (req, res) => {
  const id = req.params.id;
  db.query('DELETE FROM tasks WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).send(err);
    res.json({ message: 'Task deleted' });
  });
});


// Register user
app.post('/register', (req, res) => {
  const { username, password } = req.body;
  db.query(
    'INSERT INTO users (username, password) VALUES (?, ?)',
    [username, password],
    (err) => {
      if (err) return res.status(500).send(err);
      res.json({ message: 'User registered successfully' });
    }
  );
});

// Login user
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  db.query(
    'SELECT * FROM users WHERE username = ? AND password = ?',
    [username, password],
    (err, results) => {
      if (err) return res.status(500).send(err);
      if (results.length > 0) {
        res.json({ message: 'Login successful', userId: results[0].id });
      } else {
        res.status(401).json({ message: 'Invalid credentials' });
      }
    }
  );
});


app.listen(3000, () => console.log('Server running at http://localhost:3000'));
