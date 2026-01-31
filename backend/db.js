const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'zebronics',       // <-- Replace with your MySQL password
  database: 'taskdb'
});

db.connect((err) => {
  if (err) {
    console.log('DB Connection Error:', err);
  } else {
    console.log('MySQL Connected!');
  }
});

module.exports = db;
