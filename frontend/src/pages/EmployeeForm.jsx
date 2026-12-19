import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import employeeService from "../api/employeeService";

const emptyForm = { firstName: "", lastName: "", email: "", phone: "", department: "", jobTitle: "", salary: "", joiningDate: new Date().toISOString().slice(0, 10), status: "ACTIVE" };

export default function EmployeeForm({ mode }) {
  const isEdit = mode === "edit";
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isEdit) return;
    employeeService.getById(id).then(({ data }) => setForm({
      firstName: data.firstName ?? "", lastName: data.lastName ?? "", email: data.email ?? "", phone: data.phone ?? "",
      department: data.department ?? "", jobTitle: data.jobTitle ?? "", salary: data.salary ?? "",
      joiningDate: data.joiningDate ?? "", status: data.status ?? "ACTIVE"
    })).catch((apiError) => setError(apiError.response?.data?.message || "Could not load employee details."))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  function updateField(event) { const { name, value } = event.target; setForm((current) => ({ ...current, [name]: value })); }

  async function handleSubmit(event) {
    event.preventDefault(); setSaving(true); setError("");
    const payload = { ...form, salary: Number(form.salary) };
    try { if (isEdit) await employeeService.update(id, payload); else await employeeService.create(payload); navigate("/employees"); }
    catch (apiError) { const response = apiError.response?.data; const fieldMessages = response?.errors ? Object.values(response.errors).join(" ") : ""; setError(fieldMessages || response?.message || "Unable to save employee. Check the form and try again."); }
    finally { setSaving(false); }
  }

  if (loading) return <div className="text-secondary py-5">Loading employee…</div>;

  return (<><div className="page-heading mb-4"><div className="eyebrow">EMPLOYEE DIRECTORY</div><h1 className="h2 fw-bold mb-1">{isEdit ? "Update employee" : "Add employee"}</h1><p className="text-secondary mb-0">{isEdit ? "Edit this employee's details." : "Enter the details to create an employee profile."}</p></div>
    <div className="card border-0 shadow-sm content-card form-card"><div className="card-body p-4 p-lg-5">{error && <div className="alert alert-danger">{error}</div>}<form onSubmit={handleSubmit}>
      <div className="form-section-title">Personal information</div><div className="row g-3 mb-4"><Field label="First name" name="firstName" value={form.firstName} onChange={updateField} required /><Field label="Last name" name="lastName" value={form.lastName} onChange={updateField} required /><Field label="Email address" name="email" type="email" value={form.email} onChange={updateField} required /><Field label="Phone number" name="phone" value={form.phone} onChange={updateField} /></div>
      <div className="form-section-title mt-4">Employment details</div><div className="row g-3"><Field label="Department" name="department" value={form.department} onChange={updateField} placeholder="e.g. Engineering" required /><Field label="Job title" name="jobTitle" value={form.jobTitle} onChange={updateField} placeholder="e.g. Java Developer" required /><Field label="Salary (INR)" name="salary" type="number" min="0" step="0.01" value={form.salary} onChange={updateField} required /><Field label="Joining date" name="joiningDate" type="date" value={form.joiningDate} onChange={updateField} required /><div className="col-12 col-md-6"><label className="form-label" htmlFor="status">Employment status <span className="text-danger">*</span></label><select className="form-select" id="status" name="status" value={form.status} onChange={updateField} required><option value="ACTIVE">Active</option><option value="INACTIVE">Inactive</option></select></div></div>
      <div className="d-flex flex-wrap justify-content-end gap-2 mt-5 pt-3 border-top"><Link to="/employees" className="btn btn-light px-4">Cancel</Link><button type="submit" className="btn btn-primary px-4" disabled={saving}>{saving ? "Saving…" : isEdit ? "Save changes" : "Create employee"}</button></div>
    </form></div></div></>);
}

function Field({ label, name, value, onChange, type = "text", required = false, placeholder, min, step }) {
  return <div className="col-12 col-md-6"><label className="form-label" htmlFor={name}>{label}{required && <span className="text-danger"> *</span>}</label><input className="form-control" id={name} name={name} type={type} value={value} onChange={onChange} required={required} placeholder={placeholder} min={min} step={step} /></div>;
}
