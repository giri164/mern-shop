import { useEffect, useRef, useState } from "react";
import SubmitButton from "./SubmitButton";

export default function OtpStep({
  email,
  submitLabel,
  initialResendIn = 60,
  onVerify,
  onResend,
  onBack,
  children,
}) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendIn, setResendIn] = useState(initialResendIn);
  const timer = useRef(null);

  useEffect(() => {
    timer.current = setInterval(() => setResendIn((value) => Math.max(0, value - 1)), 1000);
    return () => clearInterval(timer.current);
  }, []);

  async function verify(event) {
    event.preventDefault();
    if (!/^[0-9]{6}$/.test(code)) {
      setError("Enter the 6-digit code");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await onVerify(code);
    } catch (err) {
      setError(err?.response?.data?.message || err.message || "Couldn't verify the code.");
    } finally {
      setLoading(false);
    }
  }

  async function resend() {
    if (resendIn > 0) return;
    try {
      const data = await onResend();
      setResendIn(data?.resendIn || 60);
      setError("");
    } catch (err) {
      setError(err?.response?.data?.message || err.message || "Couldn't resend the code.");
    }
  }

  return (
    <form onSubmit={verify} noValidate className="space-y-4">
      <p className="text-sm text-muted">Code sent to <strong className="text-secondary">{email}</strong></p>
      {children}
      <div>
        <label htmlFor="otp" className="text-sm font-semibold">Verification code</label>
        <input
          id="otp"
          name="otp"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          value={code}
          onChange={(event) => { setCode(event.target.value.replace(/\D/g, "").slice(0, 6)); setError(""); }}
          className="otp-box mt-1 w-full rounded-xl border border-slate-300 p-3 tracking-[0.35em]"
          placeholder="6-digit code"
        />
      </div>
      {error && <p role="alert" className="text-sm text-danger">{error}</p>}
      <SubmitButton loading={loading} loadingText="Verifying...">{submitLabel}</SubmitButton>
      <div className="flex justify-between text-sm">
        <button type="button" onClick={onBack} className="font-semibold text-primary">Change email</button>
        <button type="button" onClick={resend} disabled={resendIn > 0} className="font-semibold text-primary disabled:text-slate-400">
          {resendIn > 0 ? `Resend in ${resendIn}s` : "Resend code"}
        </button>
      </div>
    </form>
  );
}
