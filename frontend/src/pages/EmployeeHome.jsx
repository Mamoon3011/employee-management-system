
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import authService from "../api/authService";
import employeeService from "../api/employeeService";
import attendanceService from "../api/attendanceService";

function getTodayDate() {
    const date = new Date();

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function formatTime(value) {
    if (!value) return "Not recorded";

    return new Date(value).toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });
}

function getErrorMessage(error, fallback) {
    return error.response?.data?.message ||
        error.response?.data?.error ||
        fallback;
}

export default function EmployeeHome() {
    const navigate = useNavigate();
    const user = authService.getCurrentUser();

    const [employee, setEmployee] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [attendance, setAttendance] = useState([]);
    const [attendanceLoading, setAttendanceLoading] = useState(true);
    const [attendanceAction, setAttendanceAction] = useState("");
    const [attendanceError, setAttendanceError] = useState("");
    const [attendanceMessage, setAttendanceMessage] = useState("");

    const today = getTodayDate();

    const todayAttendance = attendance.find(
        (record) => record.attendanceDate === today
    );

    const hasCheckedIn = Boolean(todayAttendance?.checkIn);
    const hasCheckedOut = Boolean(todayAttendance?.checkOut);

    useEffect(() => {
        async function loadProfile() {
            try {
                const data = await employeeService.getMyProfile();
                setEmployee(data);
            } catch (err) {
                setError(
                    getErrorMessage(
                        err,
                        "Unable to load your employee profile. Please contact your administrator."
                    )
                );
            } finally {
                setLoading(false);
            }
        }

        async function loadAttendance() {
            try {
                const data = await attendanceService.getMyAttendance();
                setAttendance(data);
            } catch (err) {
                setAttendanceError(
                    getErrorMessage(
                        err,
                        "Unable to load attendance history."
                    )
                );
            } finally {
                setAttendanceLoading(false);
            }
        }

        loadProfile();
        loadAttendance();
    }, []);

    function handleLogout() {
        authService.logout();
        navigate("/login", { replace: true });
    }

    async function performAttendanceAction(action) {
        setAttendanceAction(action);
        setAttendanceError("");
        setAttendanceMessage("");

        try {
            const result = action === "checkIn"
                ? await attendanceService.checkIn()
                : await attendanceService.checkOut();

            setAttendance((current) => {
                const updated = current.filter(
                    (record) => record.id !== result.id
                );

                return [result, ...updated].sort((a, b) =>
                    b.attendanceDate.localeCompare(a.attendanceDate)
                );
            });

            setAttendanceMessage(
                action === "checkIn"
                    ? "Check-in recorded successfully!"
                    : "Check-out recorded successfully!"
            );
        } catch (err) {
            setAttendanceError(
                getErrorMessage(
                    err,
                    "Attendance operation failed. Please try again."
                )
            );
        } finally {
            setAttendanceAction("");
        }
    }

    return (
        <div className="container py-5">

            {/* Employee Header */}
            <div className="card border-0 shadow-sm p-4 mb-4">

                <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">

                    <div>
                        <div className="text-primary fw-semibold">
                            EMPLOYEE PORTAL
                        </div>

                        <h2 className="fw-bold mt-2">
                            Welcome to EmployEase
                        </h2>

                        <p className="text-secondary mb-0">
                            Your employee workspace.
                        </p>
                    </div>

                    <button
                        className="btn btn-outline-danger"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>

                <hr />

                {/* Employee Profile */}
                <h5 className="fw-bold mb-3">
                    My Employee Profile
                </h5>

                {loading && (
                    <p className="text-secondary">
                        Loading your profile...
                    </p>
                )}

                {error && (
                    <div className="alert alert-warning">
                        {error}
                    </div>
                )}

                {employee && (
                    <>
                        <div className="row g-3">

                            <div className="col-md-6">
                                <strong>Full Name</strong>
                                <p>
                                    {employee.firstName} {employee.lastName}
                                </p>
                            </div>

                            <div className="col-md-6">
                                <strong>Email</strong>
                                <p>{employee.email}</p>
                            </div>

                            <div className="col-md-6">
                                <strong>Phone</strong>
                                <p>{employee.phone || "Not provided"}</p>
                            </div>

                            <div className="col-md-6">
                                <strong>Department</strong>
                                <p>{employee.department}</p>
                            </div>

                            <div className="col-md-6">
                                <strong>Job Title</strong>
                                <p>{employee.jobTitle}</p>
                            </div>

                            <div className="col-md-6">
                                <strong>Joining Date</strong>
                                <p>{employee.joiningDate}</p>
                            </div>

                            <div className="col-md-6">
                                <strong>Employment Status</strong>
                                <p>
                                    <span className="badge bg-success">
                                        {employee.status}
                                    </span>
                                </p>
                            </div>

                        </div>

                        <div className="alert alert-success mb-0">
                            Your employee profile is successfully connected.
                        </div>
                    </>
                )}

            </div>

            {/* Attendance Dashboard */}
            {employee && (
                <div className="card border-0 shadow-sm p-4 mb-4">

                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">

                        <div>
                            <h4 className="fw-bold mb-1">
                                Attendance Management
                            </h4>

                            <p className="text-secondary mb-0">
                                Manage your daily attendance.
                            </p>
                        </div>

                        <span className="badge bg-primary">
                            {today}
                        </span>

                    </div>

                    <hr />

                    {/* Today's Attendance */}
                    <h5 className="fw-bold mb-3">
                        Today's Attendance
                    </h5>

                    {attendanceLoading && (
                        <p className="text-secondary">
                            Loading attendance...
                        </p>
                    )}

                    {!attendanceLoading && (
                        <div className="row g-3 mb-3">

                            <div className="col-md-4">
                                <div className="bg-light rounded p-3 h-100">
                                    <div className="text-secondary small">
                                        Check-In Time
                                    </div>

                                    <h5 className="fw-bold mt-2 mb-0">
                                        {formatTime(todayAttendance?.checkIn)}
                                    </h5>
                                </div>
                            </div>

                            <div className="col-md-4">
                                <div className="bg-light rounded p-3 h-100">
                                    <div className="text-secondary small">
                                        Check-Out Time
                                    </div>

                                    <h5 className="fw-bold mt-2 mb-0">
                                        {formatTime(todayAttendance?.checkOut)}
                                    </h5>
                                </div>
                            </div>

                            <div className="col-md-4">
                                <div className="bg-light rounded p-3 h-100">
                                    <div className="text-secondary small">
                                        Attendance Status
                                    </div>

                                    <h5 className="fw-bold mt-2 mb-0">
                                        {todayAttendance?.status || "Not marked"}
                                    </h5>
                                </div>
                            </div>

                        </div>
                    )}

                    {attendanceError && (
                        <div className="alert alert-danger">
                            {attendanceError}
                        </div>
                    )}

                    {attendanceMessage && (
                        <div className="alert alert-success">
                            {attendanceMessage}
                        </div>
                    )}

                    {/* Check-In and Check-Out Buttons */}
                    <div className="d-flex flex-wrap gap-3">

                        <button
                            className="btn btn-success px-4"
                            disabled={
                                attendanceLoading ||
                                attendanceAction !== "" ||
                                hasCheckedIn
                            }
                            onClick={() => performAttendanceAction("checkIn")}
                        >
                            {attendanceAction === "checkIn"
                                ? "Checking In..."
                                : hasCheckedIn
                                    ? "Already Checked In"
                                    : "Check In"}
                        </button>

                        <button
                            className="btn btn-primary px-4"
                            disabled={
                                attendanceLoading ||
                                attendanceAction !== "" ||
                                !hasCheckedIn ||
                                hasCheckedOut
                            }
                            onClick={() => performAttendanceAction("checkOut")}
                        >
                            {attendanceAction === "checkOut"
                                ? "Checking Out..."
                                : hasCheckedOut
                                    ? "Already Checked Out"
                                    : "Check Out"}
                        </button>

                    </div>

                    <p className="text-secondary small mt-3 mb-0">
                        You can check in once and check out once per day.
                    </p>

                </div>
            )}

            {/* Attendance History */}
            {employee && (
                <div className="card border-0 shadow-sm p-4 mb-4">

                    <h4 className="fw-bold mb-3">
                        My Attendance History
                    </h4>

                    {attendanceLoading && (
                        <p className="text-secondary">
                            Loading attendance history...
                        </p>
                    )}

                    {!attendanceLoading && attendance.length === 0 && (
                        <p className="text-secondary">
                            No attendance records found.
                        </p>
                    )}

                    {!attendanceLoading && attendance.length > 0 && (
                        <div className="table-responsive">

                            <table className="table table-hover align-middle">

                                <thead className="table-light">
                                <tr>
                                    <th>Date</th>
                                    <th>Check-In</th>
                                    <th>Check-Out</th>
                                    <th>Status</th>
                                </tr>
                                </thead>

                                <tbody>
                                {attendance.map((record) => (
                                    <tr key={record.id}>

                                        <td>
                                            {record.attendanceDate}
                                        </td>

                                        <td>
                                            {formatTime(record.checkIn)}
                                        </td>

                                        <td>
                                            {formatTime(record.checkOut)}
                                        </td>

                                        <td>
                                                <span className="badge bg-success">
                                                    {record.status}
                                                </span>
                                        </td>

                                    </tr>
                                ))}
                                </tbody>

                            </table>

                        </div>
                    )}

                </div>
            )}

            {/* Login Information */}
            <div className="card border-0 shadow-sm p-4">

                <strong>Login Account:</strong> {user?.email}

                <br />

                <strong>Role:</strong> {user?.role}

            </div>

        </div>
    );
}
