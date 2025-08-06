// frontend/src/components/EmployeeForm.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const EmployeeForm = ({ selected, onSuccess }) => {
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({
    name: '', dob: '', phone: '', email: '', department_id: ''
  });

  useEffect(() => {
    axios.get('http://localhost:5000/api/departments').then(res => {
      setDepartments(res.data);
    });
  }, []);

  useEffect(() => {
    if (selected) setForm(selected);
  }, [selected]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (selected) {
      await axios.put(`http://localhost:5000/api/employees/${selected.id}`, form);
    } else {
      await axios.post('http://localhost:5000/api/employees', form);
    }
    setForm({ name: '', dob: '', phone: '', email: '', department_id: '' });
    onSuccess();
  };

  return (
    <div className="container mt-4">
      <h3>{selected ? "Edit" : "Add"} Employee</h3>
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" placeholder="Name" name="name" value={form.name} onChange={handleChange} required />
        <input className="form-control mb-2" type="date" name="dob" value={form.dob} onChange={handleChange} required />
        <input className="form-control mb-2" placeholder="Phone" name="phone" value={form.phone} onChange={handleChange} required />
        <input className="form-control mb-2" placeholder="Email" name="email" value={form.email} onChange={handleChange} required />
        <select className="form-control mb-2" name="department_id" value={form.department_id} onChange={handleChange} required>
          <option value="">Select Department</option>
          {departments.map(dep => (
            <option key={dep.id} value={dep.id}>{dep.name}</option>
          ))}
        </select>
        <button className="btn btn-success">{selected ? "Update" : "Add"} Employee</button>
      </form>
    </div>
  );
};

export default EmployeeForm;
