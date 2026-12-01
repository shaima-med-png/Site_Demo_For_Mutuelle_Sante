const express = require('express');
const path = require('path');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
app.use(express.static(path.join(__dirname, "public")))
app.use(cors())
app.use(express.json())

const port = 5000;

// Using a pool instead of a single connection to handle reconnects automatically
const db = mysql.createPool({
  host: 'localhost',
  port: 3306,
  user: 'root',
  password: '',
  database: 'client',
  connectionLimit: 10
});

// Test the pool connection on startup
db.getConnection((err, connection) => {
  if (err) {
    console.error('ERROR: Could not connect to MySQL database:', err.message);
    console.error('Make sure MySQL is running and the "client" database exists.');
  } else {
    console.log('Connected to MySQL database successfully.');
    connection.release();
  }
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  const sql = 'SELECT id, username FROM login WHERE username = ? AND password = ? LIMIT 1';
  const values = [username, password];

  db.query(sql, values, (err, data) => {
    if (err) {
      console.error('Login DB error:', err.message);
      return res.status(500).json({ message: 'Database error: ' + err.message });
    }
    if (data.length === 0) {
      return res.status(401).json({ message: 'Invalid username or password' });
    }
    return res.json({ message: 'Login successful', user: data[0] });
  });
});

app.post('/add_user', (req, res) => {
  // Insert into client_details
  const sql1 = "INSERT INTO client_details (nom,prenom,age,sexe) VALUES (?,?,?,?)";
  const values1 = [
    req.body.nom,
    req.body.prenom,
    req.body.age,
    req.body.sexe
  ];

  db.query(sql1, values1, (err, data) => {
    if (err) {
      console.error('add_user client_details error:', err.message);
      return res.status(500).json({ message: 'Error while adding user details' });
    }

    // Insert into login
    const sql2 = "INSERT INTO login (username, password) VALUES (?,?)";
    const values2 = [req.body.username, req.body.password];

    db.query(sql2, values2, (err, data) => {
      if (err) {
        console.error('add_user login error:', err.message);
        return res.status(500).json({ message: 'Error while adding login credentials' });
      }
      return res.json({ message: 'Client and login account have been created successfully' });
    });
  });
});

app.get('/clients', (req, res) => {
  const sql = "SELECT * FROM client_details";
  db.query(sql, (err, data) => {
    if (err) {
      console.error('clients error:', err.message);
      return res.status(500).json({ message: 'Server Error' });
    }
    return res.json(data);
  });
});

app.post('/register', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  // Check if username already exists
  const checkSql = "SELECT id FROM login WHERE username = ? LIMIT 1";
  db.query(checkSql, [username], (err, existing) => {
    if (err) {
      console.error('register check error:', err.message);
      return res.status(500).json({ message: 'Database error: ' + err.message });
    }
    if (existing.length > 0) {
      return res.status(409).json({ message: 'Username already exists. Please choose another.' });
    }

    const sql = "INSERT INTO login (username, password) VALUES (?,?)";
    db.query(sql, [username, password], (err, data) => {
      if (err) {
        console.error('register insert error:', err.message);
        return res.status(500).json({ message: 'Database error: ' + err.message });
      }
      return res.json({ message: 'Account created successfully' });
    });
  });
});

app.listen(port, () =>{
    console.log('listening ')
})



