import { useState, useEffect } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { supabase, signOut, getSession } from "../utils/supabaseClient";
import {
  User,
  Briefcase,
  Sliders,
  FolderKanban,
  Mail,
  LogOut,
  ExternalLink,
  Menu,
  X,
  BookOpen,
  CreditCard,
  ShoppingBag,
} from "lucide-react";
import Logo from "../components/ui/Logo";

const menuItems = [
  { path: "/admin/personal", index: "01", label: "Personal Info", icon: User },
  { path: "/admin/projects", index: "02", label: "Projects", icon: FolderKanban },
  { path: "/admin/apps", index: "03", label: "App Store", icon: ShoppingBag },
  { path: "/admin/skills", index: "04", label: "Skills & Stack", icon: Sliders },
  { path: "/admin/experiences", index: "05", label: "Experiences", icon: Briefcase },
  { path: "/admin/publications", index: "06", label: "Publications", icon: BookOpen },
  { path: "/admin/vid", index: "07", label: "ID Card Manager", icon: CreditCard },
  { path: "/admin/messages", index: "08", label: "Messages", icon: Mail },
];

export default function AdminLayout() {
  const [session, setSession] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const checkInitialSession = async () => {
      try {
        const activeSession = await getSession();
        if (activeSession) {
          setSession(activeSession);
        } else {
          navigate("/admin/login");
        }
      } catch (err) {
        console.error("Auth check error:", err);
        navigate("/admin/login");
      } finally {
        setCheckingAuth(false);
      }
    };

    checkInitialSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (nextSession) {
        setSession(nextSession);
      } else {
        setSession(null);
        navigate("/admin/login");
      }
      setCheckingAuth(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [navigate]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape" && sidebarOpen) setSidebarOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [sidebarOpen]);

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate("/admin/login");
    } catch (err) {
      console.error("Sign out failed", err);
    }
  };

  if (checkingAuth) {
    return (
      <div className="admin-view min-h-screen bg-black flex flex-col items-center justify-center text-white">
        <div className="w-8 h-8 border-2 border-[#ff7e21] border-t-transparent rounded-full animate-spin mb-4" />
        <p className="font-label text-xs uppercase tracking-[0.14em] text-[#cbcbcb]">
          Authenticating Session...
        </p>
      </div>
    );
  }

  if (!session) return null;

  const activeItem =
    menuItems.find((i) => i.path === location.pathname) || menuItems[0];

  const renderNavLinks = (onSelect) => (
    <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto" aria-label="Admin navigation">
      {menuItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            onClick={onSelect}
            className={`group relative flex items-center gap-3 px-4 py-3 text-xs font-label uppercase tracking-[0.1em] transition-colors border-l-2 ${
              isActive
                ? "border-[#ff7e21] bg-[#ff7e21]/10 text-white"
                : "border-transparent text-[#9a9a9a] hover:text-white hover:bg-white/[0.03]"
            }`}
          >
            <span
              className={`text-[10px] font-mono ${
                isActive ? "text-[#ff7e21]" : "text-[#555555] group-hover:text-[#ff7e21]"
              }`}
            >
              {item.index}
            </span>
            <Icon size={15} className={isActive ? "text-[#ff7e21]" : "text-[#7e7e7e] group-hover:text-white"} />
            <span className="truncate">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="admin-view min-h-screen bg-black text-white flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-68 bg-[#080808] border-r border-white/10 shrink-0">
        <div className="h-20 flex flex-col justify-center px-6 border-b border-white/10">
          <div className="flex items-baseline gap-2">
            <Logo className="!text-[1.6rem]" />
            <span className="font-label text-[9px] uppercase tracking-[0.18em] text-[#ff7e21]">
              CMS
            </span>
          </div>
        </div>

        {renderNavLinks()}

        <div className="p-4 border-t border-white/10 space-y-1">
          <Link
            to="/"
            target="_blank"
            className="flex items-center justify-between px-4 py-2.5 font-label text-[11px] uppercase tracking-[0.1em] text-[#cbcbcb] hover:text-[#ff7e21] hover:bg-white/[0.03] transition-colors"
          >
            <span className="flex items-center gap-2.5">
              <ExternalLink size={14} className="text-[#ff7e21]" />
              View Live Site
            </span>
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="w-full flex items-center gap-2.5 px-4 py-2.5 font-label text-[11px] uppercase tracking-[0.1em] text-red-400 hover:text-red-300 hover:bg-red-500/5 transition-colors cursor-pointer"
          >
            <LogOut size={14} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative flex flex-col w-72 max-w-[85vw] bg-[#080808] border-r border-white/15">
            <div className="h-20 flex items-center justify-between px-6 border-b border-white/10">
              <div className="flex items-baseline gap-2">
                <Logo className="!text-[1.5rem]" />
                <span className="font-label text-[9px] uppercase tracking-[0.18em] text-[#ff7e21]">
                  CMS
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close sidebar"
                className="p-2 text-[#cbcbcb] hover:text-[#ff7e21] cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {renderNavLinks(() => setSidebarOpen(false))}

            <div className="p-4 border-t border-white/10 space-y-1">
              <Link
                to="/"
                target="_blank"
                className="flex items-center gap-2.5 px-4 py-2.5 font-label text-[11px] uppercase tracking-[0.1em] text-[#cbcbcb] hover:text-[#ff7e21]"
              >
                <ExternalLink size={14} className="text-[#ff7e21]" />
                View Live Site
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="w-full flex items-center gap-2.5 px-4 py-2.5 font-label text-[11px] uppercase tracking-[0.1em] text-red-400 hover:text-red-300 cursor-pointer"
              >
                <LogOut size={14} />
                Sign Out
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-black relative">
        {/* Topbar */}
        <header className="h-20 bg-[#050505] border-b border-white/10 flex items-center justify-between px-6 lg:px-10 sticky top-0 z-25">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2 border border-white/15 text-white hover:border-[#ff7e21] hover:text-[#ff7e21] transition-colors cursor-pointer"
            >
              <Menu size={18} />
            </button>
            <div>
              <p className="font-label text-[10px] uppercase tracking-[0.16em] text-[#ff7e21]">
                Section {activeItem?.index || "01"}
              </p>
              <h2 className="font-heading font-normal uppercase text-lg sm:text-xl tracking-[0.04em] text-white leading-tight">
                {activeItem?.label || "Dashboard"}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              to="/"
              target="_blank"
              className="hidden md:inline-flex items-center gap-2 font-label text-[11px] uppercase tracking-[0.1em] px-3.5 py-1.5 border border-white/15 text-[#cbcbcb] hover:border-[#ff7e21] hover:text-[#ff7e21] transition-colors"
            >
              <ExternalLink size={12} className="text-[#ff7e21]" />
              Live Site
            </Link>
            <span className="hidden sm:inline-flex items-center gap-2 font-label text-[11px] uppercase tracking-[0.1em] text-[#cbcbcb] px-3.5 py-1.5 border border-white/15 bg-white/[0.02]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff7e21]" />
              {session.user?.email || "Administrator"}
            </span>
          </div>
        </header>

        {/* Outlet */}
        <main className="flex-1 overflow-y-auto p-6 lg:p-10 bg-black">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
