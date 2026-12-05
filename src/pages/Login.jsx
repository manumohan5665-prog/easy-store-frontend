import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useLocation } from "react-router-dom";
import api from "../api/axiosInstance";
import { setToken } from "../redux/slices/authSlice";

export default function Login() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { state } = useLocation();
    const returnTo =
        state?.from === "/orders" || state?.from === "/profile"
            ? state.from
            : "/";
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");
        setSubmitting(true);

        try {
            const { data } = await api.post("/auth/login", {
                email: email.trim(),
                password,
            });

            const token = data?.token;
            if (typeof token !== "string" || !token.trim()) {
                setError("The login response did not include a token.");
                return;
            }

            dispatch(setToken(token));
            navigate(returnTo, { replace: true });
        } catch (requestError) {
            setError(
                requestError.response?.data?.message || "Could not sign in. Try again."
            );
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <main>
            <form
                onSubmit={handleSubmit}
                className="mx-auto my-4 rounded-3 bg-white p-4 shadow-sm"
            >
                <h1 className="h3 mb-1">Sign in</h1>

                <div>
                    <label htmlFor="login-email" className="form-label">Email</label>
                    <input
                        id="login-email"
                        className="form-control"
                        type="email"
                        autoComplete="username"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="login-password" className="form-label">Password</label>
                    <input
                        id="login-password"
                        className="form-control"
                        type="password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                    />
                </div>

                {error && <p className="alert alert-danger mb-0" role="alert">{error}</p>}

                <button type="submit" className="btn btn-primary w-100" disabled={submitting}>
                    {submitting ? "Signing in…" : "Sign in"}
                </button>

                <Link to="/" className="btn btn-outline-secondary w-100 py-2">
                    <span aria-hidden="true">← </span>
                    Back to products
                </Link>
            </form>
        </main>
    );
}