export const validateEmail = (s) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim())
    ? ""
    : "Enter a valid email";

export const validateName = (s) =>
  s.trim() ? "" : "Enter your name";

export const passwordChecks = (s) => [
  {
    label: "At least 6 characters",
    passed: s.length >= 6,
  },
];

export const validatePassword = (s) =>
  s.length >= 6
    ? ""
    : "Use at least 6 characters";

export function validatePhone(phone) {
  const value = phone.trim().replace(/[\s-]/g, "");

  if (!value) {
    return "Phone number is required";
  }

  if (!/^\+?[0-9]{10,15}$/.test(value)) {
    return "Enter a valid phone number";
  }

  return "";
}

export function validateMobile(phone, { required = true } = {}) {
  if (!phone?.trim()) return required ? "Mobile number is required" : "";
  return /^[0-9]{10}$/.test(phone.trim()) ? "" : "Enter a valid 10-digit mobile number";
}

export function validatePostalCode(postalCode, country) {
  const value = postalCode.trim();

  if (!value) {
    return "Postal code is required";
  }

  if (country.trim().toLowerCase() === "india") {
    if (!/^[1-9][0-9]{5}$/.test(value)) {
      return "Enter a valid 6-digit PIN code";
    }
  } else if (value.length < 3 || value.length > 12) {
    return "Enter a valid postal code";
  }

  return "";
}

export function validateRequired(label, value, minLength = 1) {
  if (!value || !value.trim()) {
    return `${label} is required`;
  }

  if (value.trim().length < minLength) {
    return `${label} must contain at least ${minLength} characters`;
  }

  return "";
}