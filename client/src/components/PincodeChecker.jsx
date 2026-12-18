import { useState } from "react";
import api from "../api/axios";
import FormField from "./FormField";

export default function PincodeChecker() {
  const [pincode, setPincode] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function check(event) {
    event.preventDefault();
    setError("");
    setResult(null);
    try {
      const { data } = await api.get(`/api/pincode/${pincode}`);
      setResult(data);
    } catch (err) {
      setError(err?.response?.data?.message || "Couldn't check this PIN code.");
    }
  }

  return (
    <form onSubmit={check} className="mt-4 rounded-xl border border-violet-100 p-4">
      <FormField
        label="Check delivery PIN code"
        id="pincode"
        inputMode="numeric"
        maxLength={6}
        value={pincode}
        onChange={(event) => setPincode(event.target.value.replace(/\D/g, "").slice(0, 6))}
      />
      {error && <p role="alert" className="mt-2 text-sm text-danger">{error}</p>}
      {result && <p role="status" className="mt-2 text-sm text-emerald-700">{result.serviceable ? `Delivery available in ${result.city || "this area"}${result.estimatedDays ? ` within ${result.estimatedDays} days` : ""}.` : "Delivery may not be available."}</p>}
      <button type="submit" className="mt-3 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white">Check</button>
    </form>
  );
}
