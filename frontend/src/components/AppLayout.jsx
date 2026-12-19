
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import authService from "../api/authService";

const navigation = [
    { to: "/", label: "Dashboard", icon: "grid", end: true },
    { to: "/employees", label: "Employees", icon: "users" },
    { to: "/employees/new", label: "Add employee", icon: "plus" }
];

function Icon({ name }) {
    const paths = {
        grid: <><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></>,
        users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
        plus: <><path d="M12 5v14"/><path d="M5 12h14"/></>,
        logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></>
    };

    return (
        <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {paths[name]}
        </svg>
    );
}

export default function AppLayout() {
    const location = useLocation();
    const navigate = useNavigate();
    const user = authService.getCurrentUser();

    const email = user?.email || "Administrator";
    const avatarLetter = email.charAt(0).toUpperCase();

    const pageTitle = location.pathname === "/"
        ? "Dashboard"
        : location.pathname === "/employees"
            ? "Employee Directory"
            : location.pathname === "/employees/new"
                ? "Add Employee"
                : location.pathname.includes("/edit")
                    ? "Edit Employee"
                    : "Employee Details";

    function handleLogout() {
        authService.logout();
        navigate("/login", { replace: true });
    }

    return (
        <div className="app-shell">

            {/* Desktop Sidebar */}
            <aside className="sidebar">
                <div className="brand">
                    <div className="brand-mark">E</div>

                    <div>
                        <div className="brand-name">EmployEase</div>
                        <div className="brand-caption">
                            People management
                        </div>
                    </div>
                </div>

                <div className="sidebar-section">
                    <div className="sidebar-label">WORKSPACE</div>

                    <nav className="sidebar-nav">
                        {navigation.map((item) => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                end={item.end}
                                className={({ isActive }) =>
                                    `sidebar-link ${isActive ? "active" : ""}`
                                }
                            >
                                <Icon name={item.icon} />
                                <span>{item.label}</span>
                            </NavLink>
                        ))}
                    </nav>
                </div>

                <div className="sidebar-bottom">
                    <div className="sidebar-note">
                        <div className="sidebar-note-icon">E</div>
                        <div className="sidebar-note-title">
                            Your people, organized.
                        </div>
                        <p>
                            Manage your workforce from one simple workspace.
                        </p>
                    </div>

                    <div className="sidebar-version">
                        EMPLOYEE MANAGEMENT SYSTEM
                    </div>
                </div>
            </aside>

            {/* Main Area */}
            <main className="main-area">

                <header className="topbar">
                    <div className="topbar-heading">
                        <div className="topbar-eyebrow">
                            WORKSPACE / {pageTitle.toUpperCase()}
                        </div>
                        <h2>{pageTitle}</h2>
                    </div>

                    <div className="topbar-actions">
                        <div className="user-chip">
                            <div className="avatar">{avatarLetter}</div>
                            <div className="user-details">
                                <span className="user-email">{email}</span>
                                <span className="user-role">
                                    {user?.role || "ADMIN"}
                                </span>
                            </div>
                        </div>

                        <button
                            type="button"
                            className="logout-button"
                            onClick={handleLogout}
                        >
                            <Icon name="logout" />
                            <span>Logout</span>
                        </button>
                    </div>
                </header>

                {/* Mobile Navigation */}
                <nav className="mobile-nav">
                    {navigation.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.end}
                            className={({ isActive }) =>
                                `mobile-nav-link ${isActive ? "active" : ""}`
                            }
                        >
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                <section className="page-content">
                    <Outlet />
                </section>

                <footer className="footer">
                    <span>© {new Date().getFullYear()} EmployEase</span>
                    <span>Employee Management System</span>
                </footer>

            </main>
        </div>
    );
}
