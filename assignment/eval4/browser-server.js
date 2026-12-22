// Same routes as server.js, answered in the browser.
// The MySQL tables (with the same sample rows) are kept in memory.
const app = createApp();

const db = {
  users: [
    { id: 1, username: 'raj', password: 'password123', role: 'staff' },
    { id: 2, username: 'neha_s', password: 'password123', role: 'staff' },
    { id: 3, username: 'sanjana', password: 'password123', role: 'passenger' },
    { id: 4, username: 'namrat', password: 'password123', role: 'passenger' },
  ],
  trains: [
    { train_id: 1, train_name: 'Shatabdi Express', source: 'Delhi', destination: 'Mumbai', status: 'on-time' },
    { train_id: 2, train_name: 'Rajdhani Express', source: 'Kolkata', destination: 'Chennai', status: 'delayed' },
    { train_id: 3, train_name: 'Duronto Express', source: 'Bangalore', destination: 'Hyderabad', status: 'on-time' },
    { train_id: 4, train_name: 'Intercity Express', source: 'Pune', destination: 'Nagpur', status: 'cancelled' },
  ],
  tickets: [
    { ticket_id: 1, user_id: 3, train_id: 1, departure_time: '12th May', status: 'booked' },
    { ticket_id: 2, user_id: 4, train_id: 2, departure_time: '12th May', status: 'booked' },
    { ticket_id: 3, user_id: 3, train_id: 3, departure_time: '13th May', status: 'cancelled' },
    { ticket_id: 4, user_id: 2, train_id: 4, departure_time: '14th May', status: 'booked' },
  ],
};

app.get('/', (req, res) => res.send('Welcome to the Railway Management Portal'));

app.post('/register', (req, res) => {
  const { username, password, role } = req.body;
  if (!username || !password || !['staff', 'passenger'].includes(role)) {
    return res.status(500).send('Error registering user');
  }
  db.users.push({ id: db.users.length + 1, username, password, role });
  res.status(200).send('User registered successfully');
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  // SELECT * FROM users WHERE username = ? AND password = ?
  const results = db.users.filter((u) => u.username === username && u.password === password);
  if (results.length === 0) return res.status(401).send('Invalid credentials');
  const { password: _, ...user } = results[0];
  res.status(200).json(user);
});

app.post('/updateTrainStatus', (req, res) => {
  const { train_id, status } = req.body;
  const train = db.trains.find((t) => t.train_id === Number(train_id));
  if (!train) return res.status(500).send('Error updating train status');
  train.status = status;
  res.status(200).send('Train status updated successfully');
});

app.get('/viewTrains', (req, res) => res.status(200).json(db.trains));

app.post('/bookTicket', (req, res) => {
  const { user_id, train_id, departure_time } = req.body;
  if (!departure_time) return res.status(500).send('Error booking ticket');
  db.tickets.push({
    ticket_id: db.tickets.length + 1, user_id: Number(user_id), train_id: Number(train_id),
    departure_time, status: 'booked',
  });
  res.status(200).send('Ticket booked successfully');
});

app.get('/viewBookedTickets', (req, res) => {
  const { user_id } = req.query;
  if (!user_id) return res.status(400).send('User ID is required');
  // tickets JOIN trains WHERE user_id = ?
  const results = db.tickets
    .filter((t) => t.user_id === Number(user_id))
    .map((t) => ({ ...db.trains.find((tr) => tr.train_id === t.train_id), ...t }));
  res.status(200).json(results);
});
