import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { BadgeCheck, MapPin, Package, Pencil, Plus, ShieldCheck, Star, Trash2, User, Heart, LogOut } from "lucide-react";
import api from "../api/axios";
import AddressForm from "../components/AddressForm";
import { EMPTY_ADDRESS, validateAddress } from "../utils/address";
import FormField from "../components/FormField";
import Notice from "../components/Notice";
import PasswordStrength from "../components/PasswordStrength";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { getErrorMessage } from "../utils/helpers";
import { validateMobile, validateName, validatePassword } from "../utils/validators";

const TABS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "addresses", label: "Addresses", icon: MapPin },
  { id: "security", label: "Login & security", icon: ShieldCheck },
];

function Card({ title, subtitle, children, action }) {
  return (
    <section className="rounded-xl bg-white p-6 shadow-card sm:p-8">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-secondary">{title}</h2>
          {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

function ProfileTab() {
  const { user, updateUser } = useAuth();
  const { notify } = useToast();
  const [form, setForm] = useState({ name: user.name || "", phone: user.phone || "" });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function save(e) {
    e.preventDefault();
    const next = { name: validateName(form.name), phone: validateMobile(form.phone, { required: false }) };
    setErrors(next);
    if (next.name || next.phone) return;
    setSaving(true);
    setError("");
    try {
      const { data } = await api.put("/api/account/profile", { name: form.name.trim(), phone: form.phone.trim() });
      updateUser(data);
      setForm({ name: data.name || form.name.trim(), phone: data.phone ?? form.phone.trim() });
      notify("Profile updated");
    } catch (err) {
      setError(getErrorMessage(err, "Couldn't save your profile."));
    } finally {
      setSaving(false);
    }
  }

  const change = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    setErrors((p) => ({ ...p, [e.target.name]: "" }));
  };

  return (
    <Card title="Personal details" subtitle="Used for your orders and delivery updates.">
      <form onSubmit={save} noValidate className="grid max-w-2xl gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2"><Notice>{error}</Notice></div>
        <FormField label="Full name" id="name" autoComplete="name" value={form.name} onChange={change} error={errors.name} />
        <FormField label="Mobile number" id="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile number" value={form.phone} onChange={change} error={errors.phone} />
        <div className="sm:col-span-2">
          <span className="text-sm font-semibold">Email</span>
          <div className="mt-1 flex flex-wrap items-center gap-3 rounded-xl border border-violet-100 bg-violet-50/60 px-4 py-3 text-sm">
            <span className="break-all font-semibold text-secondary">{user.email || "—"}</span>
            {user.emailVerified !== false && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                <BadgeCheck size={14} /> Verified
              </span>
            )}
          </div>
        </div>
        <div className="sm:col-span-2">
          <button type="submit" disabled={saving} className="rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white">
            {saving ? "Saving…" : "Save changes"}
          </button>
        </div>
      </form>
    </Card>
  );
}

function AddressesTab() {
  const { notify } = useToast();
  const [addresses, setAddresses] = useState(null);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);
  const [draft, setDraft] = useState(EMPTY_ADDRESS);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    api.get("/api/account/addresses")
      .then(({ data }) => active && setAddresses(data.addresses || []))
      .catch((err) => {
        if (!active) return;
        setAddresses([]);
        setError(getErrorMessage(err, "Couldn't load your addresses."));
      });
    return () => { active = false; };
  }, []);

  function openForm(address) {
    setEditing(address?._id || "new");
    setDraft(address ? { ...EMPTY_ADDRESS, ...address } : { ...EMPTY_ADDRESS, isDefault: !addresses?.length });
    setErrors({});
    setError("");
  }

  async function save(e) {
    e.preventDefault();
    const next = validateAddress(draft);
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;
    setSaving(true);
    setError("");
    try {
      const body = { ...draft };
      delete body._id;
      const { data } = editing === "new"
        ? await api.post("/api/account/addresses", body)
        : await api.put("/api/account/addresses/" + editing, body);
      setAddresses(data.addresses);
      setEditing(null);
      notify(editing === "new" ? "Address saved" : "Address updated");
    } catch (err) {
      setError(getErrorMessage(err, "Couldn't save this address."));
    } finally {
      setSaving(false);
    }
  }

  async function remove(id) {
    try {
      const { data } = await api.delete("/api/account/addresses/" + id);
      setAddresses(data.addresses);
      notify("Address removed", "info");
    } catch (err) {
      setError(getErrorMessage(err, "Couldn't remove this address."));
    }
  }

  async function makeDefault(address) {
    try {
      const body = { ...address, isDefault: true };
      delete body._id;
      const { data } = await api.put("/api/account/addresses/" + address._id, body);
      setAddresses(data.addresses);
      notify("Default address updated");
    } catch (err) {
      setError(getErrorMessage(err, "Couldn't update the default address."));
    }
  }

  return (
    <Card
      title="Saved addresses"
      subtitle="Pick one at checkout. We fill in the city and state from the PIN code."
      action={!editing && addresses && addresses.length < 10 && (
        <button type="button" onClick={() => openForm(null)} className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white">
          <Plus size={16} /> Add address
        </button>
      )}
    >
      <Notice>{error}</Notice>
      {editing && (
        <form onSubmit={save} noValidate className="mt-4 rounded-2xl border border-violet-100 bg-violet-50/40 p-5">
          <h3 className="mb-4 font-bold text-secondary">{editing === "new" ? "New address" : "Edit address"}</h3>
          <AddressForm value={draft} onChange={setDraft} errors={errors} showDefault />
          <div className="mt-5 flex gap-3">
            <button type="submit" disabled={saving} className="rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-white">{saving ? "Saving…" : "Save address"}</button>
            <button type="button" onClick={() => setEditing(null)} className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold">Cancel</button>
          </div>
        </form>
      )}
      {!addresses && <div className="mt-4 h-32 animate-pulse rounded-2xl bg-violet-100/60" />}
      {addresses && addresses.length === 0 && !editing && (
        <div className="mt-2 rounded-2xl border border-dashed border-violet-200 p-8 text-center text-sm text-muted">
          <MapPin className="mx-auto mb-2 text-primary" />
          No saved addresses yet. Add one to check out in seconds.
        </div>
      )}
      {addresses && addresses.length > 0 && (
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {addresses.map((a) => (
            <li key={a._id} className={`relative rounded-2xl border p-5 ${a.isDefault ? "border-violet-300 bg-violet-50/50" : "border-violet-100 bg-white"}`}>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-primary ring-1 ring-violet-200">{a.label}</span>
                {a.isDefault && <span className="flex items-center gap-1 text-xs font-bold text-emerald-700"><Star size={12} className="fill-current" /> Default</span>}
              </div>
              <p className="mt-3 font-bold text-secondary">{a.fullName} · {a.phone}</p>
              <p className="mt-1 text-sm text-muted">{a.address}{a.landmark ? `, ${a.landmark}` : ""}, {a.city}{a.state ? `, ${a.state}` : ""} – {a.postalCode}</p>
              <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
                <button type="button" onClick={() => openForm(a)} className="flex items-center gap-1 text-primary"><Pencil size={14} /> Edit</button>
                {!a.isDefault && <button type="button" onClick={() => makeDefault(a)} className="text-primary">Set as default</button>}
                <button type="button" onClick={() => remove(a._id)} className="flex items-center gap-1 text-danger"><Trash2 size={14} /> Remove</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

function SecurityTab() {
  const { user, updateUser, logout } = useAuth();
  const { notify } = useToast();
  const [form, setForm] = useState({ currentPassword: "", newPassword: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const change = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    setErrors((p) => ({ ...p, [e.target.name]: "" }));
  };

  async function save(e) {
    e.preventDefault();
    const next = {
      currentPassword: form.currentPassword ? "" : "Enter your current password",
      newPassword: validatePassword(form.newPassword),
      confirm: form.confirm === form.newPassword ? "" : "Passwords don't match",
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;
    setSaving(true);
    setError("");
    try {
      const { data } = await api.put("/api/account/password", { currentPassword: form.currentPassword, newPassword: form.newPassword });
      updateUser(data);
      setForm({ currentPassword: "", newPassword: "", confirm: "" });
      notify("Password changed. Other devices were signed out.");
    } catch (err) {
      setError(getErrorMessage(err, "Couldn't change your password."));
    } finally {
      setSaving(false);
    }
  }

  async function signOutEverywhere() {
    try {
      await api.post("/api/account/logout-all");
    } catch {
      return notify("Couldn't sign out other devices. Try again.", "error");
    }
    logout();
    notify("Signed out from all devices", "info");
  }

  return (
    <div className="space-y-6">
      <Card title="Change password" subtitle="Changing it signs you out everywhere else.">
        <form onSubmit={save} noValidate className="grid max-w-xl gap-4">
          <Notice>{error}</Notice>
          <FormField label="Current password" id="currentPassword" type="password" autoComplete="current-password" value={form.currentPassword} onChange={change} error={errors.currentPassword} />
          <div>
            <FormField label="New password" id="newPassword" type="password" autoComplete="new-password" value={form.newPassword} onChange={change} error={errors.newPassword} />
            <PasswordStrength password={form.newPassword} />
          </div>
          <FormField label="Confirm new password" id="confirm" type="password" autoComplete="new-password" value={form.confirm} onChange={change} error={errors.confirm} />
          <div>
            <button type="submit" disabled={saving} className="rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white">{saving ? "Updating…" : "Update password"}</button>
          </div>
        </form>
        <Link
          to="/forgot-password"
          state={{ email: user.email }}
          className="mt-4 inline-block text-sm font-semibold text-primary hover:underline"
        >
          Forgot your password?
        </Link>
      </Card>
      <Card title="Devices" subtitle="Lost a phone or used a shared computer? Sign out of ShopNest everywhere.">
        <button type="button" onClick={signOutEverywhere} className="flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold">
          <LogOut size={16} /> Sign out of all devices
        </button>
      </Card>
    </div>
  );
}

export default function AccountPage() {
  const { user } = useAuth();
  const [params, setParams] = useSearchParams();
  const tab = TABS.some((t) => t.id === params.get("tab")) ? params.get("tab") : "profile";
  const initials = (user?.name || "?").split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="hero-3d relative mb-8 overflow-hidden rounded-[2rem] px-6 py-8 text-white sm:px-10">
        <div className="hero-ring" aria-hidden="true" />
        <div className="relative flex flex-wrap items-center gap-5">
          <span className="grid h-16 w-16 place-items-center rounded-2xl bg-linear-to-br from-violet-400 to-pink-500 text-2xl font-black shadow-[0_5px_0_#4c1d95]">{initials}</span>
          <div>
            <p className="text-sm text-violet-200">Hello,</p>
            <h1 className="text-3xl font-black">{user?.name}</h1>
          </div>
          <div className="ml-auto flex flex-wrap gap-3">
            <Link to="/orders" className="btn-3d btn-3d-glass px-4 py-2.5 text-sm"><Package size={16} /> Orders</Link>
            <Link to="/wishlist" className="btn-3d btn-3d-glass px-4 py-2.5 text-sm"><Heart size={16} /> Wishlist</Link>
          </div>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[230px_1fr]">
        <nav aria-label="Account sections" className="flex gap-2 overflow-x-auto lg:flex-col">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button key={id} type="button" aria-pressed={tab === id} onClick={() => setParams(id === "profile" ? {} : { tab: id })} className="keycap flex shrink-0 items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold">
              <Icon size={17} /> {label}
            </button>
          ))}
        </nav>
        <div>
          {tab === "profile" && <ProfileTab />}
          {tab === "addresses" && <AddressesTab />}
          {tab === "security" && <SecurityTab />}
        </div>
      </div>
    </div>
  );
}
