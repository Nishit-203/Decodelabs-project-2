const express = require('express');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(function (req, res, next) {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

app.use('/students', studentRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Student Management API is running.' });
});

app.listen(PORT, () => {
  console.log('Server running on http://localhost:' + PORT);
});
