import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import employeeService from "../api/employeeService";
import { Status } from "./Dashboard";

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function loadEmployees(query = search) {
    setLoading(true); setError("");
    try { const response = await employeeService.getAll(query); setEmployees(response.data); }
    catch (apiError) { setError(apiError.response?.data?.message || "Unable to load employees. Is the backend running?"); }
    finally { setLoading(false); }
  }

  useEffect(() => { loadEmployees(""); }, []);

  async function handleDelete(employee) {
    if (!window.confirm(`Delete ${employee.firstName} ${employee.lastName}? This action cannot be undone.`)) return;
    try { await employeeService.remove(employee.id); await loadEmployees(); }
    catch (apiError) { setError(apiError.response?.data?.message || "Could not delete this employee."); }
  }

  function handleSearch(event) { event.preventDefault(); loadEmployees(search); }

  return (<><div className="page-heading d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4"><div><div className="eyebrow">PEOPLE DIRECTORY</div><h1 className="h2 fw-bold mb-1">Employees</h1><p className="text-secondary mb-0">Manage employee profiles and information.</p></div><Link to="/employees/new" className="btn btn-primary px-4">＋ Add employee</Link></div>
    <div className="card border-0 shadow-sm content-card"><div className="p-3 p-md-4 border-bottom"><form className="row g-2" onSubmit={handleSearch}><div className="col"><input className="form-control form-control-lg search-input" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by name, email, department, or job title" aria-label="Search employees" /></div><div className="col-auto"><button className="btn btn-dark btn-lg px-4" type="submit">Search</button></div><div className="col-auto"><button className="btn btn-light btn-lg" type="button" onClick={() => { setSearch(""); loadEmployees(""); }}>Reset</button></div></form></div>
      {error && <div className="alert alert-danger mx-3 mt-3 mb-0">{error}</div>}
      <div className="table-responsive"><table className="table align-middle mb-0 employee-table"><thead><tr><th className="ps-4">EMPLOYEE</th><th>DEPARTMENT</th><th>JOB TITLE</th><th>JOINED</th><th>STATUS</th><th className="text-end pe-4">ACTIONS</th></tr></thead><tbody>
        {loading ? <tr><td colSpan="6" className="text-center py-5 text-secondary">Loading employees…</td></tr> : employees.length === 0 ? <tr><td colSpan="6" className="text-center py-5"><div className="empty-state-icon">♙</div><div className="fw-semibold mt-2">No employees found</div><div className="text-secondary small mb-3">Try another search or add a new employee.</div><Link to="/employees/new" className="btn btn-sm btn-primary">Add employee</Link></td></tr> : employees.map((employee) => <tr key={employee.id}><td className="ps-4"><Link className="employee-name" to={`/employees/${employee.id}`}>{employee.firstName} {employee.lastName}</Link><div className="small text-secondary">{employee.email}</div></td><td>{employee.department}</td><td>{employee.jobTitle}</td><td>{employee.joiningDate}</td><td><Status status={employee.status} /></td><td className="text-end pe-4 text-nowrap"><button className="btn btn-sm btn-light me-1" onClick={() => navigate(`/employees/${employee.id}`)}>View</button><button className="btn btn-sm btn-light me-1" onClick={() => navigate(`/employees/${employee.id}/edit`)}>Edit</button><button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(employee)}>Delete</button></td></tr>)}
      </tbody></table></div><div className="px-4 py-3 border-top small text-secondary">{loading ? " " : `${employees.length} employee record(s)`}</div></div>
  </>);
}
