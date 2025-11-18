const express = require('express');
const app = express();
const path = require('path');

app.use(express.urlencoded({ extended: true }));

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static files (optional if using custom CSS or Tailwind)
app.use(express.static(path.join(__dirname, 'public')));

// Dummy array to store students
const students = [];

// GET /register - Show registration form
app.get('/registr', (req, res) => {
  res.render('registr');
});

// POST /register - Handle form submission
app.post('/registr', (req, res) => {
  const { name, age, className } = req.body;
  if (name && age && className) {
    students.push({ name, age, className });
  }
  res.redirect('/students');
});

// GET /students - Show all students
app.get('/students', (req, res) => {
  res.render('students', { students });
});

// BONUS: GET /students/:id - Show student details by index
app.get('/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const student = students[id];

  if (student) {
    res.render('student-details', { student, id });
  } else {
    res.status(404).send("Student not found");
  }
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
