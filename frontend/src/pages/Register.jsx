
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import authService from "../api/authService";

export default function Register() {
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
            const response = await authService.register(form);

            if (response.role === "EMPLOYEE") {
                navigate("/employee", { replace: true });
            } else {
                authService.logout();
                setError("Unexpected account role returned.");
            }

        } catch (apiError) {
            if (apiError.response?.status === 409) {
                setError("An account with this email already exists.");
            } else if (apiError.response?.status === 400) {
                setError("Please enter a valid email and password.");
            } else {
                setError(
                    apiError.response?.data?.message ||
                    "Registration failed. Please try again."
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
                        Create an account
                    </h2>

                    <p className="text-secondary">
                        Register as an EmployEase employee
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
                            placeholder="Create a password (8-72 characters)"
                            value={form.password}
                            onChange={handleChange}
                            autoComplete="new-password"
                            minLength={8}
                            maxLength={72}
                            required
                        />

                        <small className="text-secondary">
                            Use at least 8 characters.
                        </small>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary btn-lg w-100"
                        disabled={loading}
                    >
                        {loading ? "Creating account..." : "Create Account"}
                    </button>

                </form>

                <div className="text-center mt-4">
                    <span className="text-secondary">
                        Already have an account?
                    </span>{" "}

                    <Link
                        to="/login"
                        className="fw-semibold text-decoration-none"
                    >
                        Sign In
                    </Link>
                </div>

            </div>
        </div>
    );
}
