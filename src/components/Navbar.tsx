import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";
import { useState } from "react";
import { COLLEGE_NAME } from "@/lib/data";

const NAV_ITEMS = [
  { to: "/", label: "Home" },
  { to: "/register", label: "Register" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b glass">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 font-bold text-base tracking-tight">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl hero-gradient text-primary-foreground text-sm font-extrabold shadow-md">
            <Sparkles className="h-4 w-4" />
          </span>
          <div className="hidden sm:block leading-tight">
            <span className="text-sm font-bold">CMR CET</span>
            <span className="block text-[10px] text-muted-foreground font-medium tracking-wide">Event Portal</span>
          </div>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-0.5">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                location.pathname === item.to
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              }`}
            >
              {item.label}
              {location.pathname === item.to && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute inset-x-2 -bottom-[13px] h-0.5 rounded-full hero-gradient"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </div>

        {/* Status badge */}
        <div className="hidden md:flex items-center gap-2 text-xs font-medium">
          <span className="flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1.5 text-success border border-success/20">
            <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
            Status: OK
          </span>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden border-t glass px-4 py-3 space-y-1"
        >
          <p className="text-xs font-semibold text-muted-foreground px-3 py-1 uppercase tracking-wider">{COLLEGE_NAME}</p>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                location.pathname === item.to
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2 px-3">
            <span className="flex items-center gap-1.5 text-xs text-success font-medium">
              <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
              Status: OK
            </span>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
