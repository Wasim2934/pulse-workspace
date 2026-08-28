import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, LockKeyhole, Mail, Sparkles } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../features/auth/authSlice";

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { status, token, error } = useSelector((state) => state.auth);
  const {
    register: field,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { email: "demo@pulseboard.dev", password: "password" },
  });

  useEffect(() => {
    if (token) navigate("/dashboard", { replace: true });
  }, [token, navigate]);
  const onSubmit = (values) => dispatch(login(values));

  return (
    <AuthLayout
      eyebrow="Welcome back"
      title="Your work, in focus."
      description="Sign in to your command center and pick up exactly where you left off."
    > 
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <Field    
          label="Email address"
          icon={<Mail size={17} />} 
          error={errors.email?.message} 
        >
          <input 
            {...field("email", { required: "Email is required" })}
            className="field-input"
            type="email"
            placeholder="example@company.com"
          />
        </Field>
        <Field   
          label="Password"
          icon={<LockKeyhole size={17} />}
          error={errors.password?.message}
        >
          <input
            {...field("password", {
              required: "Password is required",
              minLength: { value: 6, message: "Use at least 6 characters" },
            })}
            className="field-input"
            type="password"
            placeholder="••••••••"
          />
        </Field>
        <button
          disabled={status === "loading"}
          className="primary-button w-full"
          type="submit"
        >
          {status === "loading" ? "Opening workspace..." : "Sign in"}{" "}
          <ArrowRight size={18} />
        </button>
        {error && <p className="text-center text-xs text-coral">{error}</p>}
        {location.state?.from && (
          <p className="text-center text-xs text-coral">
            Please sign in to continue.
          </p>
        )}
      </form>
      <p className="mt-7 text-center text-sm text-ink/55">
        New to Pulseboard?{" "}
        <Link
          className="font-semibold text-ink underline decoration-coral underline-offset-4"
          to="/register"
        >
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
}

function Field({ label, icon, error, children }) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center gap-2 text-sm font-semibold">
        {icon}
        {label}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-coral">{error}</span>}
    </label>
  );
}

export function AuthLayout({ eyebrow, title, description, children }) {
  return (
    <main className="auth-shell">
      <section className="auth-panel">
        <div className="brand-mark">
          <span>
            <Sparkles size={17} />
          </span>{" "}
          pulseboard
        </div>
        <div className="mt-20 max-w-md">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="display-title mt-4">{title}</h1>
          <p className="mt-5 text-lg leading-8 text-ink/60">{description}</p>
        </div>
        <div className="mt-14">{children}</div>
      </section>
      <aside className="auth-art">
        <div className="art-copy">
          <p className="eyebrow text-mint">LIVE WORKSPACE</p>
          <p>
            Make the signal
            <br />
            <strong>impossible to miss.</strong>
          </p>
        </div>
        <div className="orbit-card">
          <span className="status-dot" /> All systems focused <b>98%</b>
        </div>
      </aside>
    </main>
  );
}
