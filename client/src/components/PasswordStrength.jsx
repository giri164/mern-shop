import { Check, Circle } from "lucide-react";
import { passwordChecks } from "../utils/validators";

export default function PasswordStrength({ password }) {
  return (
    <ul className="mt-2 grid grid-cols-2 gap-1">
      {passwordChecks(password).map((rule) => (
        <li key={rule.label} className={`flex items-center gap-1 text-xs ${rule.passed ? "text-success" : "text-slate-500"}`}>
          {rule.passed ? <Check size={13} /> : <Circle size={13} />}
          {rule.label}
        </li>
      ))}
    </ul>
  );
}
