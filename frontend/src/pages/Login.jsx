
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import authService from "../api/authService";

export default function Login() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    function handleChange(event) {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await authService.login(form);

            if (response.role === "ADMIN") {
                navigate("/", { replace: true });
            } else if (response.role === "EMPLOYEE") {
                navigate("/employee", { replace: true });
            } else {
                authService.logout();
                setError("Unrecognized account role.");
            }

        } catch (apiError) {
            if (apiError.response?.status === 401) {
                setError("Invalid email or password.");
            } else {
                setError(
                    apiError.response?.data?.message ||
                    "Unable to login. Please check your backend connection."
                );
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="auth-page">
            <div className="auth-card">

                <div className="text-center mb-4">
                    <div className="auth-logo">E</div>

                    <h2 className="fw-bold mt-3">
                        Welcome back
                    </h2>

                    <p className="text-secondary">
                        Sign in to your EmployEase account
                    </p>
                </div>

                {error && (
                    <div className="alert alert-danger">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label className="form-label">
                            Email address
                        </label>

                        <input
                            type="email"
                            name="email"
                            className="form-control form-control-lg"
                            placeholder="Enter your email"
                            value={form.email}
                            onChange={handleChange}
                            autoComplete="username"
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label className="form-label">
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            className="form-control form-control-lg"
                            placeholder="Enter your password"
                            value={form.password}
                            onChange={handleChange}
                            autoComplete="current-password"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary btn-lg w-100"
                        disabled={loading}
                    >
                        {loading ? "Signing in..." : "Sign In"}
                    </button>

                </form>

                <div className="text-center mt-4">
                    <span className="text-secondary">
                        Don't have an account?
                    </span>{" "}

                    <Link
                        to="/register"
                        className="fw-semibold text-decoration-none"
                    >
                        Register
                    </Link>
                </div>

                <div className="text-center mt-4 small text-secondary">
                    EmployEase · Employee Management System
                </div>

            </div>
        </div>
    );
}
