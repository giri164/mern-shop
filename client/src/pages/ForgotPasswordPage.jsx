import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import FormField from "../components/FormField";
import SubmitButton from "../components/SubmitButton";
import PasswordStrength from "../components/PasswordStrength";
import OtpStep from "../components/OtpStep";
import Notice from "../components/Notice";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { validateEmail, validatePassword } from "../utils/validators";
import { getErrorMessage } from "../utils/helpers";

export default function ForgotPassword() {
  const { user, forgotPassword, resetPassword, resendOtp } = useAuth();
  const { notify } = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState(location.state?.email || "");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(null);

  if (user) return <Navigate to="/account" replace />;

  async function sendCode(e) {
    e.preventDefault();
    const emailError = validateEmail(email);
    setErrors({ email: emailError });
    if (emailError) return;
    setLoading(true);
    setServerError("");
    try {
      const data = await forgotPassword(email.trim());
      setSent({ email: email.trim().toLowerCase(), resendIn: data.resendIn || 60 });
    } catch (err) {
      setServerError(getErrorMessage(err, "Couldn't send the reset code."));
    } finally {
      setLoading(false);
    }
  }

  if (sent) {
    return (
      <AuthLayout title="Set a new password" description="Enter the code from your email and choose a new password.">
        <OtpStep
          email={sent.email}
          purpose="reset"
          initialResendIn={sent.resendIn}
          submitLabel="Reset password & log in"
          onVerify={async (code) => {
            const next = { password: validatePassword(password), confirm: confirm === password ? "" : "Passwords don't match" };
            setErrors(next);
            if (next.password || next.confirm) throw new Error(next.password || next.confirm);
            await resetPassword(sent.email, code, password);
            notify("Password updated. You're logged in, and other devices were signed out.");
            navigate("/", { replace: true });
          }}
          onResend={() => resendOtp(sent.email, "reset")}
          onBack={() => setSent(null)}
        >
          <div>
            <FormField label="New password" id="newPassword" type="password" autoComplete="new-password" placeholder="At least 6 characters" value={password} onChange={(e) => { setPassword(e.target.value); setErrors({}); }} error={errors.password} />
            <PasswordStrength password={password} />
          </div>
          <FormField label="Confirm new password" id="confirmNewPassword" type="password" autoComplete="new-password" value={confirm} onChange={(e) => { setConfirm(e.target.value); setErrors({}); }} error={errors.confirm} />
        </OtpStep>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Forgot your password?" description="No worries. We'll email you a code to reset it.">
      <form onSubmit={sendCode} noValidate className="space-y-4">
        <Notice>{serverError}</Notice>
        <FormField label="Email" id="email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => { setEmail(e.target.value); setErrors({}); }} error={errors.email} />
        <SubmitButton loading={loading} loadingText="Sending code…">Send reset code</SubmitButton>
      </form>
      <p className="mt-6 text-center text-sm text-muted">
        Remembered it? <Link to="/login" className="font-semibold text-primary hover:underline">Back to login</Link>
      </p>
    </AuthLayout>
  );
}
