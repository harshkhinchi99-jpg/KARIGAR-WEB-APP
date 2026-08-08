import { useEffect, useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Search, Star, MapPin, Zap, Wrench, Hammer, Paintbrush,
  Phone, MessageCircle, ArrowLeft, ClipboardList, UserCheck, PartyPopper,
} from "lucide-react";
import { getKarigars, getKarigarById, getServices } from "./api.js";
import { BookingModal, ChatModal } from "./components.jsx";

// Category icons mapped by profession name.
const categoryIcons = {
  Electrician: Zap,
  Plumber: Wrench,
  Carpenter: Hammer,
  Painter: Paintbrush,
};

// The 3-step process shown in the "How it Works" section.
const steps = [
  {
    icon: Search,
    title: "Search a Karigar",
    text: "Tell us what you need done -- electrical, plumbing, carpentry, or painting.",
  },
  {
    icon: UserCheck,
    title: "Chat & Confirm",
    text: "Chat directly with a verified Karigar, agree on price and timing, then hire.",
  },
  {
    icon: PartyPopper,
    title: "Job Done",
    text: "Your Karigar arrives on time and completes the job -- pay securely once you're happy.",
  },
];

// =========================================================
// HOME PAGE
// =========================================================
export function Home() {
  const [karigars, setKarigars] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search bar state
  const [query, setQuery] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const karigarsSectionRef = useRef(null);

  useEffect(() => {
    getKarigars()
      .then(setKarigars)
      .catch(() => setKarigars([]))
      .finally(() => setLoading(false));

    getServices()
      .then(setServices)
      .catch(() => setServices(Object.keys(categoryIcons).map((name, id) => ({ id, name }))));
  }, []);

  // Suggestions shown under the search bar -- filters services as the customer types
  const suggestions = services.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase())
  );

  // When a customer picks a suggestion (or presses Search), filter karigars
  // by that profession and scroll them into view.
  const runSearch = async (profession) => {
    setQuery(profession || query);
    setDropdownOpen(false);
    setLoading(true);
    try {
      const results = await getKarigars(profession || query);
      setKarigars(results);
    } catch {
      setKarigars([]);
    } finally {
      setLoading(false);
      karigarsSectionRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* ---- Hero Section ---- */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-20 text-center">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-karigar-ink leading-tight">
          Har Kaam ke liye, <span className="text-karigar-orange">Apna Karigar</span>
        </h1>
        <p className="text-karigar-slate mt-4 max-w-xl mx-auto">
          Verified electricians, plumbers, carpenters and painters — booked in minutes,
          trusted by thousands of happy customers.
        </p>

        {/* Search bar with a dropdown of matching services -- closes on blur,
            with a short delay so a click on a suggestion registers first. */}
        <div className="mt-8 max-w-xl mx-auto relative">
          <div className="flex items-center gap-2 bg-white rounded-xl border border-black/10 shadow-sm px-4 py-3">
            <Search className="w-5 h-5 text-karigar-slate shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setDropdownOpen(true); }}
              onFocus={() => setDropdownOpen(true)}
              onBlur={() => setTimeout(() => setDropdownOpen(false), 150)}
              onKeyDown={(e) => e.key === "Enter" && runSearch()}
              placeholder="Find a Karigar or Service..."
              className="w-full outline-none text-sm bg-transparent"
            />
            <button
              onClick={() => runSearch()}
              className="bg-karigar-orange hover:bg-karigar-orangeDark transition-colors text-white text-sm font-semibold px-5 py-2 rounded-lg shrink-0"
            >
              Search
            </button>
          </div>

          {/* Dropdown: shows every available service, filtered live by what's typed */}
          {dropdownOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-black/10 rounded-xl shadow-lg overflow-hidden z-40 text-left">
              {suggestions.length === 0 ? (
                <p className="px-4 py-3 text-sm text-karigar-slate">No matching service found.</p>
              ) : (
                suggestions.map((s) => {
                  const Icon = categoryIcons[s.name] || Search;
                  return (
                    <button
                      key={s.id}
                      onMouseDown={() => runSearch(s.name)}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-karigar-cream text-sm text-left"
                    >
                      <Icon className="w-4 h-4 text-karigar-orange shrink-0" />
                      {s.name}
                    </button>
                  );
                })
              )}
            </div>
          )}
        </div>
      </section>

      {/* ---- Service Categories ---- */}
      {/* scroll-mt-20 keeps the sticky navbar from covering the section title when linked to */}
      <section id="services" className="max-w-6xl mx-auto px-6 pb-20 scroll-mt-20">
        <h2 className="font-display text-2xl font-semibold mb-6">Our Services</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(categoryIcons).map(([name, Icon]) => (
            <button
              key={name}
              onClick={() => runSearch(name)}
              className="bg-white border border-black/5 rounded-xl p-6 flex flex-col items-center gap-3 hover:shadow-md hover:-translate-y-0.5 transition-all"
            >
              <span className="w-12 h-12 rounded-full bg-karigar-orange/10 flex items-center justify-center">
                <Icon className="w-6 h-6 text-karigar-orange" />
              </span>
              <p className="font-medium text-sm">{name}</p>
            </button>
          ))}
        </div>
      </section>

      {/* ---- Popular Karigars ---- */}
      <section
        id="karigars"
        ref={karigarsSectionRef}
        className="max-w-6xl mx-auto px-6 pb-20 scroll-mt-20"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-semibold">
            {query ? `Karigars for "${query}"` : "Popular Karigars"}
          </h2>
          {query && (
            <button
              onClick={() => runSearch("")}
              className="text-sm font-medium text-karigar-orange"
            >
              Clear filter
            </button>
          )}
        </div>

        {loading && <p className="text-karigar-slate text-sm">Loading karigars...</p>}

        {!loading && karigars.length === 0 && (
          <p className="text-karigar-slate text-sm">
            No karigars found for this search. Try a different service.
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {karigars.map((k) => (
            <Link
              to={`/karigar/${k.id}`}
              key={k.id}
              className="bg-white border border-black/5 rounded-xl p-5 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-3">
                <img src={k.photo_url} alt={k.name} className="w-14 h-14 rounded-full object-cover" />
                <div>
                  <p className="font-semibold text-sm">{k.name}</p>
                  <p className="text-xs text-karigar-slate">{k.profession}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 mt-4 text-xs text-karigar-slate">
                <span className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-karigar-orange fill-karigar-orange" />
                  {k.rating}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {k.distance_km} km away
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ---- How it Works ---- */}
      <section id="how-it-works" className="bg-white border-y border-black/5 py-20 scroll-mt-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="font-display text-2xl font-semibold text-center mb-12">How it Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <div key={title} className="text-center">
                <div className="w-14 h-14 rounded-full bg-karigar-orange/10 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-karigar-orange" />
                </div>
                <p className="font-display font-semibold mb-2">{i + 1}. {title}</p>
                <p className="text-sm text-karigar-slate max-w-xs mx-auto">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// =========================================================
// KARIGAR PROFILE PAGE
// =========================================================
export function KarigarProfile() {
  const { id } = useParams();
  const [karigar, setKarigar] = useState(null);
  const [showBooking, setShowBooking] = useState(false);
  const [showChat, setShowChat] = useState(false);

  useEffect(() => {
    getKarigarById(id).then(setKarigar).catch(() => setKarigar(null));
  }, [id]);

  if (!karigar) {
    return <p className="text-center py-20 text-karigar-slate">Loading profile...</p>;
  }

  return (
    <section className="max-w-3xl mx-auto px-6 py-12">
      {/* Back navigation -- always lets the customer return to browsing */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-karigar-slate hover:text-karigar-ink mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Karigars
      </Link>

      <div className="bg-white border border-black/5 rounded-2xl p-8">
        <div className="flex items-center gap-4">
          <img src={karigar.photo_url} alt={karigar.name} className="w-20 h-20 rounded-full object-cover" />
          <div>
            <h1 className="font-display text-2xl font-bold">{karigar.name}</h1>
            <p className="text-karigar-slate text-sm">{karigar.profession}</p>
            {karigar.top_rated && (
              <span className="inline-block mt-1 text-xs font-semibold text-karigar-orange bg-karigar-orange/10 px-2 py-0.5 rounded">
                Top Rated
              </span>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-8 text-center">
          <Stat label="Jobs Completed" value={`${karigar.jobs_completed}+`} />
          <Stat label="Years Experience" value={karigar.experience_years} />
          <Stat label="Happy Clients" value={`${karigar.happy_clients_pct}%`} />
        </div>

        {/* Skills */}
        <div className="mt-8">
          <h3 className="font-display font-semibold mb-3">Skills</h3>
          <div className="flex flex-wrap gap-2">
            {karigar.skills.map((skill) => (
              <span
                key={skill}
                className="text-xs font-medium bg-karigar-cream border border-black/10 px-3 py-1.5 rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Action buttons -- all three are now fully functional */}
        <div className="flex gap-3 mt-10">
          <button
            onClick={() => setShowChat(true)}
            className="flex-1 flex items-center justify-center gap-2 border border-black/10 rounded-lg py-3 text-sm font-semibold hover:bg-karigar-cream transition-colors"
          >
            <MessageCircle className="w-4 h-4" /> Chat
          </button>

          {/* tel: link opens the phone's native dialer with the karigar's number pre-filled */}
          <a
            href={`tel:${karigar.phone}`}
            className="flex-1 flex items-center justify-center gap-2 border border-black/10 rounded-lg py-3 text-sm font-semibold hover:bg-karigar-cream transition-colors"
          >
            <Phone className="w-4 h-4" /> Call
          </a>

          <button
            onClick={() => setShowBooking(true)}
            className="flex-1 bg-karigar-orange hover:bg-karigar-orangeDark transition-colors text-white rounded-lg py-3 text-sm font-semibold"
          >
            Hire Now
          </button>
        </div>
      </div>

      {showBooking && <BookingModal karigar={karigar} onClose={() => setShowBooking(false)} />}
      {showChat && <ChatModal karigar={karigar} onClose={() => setShowChat(false)} />}
    </section>
  );
}

// Small helper component for the stats row above
function Stat({ label, value }) {
  return (
    <div>
      <p className="font-display text-xl font-bold text-karigar-ink">{value}</p>
      <p className="text-xs text-karigar-slate mt-1">{label}</p>
    </div>
  );
}
