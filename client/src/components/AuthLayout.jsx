import { Link } from "react-router-dom";
export default function AuthLayout({ title, description, children }) {
  return (
    <main className="mx-auto max-w-md p-5 my-6">
      <section className="bg-white shadow-card rounded-2xl p-7">
        <Link to="/" className="text-primary font-bold">
          MERN Shop
        </Link>
        <h1 className="text-3xl font-bold mt-5">{title}</h1>
        <p className="text-slate-500 text-sm my-4">{description}</p>
        {children}
      </section>
      <Link className="block text-center mt-5" to="/">
        ← Back to home
      </Link>
    </main>
  );
}
