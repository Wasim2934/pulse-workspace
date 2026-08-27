import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, LockKeyhole, Mail, UserRound } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { register as registerUser } from "../features/auth/authSlice";
import { AuthLayout } from "./LoginPage";

export default function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status, token, error } = useSelector((state) => state.auth);
  const {
    register: field,
    handleSubmit,
    formState: { errors },
  } = useForm();
  useEffect(() => {
    if (token) navigate("/dashboard", { replace: true });
  }, [token, navigate]);
  return (
    <AuthLayout
      eyebrow="Start clearly"
      title="A calmer way to move forward."
      description="Bring your priorities, people, and progress into one considered workspace."
    >
      <form
        onSubmit={handleSubmit((values) => dispatch(registerUser(values)))}
        className="space-y-5"
      >
        <Field
          label="Your name"
          icon={<UserRound size={17} />}
          error={errors.name?.message}
        >
          <input
            {...field("name", { required: "Name is required" })}
            className="field-input"
            placeholder="Enter your name..."
          />
        </Field>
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
          label="Create password"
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
          {status === "loading" ? "Creating workspace..." : "Create workspace"}{" "}
          <ArrowRight size={18} />
        </button>
      </form>
      {error && <p className="mt-4 text-center text-xs text-coral">{error}</p>}
      <p className="mt-7 text-center text-sm text-ink/55">
        Already have an account?{" "}
        <Link
          className="font-semibold text-ink underline decoration-coral underline-offset-4"
          to="/login"
        >
          Sign in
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
