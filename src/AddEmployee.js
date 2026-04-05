import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddEmployee({ employees, setEmployees }) {
  const [form, setForm] = useState({ name: '', email: '', position: '', salary: '' });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setEmployees([...employees, form]);
    navigate('/');
  };

  return (
    <div>
      <h2>Add Employee</h2>
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input className="form-control mb-2" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <input className="form-control mb-2" placeholder="Position" value={form.position} onChange={e => setForm({ ...form, position: e.target.value })} />
        <input className="form-control mb-2" placeholder="Salary" value={form.salary} onChange={e => setForm({ ...form, salary: e.target.value })} />
        <button className="btn btn-success">Add</button>
      </form>
    </div>
  );
}

export default AddEmployee;