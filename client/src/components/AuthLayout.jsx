import { Link } from "react-router-dom";

export default function AuthLayout({ title, description, children }) {
  return (
    <main className="mx-auto max-w-md p-5 my-6">
      <section className="bg-white shadow-card rounded-xl p-7">
        <Link to="/" className="text-secondary text-xl font-black">
          Shop<span className="text-primary">Nest</span>
        </Link>
        <h1 className="mt-5 text-3xl font-black text-secondary">{title}</h1>
        <p className="my-4 text-sm leading-relaxed text-slate-500">{description}</p>
        {children}
      </section>
      <Link className="block text-center mt-5" to="/">
        &larr; Back to home
      </Link>
    </main>
  );
}
