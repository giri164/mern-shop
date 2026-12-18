import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Check, Circle } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import FormField from "../components/FormField";
import SubmitButton from "../components/SubmitButton";
import { useAuth } from "../context/AuthContext";
import {
  passwordChecks,
  validateEmail,
  validateName,
  validatePassword,
} from "../utils/validators";
import { getErrorMessage } from "../utils/helpers";

export default function Register() {
  const { user, register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to="/" replace />;

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setServerError("");
  }

  function validateForm() {
    return {
      name: validateName(form.name),
      email: validateEmail(form.email),
      password: validatePassword(form.password),
      confirmPassword: !form.confirmPassword
        ? "Please confirm your password"
        : form.confirmPassword !== form.password
        ? "Passwords don't match"
        : "",
    };
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const newErrors = validateForm();
    setErrors(newErrors);
    if (Object.values(newErrors).some(Boolean)) return;

    setLoading(true);
    setServerError("");
    try {
      await register(form.name.trim(), form.email.trim(), form.password);
      navigate("/login", {
        replace: true,
        state: { registered: true },
      });
    } catch (err) {
      const message = getErrorMessage(err, "Couldn't create your account.");
      const duplicate =
        err.response?.status === 409 || /already|exist|duplicate/i.test(message);

      if (duplicate) {
        setErrors((prev) => ({
          ...prev,
          email: "An account with this email already exists. Try logging in instead.",
        }));
      } else {
        setServerError(message);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Create Account"
      description="Join MERN Shop to save your cart and keep track of your orders."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {serverError && (
          <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-danger">
            {serverError}
          </div>
        )}

        <FormField
          label="Name"
          id="name"
          autoComplete="name"
          placeholder="Your full name"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
        />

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

        <div>
          <FormField
            label="Password"
            id="password"
            type="password"
            autoComplete="new-password"
            placeholder="Create a password"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
          />
          <ul className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-1">
            {passwordChecks(form.password).map((rule) => (
              <li
                key={rule.label}
                className={`flex items-center gap-1.5 text-xs ${
                  rule.passed ? "text-success" : "text-slate-500"
                }`}
              >
                {rule.passed ? <Check size={14} /> : <Circle size={14} />}
                {rule.label}
              </li>
            ))}
          </ul>
        </div>

        <FormField
          label="Confirm password"
          id="confirmPassword"
          type="password"
          autoComplete="new-password"
          placeholder="Re-enter your password"
          value={form.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />

        <SubmitButton loading={loading} loadingText="Creating account...">
          Register
        </SubmitButton>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-primary hover:underline">
          Login
        </Link>
      </p>
    </AuthLayout>
  );
}
