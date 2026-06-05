const mysql = require('mysql2');

// Database Connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'internship_db'
});

db.connect((err) => {
  if (err) {
    console.log('Database Error:', err);
    return;
  }
  console.log('Database Connected!');
});

module.exports = db;