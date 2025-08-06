// backend/routes.js
const express = require('express');
const router = express.Router();
const db = require('./db');

// Get all departments
router.get('/departments', (req, res) => {
  db.query('SELECT * FROM departments', (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

// Get all employees with department name
router.get('/employees', (req, res) => {
  const query = `
    SELECT employee.*, departments.name AS department
    FROM employee
    JOIN departments ON employee.department_id = departments.id
  `;
  db.query(query, (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

// Create employee
router.post('/employees', (req, res) => {
  const { name, dob, phone, email, department_id } = req.body;
  const query = `INSERT INTO employee (name, dob, phone, email, department_id) VALUES (?, ?, ?, ?, ?)`;
  db.query(query, [name, dob, phone, email, department_id], (err) => {
    if (err) return res.status(500).send(err);
    res.sendStatus(200);
  });
});

// Update employee
router.put('/employees/:id', (req, res) => {
  const { name, dob, phone, email, department_id } = req.body;
  const query = `UPDATE employee SET name=?, dob=?, phone=?, email=?, department_id=? WHERE id=?`;
  db.query(query, [name, dob, phone, email, department_id, req.params.id], (err) => {
    if (err) return res.status(500).send(err);
    res.sendStatus(200);
  });
});

// Delete employee
router.delete('/employees/:id', (req, res) => {
  db.query('DELETE FROM employee WHERE id=?', [req.params.id], (err) => {
    if (err) return res.status(500).send(err);
    res.sendStatus(200);
  });
});

module.exports = router;
