import { Link } from "react-router-dom";
import { Hammer, ShieldCheck, BadgeIndianRupee, Zap, Lock } from "lucide-react";

// ---- Top navigation bar, shown on every page ----
export function Navbar() {
  return (
    <header className="border-b border-black/5 bg-white/80 backdrop-blur sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="w-9 h-9 rounded-lg bg-karigar-orange flex items-center justify-center">
            <Hammer className="w-5 h-5 text-white" />
          </span>
          <div className="leading-tight">
            <p className="font-display font-bold text-lg text-karigar-ink">Karigar</p>
            <p className="text-[11px] text-karigar-slate -mt-1">Har Kaam ke liye, Apna Karigar</p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-karigar-ink/80">
          <a href="#services">Services</a>
          <a href="#karigars">Karigars</a>
          <a href="#how-it-works">How it Works</a>
        </nav>

        <button className="bg-karigar-orange hover:bg-karigar-orangeDark transition-colors text-white text-sm font-semibold px-5 py-2.5 rounded-lg">
          Book a Karigar
        </button>
      </div>
    </header>
  );
}

// ---- Trust badge strip, shown at the bottom of the page ----
// These four badges come directly from the original design document.
const trustBadges = [
  { icon: ShieldCheck, label: "Verified Professionals" },
  { icon: BadgeIndianRupee, label: "Best Price Guarantee" },
  { icon: Zap, label: "Quick On-Time Booking" },
  { icon: Lock, label: "Secure Wallet & Pay" },
];

export function Footer() {
  return (
    <footer className="bg-karigar-ink text-white mt-24">
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
        {trustBadges.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-3">
            <Icon className="w-5 h-5 text-karigar-orange shrink-0" />
            <span className="text-sm text-white/80">{label}</span>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Karigar. All rights reserved.
      </div>
    </footer>
  );
}
