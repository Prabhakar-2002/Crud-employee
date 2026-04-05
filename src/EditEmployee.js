import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function EditEmployee({ employees, setEmployees }) {
  const { id } = useParams();
  const navigate = useNavigate();

  // Ensure we have a valid employee
  const employee = employees[parseInt(id)] || { name: '', email: '', position: '', salary: '' };

  const [form, setForm] = useState(employee);

  // If employees load later (from localStorage), update form
  useEffect(() => {
    if (employees[parseInt(id)]) {
      setForm(employees[parseInt(id)]);
    }
  }, [employees, id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedEmployees = employees.map((emp, index) =>
      index === parseInt(id) ? form : emp
    );
    setEmployees(updatedEmployees);
    navigate('/');
  };

  return (
    <div>
      <h2>Edit Employee</h2>
      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-2"
          placeholder="Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="form-control mb-2"
          placeholder="Email"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
        />
        <input
          className="form-control mb-2"
          placeholder="Position"
          value={form.position}
          onChange={e => setForm({ ...form, position: e.target.value })}
        />
        <input
          className="form-control mb-2"
          placeholder="Salary"
          value={form.salary}
          onChange={e => setForm({ ...form, salary: e.target.value })}
        />
        <button className="btn btn-primary">Update</button>
      </form>
    </div>
  );
}

export default EditEmployee;