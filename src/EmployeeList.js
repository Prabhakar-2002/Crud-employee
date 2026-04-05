import React from 'react';
import { Link } from 'react-router-dom';

function EmployeeList({ employees, setEmployees }) {
  const deleteEmployee = (id) => {
    setEmployees(employees.filter((emp, index) => index !== id));
  };

  return (
    <div>
      <h2>Employee List</h2>
      <table className="table table-bordered">
        <thead className="thead-light">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Position</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp, index) => (
            <tr key={index}>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.position}</td>
              <td>{emp.salary}</td>
              <td>
                <Link to={`/edit/${index}`} className="btn btn-primary btn-sm mr-2">
                  Edit
                </Link>
                <button
                  onClick={() => deleteEmployee(index)}
                  className="btn btn-danger btn-sm"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeList;