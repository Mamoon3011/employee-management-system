
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import employeeService from "../api/employeeService";

export default function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [stats, setStats] = useState({
    totalEmployees: 0,
    activeEmployees: 0,
    inactiveEmployees: 0,
    departments: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      try {
        const [employeeResponse, statsResponse] = await Promise.all([
          employeeService.getAll(),
          employeeService.getStats()
        ]);

        setEmployees(employeeResponse.data);
        setStats(statsResponse.data);
      } catch (err) {
        setError(
            err.response?.data?.message ||
            "Could not load dashboard data. Check that the backend and MySQL are running."
        );
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  const inactiveEmployees = stats.inactiveEmployees ??
      employees.filter((employee) => employee.status !== "ACTIVE").length;

  return (
      <div className="dashboard-page">

        {/* Welcome Banner */}
        <div className="welcome-banner">
          <div className="welcome-content">
                    <span className="welcome-tag">
                        PEOPLE MANAGEMENT WORKSPACE
                    </span>

            <h1>Good to see you!</h1>

            <p>
              Here's what's happening with your workforce today.
              Manage your people and keep everything organized.
            </p>

            <Link to="/employees/new" className="welcome-button">
              <span>+</span> Add New Employee
            </Link>
          </div>

          <div className="welcome-decoration" aria-hidden="true">
            <div className="welcome-circle circle-one" />
            <div className="welcome-circle circle-two" />
            <div className="welcome-symbol">E</div>
          </div>
        </div>

        {error && (
            <div className="alert alert-warning mt-4">
              {error}
            </div>
        )}

        {/* Statistics */}
        <div className="section-heading">
          <div>
            <h3>Workforce Overview</h3>
            <p>Your employee statistics at a glance.</p>
          </div>
          <span className="overview-label">LIVE OVERVIEW</span>
        </div>

        <div className="row g-3 metric-grid">

          <Metric
              title="Total Employees"
              value={loading ? "—" : stats.totalEmployees}
              helper="All registered employees"
              icon="users"
              color="blue"
          />

          <Metric
              title="Active Employees"
              value={loading ? "—" : stats.activeEmployees}
              helper="Currently active"
              icon="check"
              color="green"
          />

          <Metric
              title="Inactive Employees"
              value={loading ? "—" : inactiveEmployees}
              helper="Not currently active"
              icon="clock"
              color="orange"
          />

          <Metric
              title="Departments"
              value={loading ? "—" : stats.departments}
              helper="Departments represented"
              icon="building"
              color="purple"
          />

        </div>

        {/* Recent Employees */}
        <div className="section-heading recent-heading">
          <div>
            <h3>Recent Employees</h3>
            <p>The latest additions to your organization.</p>
          </div>

          <Link to="/employees" className="view-all-link">
            View all employees →
          </Link>
        </div>

        <div className="content-card">
          <div className="table-responsive">
            <table className="table dashboard-table align-middle mb-0">
              <thead>
              <tr>
                <th>EMPLOYEE</th>
                <th>DEPARTMENT</th>
                <th>JOB TITLE</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
              </thead>

              <tbody>
              {loading ? (
                  <tr>
                    <td colSpan="5" className="empty-state">
                      Loading employee information...
                    </td>
                  </tr>
              ) : employees.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="empty-state">
                      <div className="empty-icon">E</div>
                      <h5>No employees yet</h5>
                      <p>
                        Add your first employee to get started.
                      </p>
                      <Link
                          to="/employees/new"
                          className="btn btn-primary btn-sm"
                      >
                        Add Employee
                      </Link>
                    </td>
                  </tr>
              ) : (
                  employees.slice(0, 5).map((employee) => (
                      <tr key={employee.id}>
                        <td>
                          <div className="employee-cell">
                            <div className="employee-avatar">
                              {employee.firstName?.charAt(0)}
                              {employee.lastName?.charAt(0)}
                            </div>

                            <div>
                              <Link
                                  className="employee-name"
                                  to={`/employees/${employee.id}`}
                              >
                                {employee.firstName} {employee.lastName}
                              </Link>
                              <div className="employee-email">
                                {employee.email}
                              </div>
                            </div>
                          </div>
                        </td>

                        <td>
                                            <span className="department-tag">
                                                {employee.department}
                                            </span>
                        </td>

                        <td className="job-title-cell">
                          {employee.jobTitle}
                        </td>

                        <td>
                          <Status status={employee.status} />
                        </td>

                        <td>
                          <Link
                              to={`/employees/${employee.id}`}
                              className="table-action"
                          >
                            View →
                          </Link>
                        </td>
                      </tr>
                  ))
              )}
              </tbody>
            </table>
          </div>

          {!loading && employees.length > 5 && (
              <div className="table-footer">
                Showing 5 of {employees.length} employees
                <Link to="/employees">View employee directory</Link>
              </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="section-heading quick-heading">
          <div>
            <h3>Quick Actions</h3>
            <p>Common tasks in your workspace.</p>
          </div>
        </div>

        <div className="row g-3">
          <div className="col-12 col-md-6">
            <Link to="/employees/new" className="quick-action-card">
              <div className="quick-action-icon add-icon">+</div>
              <div>
                <h5>Add an Employee</h5>
                <p>Create a new employee record.</p>
              </div>
              <span className="quick-arrow">→</span>
            </Link>
          </div>

          <div className="col-12 col-md-6">
            <Link to="/employees" className="quick-action-card">
              <div className="quick-action-icon list-icon">≡</div>
              <div>
                <h5>Manage Employees</h5>
                <p>Search and manage employee records.</p>
              </div>
              <span className="quick-arrow">→</span>
            </Link>
          </div>
        </div>

      </div>
  );
}

function Metric({ title, value, helper, icon, color }) {
  const iconContent = {
    users: (
        <>
          <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="10" cy="7" r="4" />
          <path d="M20 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </>
    ),
    check: (
        <>
          <path d="M20 6 9 17l-5-5" />
          <circle cx="12" cy="12" r="10" />
        </>
    ),
    clock: (
        <>
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </>
    ),
    building: (
        <>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M9 20V9h6v11M7 8h2M15 8h2M7 12h2M15 12h2" />
        </>
    )
  };

  return (
      <div className="col-12 col-sm-6 col-xl-3">
        <div className="metric-card h-100">
          <div className="metric-top">
            <div className="metric-title">{title}</div>

            <div className={`metric-icon ${color}`}>
              <svg
                  width="23"
                  height="23"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
              >
                {iconContent[icon]}
              </svg>
            </div>
          </div>

          <div className="metric-value">{value}</div>
          <div className="metric-helper">{helper}</div>
        </div>
      </div>
  );
}

export function Status({ status }) {
  const active = status === "ACTIVE";

  return (
      <span className={`status-pill ${active ? "status-active" : "status-inactive"}`}>
            <span className="status-dot" />
        {status || "UNKNOWN"}
        </span>
  );
}
