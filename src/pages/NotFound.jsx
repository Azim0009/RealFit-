import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-8xl text-primary text-glow">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page not found</h2>
        <p className="mt-2 text-sm text-muted">This page got crushed under the weight.</p>
        <Link to="/" className="mt-6 inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-bold uppercase tracking-wider text-primary-dark shadow-glow">
          Back to home
        </Link>
      </div>
    </div>
  );
}
