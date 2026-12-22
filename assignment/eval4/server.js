import express from 'express';
import { createConnection } from 'mysql2';
import pkg from 'body-parser';
const { urlencoded, json } = pkg;
import cors from 'cors';

const app = express();
const port = 3000;

// Body Parser Middleware
app.use(urlencoded({ extended: false }));
app.use(json());
app.use(cors()); // allow cross-origin requests from the frontend

// MySQL Connection
const db = createConnection({
  host: '127.0.0.1',
  user: 'root',
  password: '',
});

// Connect, create the database, then the tables
db.connect(err => {
  if (err) throw err;
  console.log('Connected to MySQL server!');

  db.query('CREATE DATABASE IF NOT EXISTS railway_management', (err) => {
    if (err) throw err;
    db.changeUser({ database: 'railway_management' }, (err) => {
      if (err) throw err;
      console.log('Connected to the railway_management database');
      createTables();
    });
  });
});

function createTables() {
  const createUsersTable = `
    CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255) NOT NULL,
        password VARCHAR(255) NOT NULL,
        role ENUM('staff', 'passenger') NOT NULL
    );`;

  const createTrainsTable = `
    CREATE TABLE IF NOT EXISTS trains (
        train_id INT AUTO_INCREMENT PRIMARY KEY,
        train_name VARCHAR(255) NOT NULL,
        source VARCHAR(255) NOT NULL,
        destination VARCHAR(255) NOT NULL,
        status ENUM('on-time', 'delayed', 'cancelled') DEFAULT 'on-time'
    );`;

  const createTicketsTable = `
    CREATE TABLE IF NOT EXISTS tickets (
        ticket_id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT,
        train_id INT,
        departure_time VARCHAR(255),
        status ENUM('booked', 'cancelled') DEFAULT 'booked',
        FOREIGN KEY (user_id) REFERENCES users(id),
        FOREIGN KEY (train_id) REFERENCES trains(train_id)
    );`;

  db.query(createUsersTable, (err) => {
    if (err) throw err;
    db.query(`INSERT INTO users (username, password, role) VALUES
        ('raj', 'password123', 'staff'),
        ('neha_s', 'password123', 'staff'),
        ('sanjana', 'password123', 'passenger'),
        ('namrat', 'password123', 'passenger');`, (err) => { if (err) throw err; });
  });

  db.query(createTrainsTable, (err) => {
    if (err) throw err;
    db.query(`INSERT INTO trains (train_name, source, destination, status) VALUES
        ('Shatabdi Express', 'Delhi', 'Mumbai', 'on-time'),
        ('Rajdhani Express', 'Kolkata', 'Chennai', 'delayed'),
        ('Duronto Express', 'Bangalore', 'Hyderabad', 'on-time'),
        ('Intercity Express', 'Pune', 'Nagpur', 'cancelled');`, (err) => { if (err) throw err; });
  });

  db.query(createTicketsTable, (err) => {
    if (err) throw err;
    db.query(`INSERT INTO tickets (user_id, train_id, departure_time, status) VALUES
        (3, 1, '12th May', 'booked'),
        (4, 2, '12th May', 'booked'),
        (3, 3, '13th May', 'cancelled'),
        (2, 4, '14th May', 'booked');`, (err) => { if (err) throw err; });
  });
}

// Home Page
app.get('/', (req, res) => {
  res.send('Welcome to the Railway Management Portal');
});

// Register User (staff or passenger)
app.post('/register', (req, res) => {
  const { username, password, role } = req.body;
  const query = 'INSERT INTO users (username, password, role) VALUES (?, ?, ?)';
  db.query(query, [username, password, role], (err) => {
    if (err) return res.status(500).send('Error registering user');
    res.status(200).send('User registered successfully');
  });
});

// Login User (staff or passenger)
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const query = 'SELECT * FROM users WHERE username = ? AND password = ?';
  db.query(query, [username, password], (err, results) => {
    if (err) return res.status(500).send('Error logging in');
    if (results.length === 0) return res.status(401).send('Invalid credentials');
    res.status(200).json(results[0]);
  });
});

// Staff: update train status
app.post('/updateTrainStatus', (req, res) => {
  const { train_id, status } = req.body;
  const query = 'UPDATE trains SET status = ? WHERE train_id = ?';
  db.query(query, [status, train_id], (err) => {
    if (err) return res.status(500).send('Error updating train status');
    res.status(200).send('Train status updated successfully');
  });
});

// Passenger: view trains
app.get('/viewTrains', (req, res) => {
  db.query('SELECT * FROM trains', (err, results) => {
    if (err) return res.status(500).send('Error fetching trains');
    res.status(200).json(results);
  });
});

// Passenger: book a ticket
app.post('/bookTicket', (req, res) => {
  const { user_id, train_id, departure_time } = req.body;
  const query = 'INSERT INTO tickets (user_id, train_id, departure_time) VALUES (?, ?, ?)';
  db.query(query, [user_id, train_id, departure_time], (err) => {
    if (err) return res.status(500).send('Error booking ticket');
    res.status(200).send('Ticket booked successfully');
  });
});

// Passenger: view my booked tickets
app.get('/viewBookedTickets', (req, res) => {
  const { user_id } = req.query;
  if (!user_id) return res.status(400).send('User ID is required');

  const query = `
    SELECT t.ticket_id, t.train_id, tr.train_name, tr.source, tr.destination, t.departure_time, t.status
    FROM tickets t
    JOIN trains tr ON t.train_id = tr.train_id
    JOIN users u ON t.user_id = u.id
    WHERE t.user_id = ?`;

  db.query(query, [user_id], (err, results) => {
    if (err) return res.status(500).send('Error fetching booked tickets');
    res.status(200).json(results);
  });
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
