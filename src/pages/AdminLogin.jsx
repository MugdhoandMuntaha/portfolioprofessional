import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signIn, signUp, getSession } from "../utils/supabaseClient";
import { Mail, Lock, Loader2, ArrowRight, ArrowLeft, Eye, EyeOff } from "lucide-react";
import Logo from "../components/ui/Logo";
import Toast from "../components/ui/Toast";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getSession().then((session) => {
      if (session) {
        navigate("/admin");
      }
    });
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setToast({ message: "Please fill in all fields", type: "error" });
      return;
    }

    setLoading(true);
    try {
      if (isSignUp) {
        await signUp(email, password);
        setToast({
          message: "Registration successful! You can now log in.",
          type: "success",
        });
        setIsSignUp(false);
      } else {
        await signIn(email, password);
        setToast({ message: "Welcome back!", type: "success" });
        setTimeout(() => navigate("/admin"), 800);
      }
    } catch (err) {
      setToast({ message: err.message || "Authentication failed", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-view min-h-screen bg-black text-white flex flex-col justify-between relative overflow-hidden">
      {/* Ambient radial glow matching Gleamy Loading Page */}
      <div className="absolute inset-0 gleamy-radial-glow pointer-events-none" />

      {/* Giant faint outlined watermark letter */}
      <span
        aria-hidden="true"
        className="hidden sm:block pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-heading lowercase text-[420px] lg:text-[580px] leading-none text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.11)]"
      >
        j
      </span>

      {/* Top minimal bar */}
      <header className="relative z-10 max-w-[1680px] w-full mx-auto px-6 sm:px-10 py-6 flex items-center justify-between">
        <Link to="/" className="cursor-pointer" aria-label="Back to portfolio">
          <Logo />
        </Link>
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-label text-xs uppercase tracking-[0.12em] text-[#cbcbcb] hover:text-[#ff7e21] transition-colors"
        >
          <ArrowLeft size={14} className="text-[#ff7e21]" />
          <span>Back to Site</span>
        </Link>
      </header>

      {/* Centered Editorial Auth Panel */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-md bg-[#080808]/95 border border-white/15 p-8 sm:p-10 backdrop-blur-xl">
          {/* Eyebrow + Title */}
          <div className="mb-9">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff7e21]" />
              <span className="font-label text-[11px] uppercase tracking-[0.16em] text-[#ff7e21]">
                Studio CMS
              </span>
            </div>
            <h1 className="font-heading font-normal uppercase text-2xl sm:text-3xl tracking-[0.04em] text-white">
              {isSignUp ? "Create Admin" : "Admin Portal"}
            </h1>
            <span aria-hidden="true" className="mt-3 block h-[1px] w-[52px] bg-white/70" />
            <p className="font-sans text-xs sm:text-sm text-[#cbcbcb] mt-4">
              {isSignUp
                ? "Register administrator credentials for portfolio management."
                : "Sign in to manage projects, skills, research, and messages."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-7">
            <div>
              <label
                htmlFor="admin-email"
                className="block font-label text-[11px] uppercase tracking-[0.14em] text-[#7e7e7e] mb-2"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail
                  size={15}
                  className="absolute left-0 top-1/2 -translate-y-1/2 text-[#7e7e7e]"
                />
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@junaidxyz.tech"
                  className="w-full pl-6 pr-2 py-3 bg-transparent border-b border-white/25 focus:border-[#ff7e21] text-sm text-white placeholder-white/25 outline-none transition-colors"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block font-label text-[11px] uppercase tracking-[0.14em] text-[#7e7e7e] mb-2"
              >
                Password
              </label>
              <div className="relative">
                <Lock
                  size={15}
                  className="absolute left-0 top-1/2 -translate-y-1/2 text-[#7e7e7e]"
                />
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete={isSignUp ? "new-password" : "current-password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-6 pr-9 py-3 bg-transparent border-b border-white/25 focus:border-[#ff7e21] text-sm text-white placeholder-white/25 outline-none transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-0 top-1/2 -translate-y-1/2 p-1.5 text-[#7e7e7e] hover:text-[#ff7e21] transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 bg-[#ff7e21] text-black hover:bg-white font-label text-xs uppercase tracking-[0.14em] font-medium transition-colors cursor-pointer disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <span>{isSignUp ? "Register Account" : "Sign In"}</span>
                  <ArrowRight size={15} />
                </>
              )}
            </button>
          </form>

          <div className="mt-7 pt-6 border-t border-white/10 text-center">
            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="font-label text-xs uppercase tracking-[0.1em] text-[#cbcbcb] hover:text-[#ff7e21] transition-colors cursor-pointer"
            >
              {isSignUp
                ? "Already registered? Sign In"
                : "Need access? Create Admin Account"}
            </button>
          </div>
        </div>
      </main>

      <footer className="relative z-10 px-6 sm:px-10 py-5 text-center font-label text-[10px] uppercase tracking-[0.14em] text-[#7e7e7e]">
        © {new Date().getFullYear()} Shah Md Al Junaid — Protected Administration
      </footer>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
