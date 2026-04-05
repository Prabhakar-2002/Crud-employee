import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import EmployeeList from './EmployeeList';
import AddEmployee from './AddEmployee';
import EditEmployee from './EditEmployee';

function App() {
  // ✅ Initialize directly from localStorage
  const [employees, setEmployees] = useState(() => {
    try {
      const stored = localStorage.getItem("employees");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // ✅ Save employees to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  return (
    <Router>
      <div className="container mt-4">
        <nav className="navbar navbar-expand-lg navbar-light bg-light mb-4">
          <Link className="navbar-brand" to="/">Employee CRUD</Link>
          <div className="navbar-nav">
            <Link className="nav-link" to="/">Home</Link>
            <Link className="nav-link" to="/add">Add Employee</Link>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<EmployeeList employees={employees} setEmployees={setEmployees} />} />
          <Route path="/add" element={<AddEmployee employees={employees} setEmployees={setEmployees} />} />
          <Route path="/edit/:id" element={<EditEmployee employees={employees} setEmployees={setEmployees} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;