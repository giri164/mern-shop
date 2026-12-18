import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import FormField from "../components/FormField";
import SubmitButton from "../components/SubmitButton";
import { useAuth } from "../context/AuthContext";
import { validateEmail } from "../utils/validators";
import { getErrorMessage } from "../utils/helpers";

export default function Login() {
  const { user, login } = useAuth();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname ?? "/";
  const registrationComplete = location.state?.registered === true;

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  // Once login() succeeds `user` gets set, and this takes the person away from the page.
  // It also covers someone who is already logged in opening /login.
  if (user) return <Navigate to={redirectTo} replace />;

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setServerError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {
      email: validateEmail(form.email),
      password: form.password ? "" : "Password is required",
    };
    setErrors(newErrors);
    if (newErrors.email || newErrors.password) return;

    setLoading(true);
    setServerError("");
    try {
      await login(form.email.trim(), form.password);
    } catch (err) {
      setServerError(getErrorMessage(err, "Incorrect email or password."));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout title="Welcome Back" description="Log in to track your orders and check out faster.">
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {registrationComplete && (
          <div role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            Account created. Please log in.
          </div>
        )}

        {serverError && (
          <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-danger">
            {serverError}
          </div>
        )}

        <FormField
          label="Email"
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />

        <FormField
          label="Password"
          id="password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />

        <div className="flex justify-end">
          <Link
            to="/forgot-password"
            state={{ email: form.email.trim() }}
            className="text-sm font-semibold text-primary hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <SubmitButton loading={loading} loadingText="Logging in...">
          Login
        </SubmitButton>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Don't have an account?{" "}
        <Link to="/register" className="font-semibold text-primary hover:underline">
          Register
        </Link>
      </p>
    </AuthLayout>
  );
}
