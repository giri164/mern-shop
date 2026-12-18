export const EMPTY_ADDRESS = {
  label: "Home",
  fullName: "",
  phone: "",
  address: "",
  landmark: "",
  city: "",
  state: "",
  postalCode: "",
  country: "India",
  isDefault: false,
};

export function validateAddress(address) {
  return {
    label: address.label?.trim() ? "" : "Address label is required",
    fullName: address.fullName?.trim() ? "" : "Full name is required",
    phone: /^[0-9]{10}$/.test(address.phone?.trim() || "") ? "" : "Enter a valid 10-digit mobile number",
    address: address.address?.trim() ? "" : "Address is required",
    city: address.city?.trim() ? "" : "City is required",
    postalCode: /^[1-9][0-9]{5}$/.test(address.postalCode?.trim() || "") ? "" : "Enter a valid 6-digit PIN code",
  };
}
