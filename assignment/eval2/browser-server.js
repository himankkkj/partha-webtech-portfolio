// Same routes as server.js, answered in the browser.
// The MySQL tables are kept in memory (they reset when the page reloads).
const app = createApp();

const db = {
  staff: [
    { staff_id: 1, staff_name: 'Ravi Kumar', staff_role: 'Manager' },
    { staff_id: 2, staff_name: 'Anita Desai', staff_role: 'Mechanic' },
  ],
  vehicle: [
    { vehicle_id: 101, vehicle_type: 'SUV', staff_id: 1, price: 2500, availability: true },
    { vehicle_id: 102, vehicle_type: 'Sedan', staff_id: 2, price: 1800, availability: false },
    { vehicle_id: 103, vehicle_type: 'Hatchback', staff_id: 1, price: 1200, availability: true },
  ],
};

app.post('/addCar', (req, res) => {
  const { vehicle_id, vehicle_type, staff_id, price, available } = req.body;
  // SELECT * FROM staff WHERE staff_id = ?
  const results = db.staff.filter((s) => s.staff_id === Number(staff_id));
  if (results.length === 0) {
    return res.json({ message: 'No Staff having that Id is found, add one!' });
  }
  // INSERT INTO vehicle ... (vehicle_id is the PRIMARY KEY)
  if (db.vehicle.some((v) => v.vehicle_id === Number(vehicle_id))) {
    return res.status(400).json({ error: `Duplicate entry '${vehicle_id}' for key 'PRIMARY'` });
  }
  db.vehicle.push({
    vehicle_id: Number(vehicle_id), vehicle_type, staff_id: Number(staff_id),
    price: Number(price), availability: available === true || available === 'true',
  });
  res.json({ message: 'Car Registration successful!' });
});

app.post('/addStaff', (req, res) => {
  const { staff_id_2, staff_name, staff_role } = req.body;
  if (db.staff.some((s) => s.staff_id === Number(staff_id_2))) {
    return res.status(400).json({ error: `Duplicate entry '${staff_id_2}' for key 'PRIMARY'` });
  }
  db.staff.push({ staff_id: Number(staff_id_2), staff_name, staff_role });
  res.json({ message: 'Staff Registration successful!' });
});

app.post('/deleteVehicle', (req, res) => {
  const { vehicle_id_2 } = req.body;
  const before = db.vehicle.length;
  db.vehicle = db.vehicle.filter((v) => v.vehicle_id !== Number(vehicle_id_2));
  if (db.vehicle.length === before) return res.json({ message: 'No vehicle with that Id.' });
  res.json({ message: 'Vehicle Delete successful!' });
});

app.post('/updatePrice', (req, res) => {
  const { myprice, vehicle_id_3 } = req.body;
  const car = db.vehicle.find((v) => v.vehicle_id === Number(vehicle_id_3));
  if (!car) return res.json({ message: 'No vehicle with that Id.' });
  car.price = Number(myprice);
  res.json({ message: 'Vehicle Update successful!' });
});

app.post('/getCars', (req, res) => {
  // SELECT * FROM vehicle JOIN staff ON vehicle.staff_id = staff.staff_id
  const results = db.vehicle.map((v) => ({ ...v, ...db.staff.find((s) => s.staff_id === v.staff_id) }));
  res.json(results);
});
