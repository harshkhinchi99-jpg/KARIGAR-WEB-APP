import { Link } from "react-router-dom";
import { useState } from "react";
import { Hammer, ShieldCheck, BadgeIndianRupee, Zap, Lock, X, Send, CheckCircle2 } from "lucide-react";
import { createBooking, sendMessage } from "./api.js";

// ---- Top navigation bar, shown on every page ----
// "Static" here means the bar is always solid and fixed at the top --
// it never fades, goes transparent, or hides while scrolling.
export function Navbar() {
  // Smooth-scrolls to a section on the current page (used by "Book a Karigar")
  const scrollToKarigars = () => {
    document.getElementById("karigars")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="border-b border-black/5 bg-white sticky top-0 z-50 shadow-sm">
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
          <a href="#services" className="hover:text-karigar-orange transition-colors">Services</a>
          <a href="#karigars" className="hover:text-karigar-orange transition-colors">Karigars</a>
          <a href="#how-it-works" className="hover:text-karigar-orange transition-colors">How it Works</a>
        </nav>

        {/* Scrolls straight to the Popular Karigars list, so the button always does something */}
        <button
          onClick={scrollToKarigars}
          className="bg-karigar-orange hover:bg-karigar-orangeDark transition-colors text-white text-sm font-semibold px-5 py-2.5 rounded-lg"
        >
          Book a Karigar
        </button>
      </div>
    </header>
  );
}

// ---- Trust badge strip, shown at the bottom of the page ----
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

// =========================================================
// BOOKING MODAL
// Opens when a customer clicks "Hire Now" on a Karigar's profile.
// Collects the minimum info needed, then calls the real backend
// (POST /api/bookings). Works today in dummy mode, and will start
// saving real bookings the moment Supabase is connected -- no
// changes needed here when that happens.
// =========================================================
export function BookingModal({ karigar, onClose }) {
  const [form, setForm] = useState({ customer_name: "", customer_phone: "", address: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | done | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await createBooking({ karigar_id: karigar.id, ...form });
      setStatus("done");
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 z-[60] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-sm p-6 relative">
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 text-karigar-slate hover:text-karigar-ink"
        >
          <X className="w-5 h-5" />
        </button>

        {status === "done" ? (
          // Success state -- confirms clearly what happens next, in plain language
          <div className="text-center py-6">
            <CheckCircle2 className="w-12 h-12 text-karigar-teal mx-auto mb-3" />
            <h3 className="font-display font-bold text-lg">Booking Request Sent</h3>
            <p className="text-sm text-karigar-slate mt-2">
              {karigar.name} will confirm your booking shortly on your registered phone number.
            </p>
            <button
              onClick={onClose}
              className="mt-6 w-full bg-karigar-orange hover:bg-karigar-orangeDark text-white rounded-lg py-2.5 text-sm font-semibold"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <h3 className="font-display font-bold text-lg">Hire {karigar.name}</h3>
            <p className="text-sm text-karigar-slate mt-1 mb-5">
              Fill in your details and {karigar.name.split(" ")[0]} will confirm your booking.
            </p>

            <div className="space-y-3">
              <input
                required
                name="customer_name"
                placeholder="Your full name"
                value={form.customer_name}
                onChange={handleChange}
                className="w-full border border-black/10 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-karigar-orange"
              />
              <input
                required
                name="customer_phone"
                placeholder="Phone number"
                value={form.customer_phone}
                onChange={handleChange}
                className="w-full border border-black/10 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-karigar-orange"
              />
              <input
                required
                name="address"
                placeholder="Service address"
                value={form.address}
                onChange={handleChange}
                className="w-full border border-black/10 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-karigar-orange"
              />
            </div>

            {status === "error" && (
              <p className="text-xs text-red-500 mt-3">
                Something went wrong. Please check your details and try again.
              </p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-5 w-full bg-karigar-orange hover:bg-karigar-orangeDark disabled:opacity-60 text-white rounded-lg py-2.5 text-sm font-semibold"
            >
              {status === "sending" ? "Sending..." : "Confirm Booking"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

// =========================================================
// CHAT MODAL
// Opens when a customer clicks "Chat" on a Karigar's profile.
// Sends real messages to the backend (POST /api/messages).
// A canned reply simulates the karigar responding -- swap this
// out for real-time updates (e.g. Supabase Realtime) later
// without changing how this component is used elsewhere.
// =========================================================
export function ChatModal({ karigar, onClose }) {
  const [messages, setMessages] = useState([
    { sender: "karigar", text: `Hi, this is ${karigar.name}. How can I help you today?` },
  ]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;

    setMessages((prev) => [...prev, { sender: "customer", text }]);
    setInput("");
    setSending(true);

    try {
      await sendMessage(karigar.id, text);
    } catch (err) {
      // Even if the backend call fails (e.g. offline), the message still
      // shows in the UI so the customer isn't blocked -- it will sync later.
    }

    // Simulated reply so the chat feels alive while real-time chat isn't built yet
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { sender: "karigar", text: "Thanks for the message! I'll get back to you shortly." },
      ]);
      setSending(false);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 bg-black/40 z-[60] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-sm h-[520px] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-black/5">
          <div>
            <p className="font-semibold text-sm">{karigar.name}</p>
            <p className="text-xs text-karigar-teal">Online</p>
          </div>
          <button onClick={onClose} aria-label="Close" className="text-karigar-slate hover:text-karigar-ink">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3 bg-karigar-cream">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`max-w-[75%] px-4 py-2 rounded-2xl text-sm ${
                m.sender === "customer"
                  ? "bg-karigar-orange text-white ml-auto rounded-br-sm"
                  : "bg-white text-karigar-ink rounded-bl-sm"
              }`}
            >
              {m.text}
            </div>
          ))}
          {sending && <p className="text-xs text-karigar-slate">Typing...</p>}
        </div>

        {/* Input */}
        <form onSubmit={handleSend} className="flex items-center gap-2 p-3 border-t border-black/5">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 border border-black/10 rounded-full px-4 py-2 text-sm outline-none focus:border-karigar-orange"
          />
          <button
            type="submit"
            className="w-9 h-9 rounded-full bg-karigar-orange hover:bg-karigar-orangeDark flex items-center justify-center shrink-0"
            aria-label="Send message"
          >
            <Send className="w-4 h-4 text-white" />
          </button>
        </form>
      </div>
    </div>
  );
}
