import { Link } from "react-router-dom";
export default function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="text-center">
        <p className="eyebrow">404</p>
        <h1 className="display-title mt-3">This page wandered off.</h1>
        <Link className="primary-button mt-8 inline-flex" to="/dashboard">
          Back to dashboard
        </Link>
      </div>
    </main>
  );
}
