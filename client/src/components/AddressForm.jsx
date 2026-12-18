import FormField from "./FormField";

export default function AddressForm({ value, onChange, errors = {}, showDefault = false }) {
  function change(event) {
    const { name, value: nextValue, type, checked } = event.target;
    onChange((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : nextValue,
    }));
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <FormField label="Address label" id="label" name="label" value={value.label} onChange={change} error={errors.label} />
      <FormField label="Full name" id="fullName" name="fullName" value={value.fullName} onChange={change} error={errors.fullName} />
      <FormField label="Mobile number" id="phone" name="phone" type="tel" inputMode="tel" value={value.phone} onChange={change} error={errors.phone} />
      <FormField label="PIN code" id="postalCode" name="postalCode" inputMode="numeric" value={value.postalCode} onChange={change} error={errors.postalCode} />
      <div className="sm:col-span-2">
        <FormField label="Address" id="address" name="address" value={value.address} onChange={change} error={errors.address} />
      </div>
      <FormField label="Landmark" id="landmark" name="landmark" value={value.landmark} onChange={change} />
      <FormField label="City" id="city" name="city" value={value.city} onChange={change} error={errors.city} />
      <FormField label="State" id="state" name="state" value={value.state} onChange={change} />
      {showDefault && (
        <label className="flex items-center gap-2 text-sm font-semibold sm:col-span-2">
          <input type="checkbox" name="isDefault" checked={Boolean(value.isDefault)} onChange={change} />
          Set as default address
        </label>
      )}
    </div>
  );
}
