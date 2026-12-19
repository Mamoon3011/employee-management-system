import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import employeeService from "../api/employeeService";
import { Status } from "./Dashboard";

export default function EmployeeDetails() {
  const { id } = useParams(); const navigate = useNavigate();
  const [employee, setEmployee] = useState(null); const [error, setError] = useState(""); const [loading, setLoading] = useState(true);
  useEffect(() => { employeeService.getById(id).then(({ data }) => setEmployee(data)).catch((apiError) => setError(apiError.response?.data?.message || "Could not load this employee.")).finally(() => setLoading(false)); }, [id]);
  async function handleDelete() {
    if (!window.confirm(`Delete ${employee.firstName} ${employee.lastName}? This action cannot be undone.`)) return;
    try { await employeeService.remove(id); navigate("/employees"); } catch (apiError) { setError(apiError.response?.data?.message || "Could not delete this employee."); }
  }
  if (loading) return <div className="text-secondary py-5">Loading employee…</div>;
  if (error) return <div className="alert alert-danger">{error}<div><Link to="/employees">Back to employees</Link></div></div>;
  if (!employee) return null;
  const initials = `${employee.firstName?.[0] ?? ""}${employee.lastName?.[0] ?? ""}`.toUpperCase();
  return (<><div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4"><div><div className="eyebrow">EMPLOYEE PROFILE</div><h1 className="h2 fw-bold mb-1">Employee details</h1><p className="text-secondary mb-0">Review this employee's information.</p></div><div className="d-flex gap-2"><Link to="/employees" className="btn btn-light">Back</Link><Link to={`/employees/${id}/edit`} className="btn btn-primary">Edit employee</Link><button className="btn btn-outline-danger" onClick={handleDelete}>Delete</button></div></div>
    <div className="card border-0 shadow-sm content-card"><div className="profile-hero p-4 p-lg-5"><div className="d-flex flex-wrap align-items-center gap-3"><div className="profile-avatar">{initials}</div><div><h2 className="h3 fw-bold mb-1">{employee.firstName} {employee.lastName}</h2><div className="text-secondary">{employee.jobTitle} · {employee.department}</div></div><div className="ms-lg-auto"><Status status={employee.status} /></div></div></div>
      <div className="card-body p-4 p-lg-5"><h3 className="h6 fw-bold mb-3">Personal information</h3><div className="row g-4 mb-4"><Info label="Email address" value={employee.email} /><Info label="Phone number" value={employee.phone || "Not provided"} /><Info label="Employee ID" value={`EMP-${String(employee.id).padStart(4, "0")}`} /></div><hr className="my-4" /><h3 className="h6 fw-bold mb-3">Employment information</h3><div className="row g-4"><Info label="Department" value={employee.department} /><Info label="Job title" value={employee.jobTitle} /><Info label="Joining date" value={employee.joiningDate} /><Info label="Salary" value={`₹ ${Number(employee.salary).toLocaleString("en-IN")}`} /></div></div></div></>);
}
function Info({ label, value }) { return <div className="col-12 col-md-6 col-xl-4"><div className="info-label">{label}</div><div className="fw-semibold mt-1">{value}</div></div>; }
