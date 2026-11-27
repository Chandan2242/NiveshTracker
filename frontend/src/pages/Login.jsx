
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import api from "../services/api";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const { data } = await api.post("/auth/login", {
        email: form.email.trim(),
        password: form.password,
      });

      // Validate login response
      if (!data.token || !data.user || !data.user.role) {
        throw new Error("Invalid login response from server.");
      }

      // Clear previous login data
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      sessionStorage.removeItem("token");
      sessionStorage.removeItem("user");

      // Remember me controls storage duration
      const storage = form.remember
        ? localStorage
        : sessionStorage;

      storage.setItem("token", data.token);
      storage.setItem("user", JSON.stringify(data.user));

      // Redirect according to database role
      if (data.user.role === "admin") {
        navigate("/admin", { replace: true });

      } else if (data.user.role === "client") {
        const redirectTo = location.state?.from;

        if (redirectTo === "/investment-request") {
          navigate("/investment-request", { replace: true });
        } else {
          navigate("/", { replace: true });
        }

      } else if (data.user.role === "advisor") {
        navigate("/advisor/dashboard", { replace: true });

      } else {
        throw new Error("Your account role is not recognized.");
      }

    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Unable to login. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f3faf6] px-4 py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">

        {/* LEFT SIDE */}
        <div className="hidden flex-col justify-between bg-[#244F59] p-10 text-white md:flex">
          <Link to="/" className="text-2xl font-bold">
            NiveshTrack<span className="text-[#9CC4CC]">.</span>
          </Link>

          <div>
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-3xl">
              ₹
            </div>

            <h2 className="text-4xl font-bold leading-tight">
              Your financial future starts here.
            </h2>

            <p className="mt-5 leading-7 text-[#D6E7EA]">
              Access your financial dashboard, track your investments
              and stay connected with your financial advisor.
            </p>
          </div>

          <p className="text-sm text-[#B9D5DA]">
            Plan smarter. Grow confidently.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="p-6 sm:p-10 md:p-12">

          <Link
            to="/"
            className="text-xl font-bold text-[#3D7A89] md:hidden"
          >
            NiveshTrack.
          </Link>

          <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-[#3D7A89]">
            Welcome back
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Sign in to your account
          </h1>

          <p className="mt-3 text-sm text-slate-500">
            Enter your details to continue to your dashboard.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">

            {/* EMAIL */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Email address
              </label>

              <input
                type="email"
                autoComplete="email"
                required
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-[#3D7A89] focus:ring-2 focus:ring-[#3D7A89]/15"
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Password
              </label>

              <div className="flex rounded-xl border border-slate-200 transition focus-within:border-[#3D7A89] focus-within:ring-2 focus-within:ring-[#3D7A89]/15">

                <input
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  placeholder="Enter your password"
                  className="min-w-0 flex-1 rounded-xl px-4 py-3 outline-none"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="px-4 text-sm font-medium text-[#3D7A89] transition hover:text-[#315F6A]"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>

              </div>
            </div>

            {/* REMEMBER ME */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-sm">

              <label className="flex items-center gap-2 text-slate-600">
                <input
                  type="checkbox"
                  checked={form.remember}
                  onChange={(e) =>
                    setForm({ ...form, remember: e.target.checked })
                  }
                  className="accent-[#3D7A89]"
                />
                Remember me
              </label>

              <Link
                to="/forgot-password"
                className="font-semibold text-[#3D7A89] transition hover:text-[#315F6A] hover:underline"
              >
                Forgot password?
              </Link>

            </div>

            {/* ERROR */}
            {error && (
              <p
                role="alert"
                className="text-sm font-medium text-red-600"
              >
                {error}
              </p>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#3D7A89] py-3.5 font-semibold text-white transition hover:bg-[#315F6A] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>

          </form>

          <p className="mt-7 text-center text-sm text-slate-600">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="font-semibold text-[#3D7A89] transition hover:text-[#315F6A] hover:underline"
            >
              Create account
            </Link>
          </p>

          <p className="mt-8 text-center text-xs leading-5 text-slate-400">
            Protect your account. Never share your password or OTP with anyone.
          </p>

        </div>
      </div>
    </div>
  );
}
