import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Search, Star, MapPin, Zap, Wrench, Hammer, Paintbrush, Phone, MessageCircle } from "lucide-react";
import { getKarigars, getKarigarById } from "./api.js";

// Category icons mapped by profession name.
// Add a new profession here later and it automatically gets an icon.
const categoryIcons = {
  Electrician: Zap,
  Plumber: Wrench,
  Carpenter: Hammer,
  Painter: Paintbrush,
};

// =========================================================
// HOME PAGE
// Hero + search, service categories, and popular Karigars list.
// =========================================================
export function Home() {
  const [karigars, setKarigars] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch karigars from the backend once, when the page loads.
  // Falls back gracefully if the backend isn't running yet.
  useEffect(() => {
    getKarigars()
      .then(setKarigars)
      .catch(() => setKarigars([])) // backend not reachable -- fail quietly
      .finally(() => setLoading(false));
  }, []);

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

        {/* Search bar */}
        <div className="mt-8 max-w-xl mx-auto flex items-center gap-2 bg-white rounded-xl border border-black/10 shadow-sm px-4 py-3">
          <Search className="w-5 h-5 text-karigar-slate shrink-0" />
          <input
            type="text"
            placeholder="Find a Karigar or Service..."
            className="w-full outline-none text-sm bg-transparent"
          />
          <button className="bg-karigar-orange hover:bg-karigar-orangeDark transition-colors text-white text-sm font-semibold px-5 py-2 rounded-lg shrink-0">
            Search
          </button>
        </div>
      </section>

      {/* ---- Service Categories ---- */}
      <section id="services" className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="font-display text-2xl font-semibold mb-6">Our Services</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(categoryIcons).map(([name, Icon]) => (
            <div
              key={name}
              className="bg-white border border-black/5 rounded-xl p-6 flex flex-col items-center gap-3 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <span className="w-12 h-12 rounded-full bg-karigar-orange/10 flex items-center justify-center">
                <Icon className="w-6 h-6 text-karigar-orange" />
              </span>
              <p className="font-medium text-sm">{name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---- Popular Karigars ---- */}
      <section id="karigars" className="max-w-6xl mx-auto px-6 pb-20">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-semibold">Popular Karigars</h2>
          <a href="#" className="text-sm font-medium text-karigar-orange">View All</a>
        </div>

        {loading && <p className="text-karigar-slate text-sm">Loading karigars...</p>}

        {!loading && karigars.length === 0 && (
          <p className="text-karigar-slate text-sm">
            Backend abhi connect nahi hai — "npm run dev" backend folder mein chalao dummy data dekhne ke liye.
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
                <img
                  src={k.photo_url}
                  alt={k.name}
                  className="w-14 h-14 rounded-full object-cover"
                />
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
    </>
  );
}

// =========================================================
// KARIGAR PROFILE PAGE
// Detailed view of a single Karigar, with Hire/Chat/Call actions.
// =========================================================
export function KarigarProfile() {
  const { id } = useParams();
  const [karigar, setKarigar] = useState(null);

  useEffect(() => {
    getKarigarById(id).then(setKarigar).catch(() => setKarigar(null));
  }, [id]);

  if (!karigar) {
    return <p className="text-center py-20 text-karigar-slate">Loading profile...</p>;
  }

  return (
    <section className="max-w-3xl mx-auto px-6 py-12">
      <div className="bg-white border border-black/5 rounded-2xl p-8">
        <div className="flex items-center gap-4">
          <img
            src={karigar.photo_url}
            alt={karigar.name}
            className="w-20 h-20 rounded-full object-cover"
          />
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

        {/* Action buttons */}
        <div className="flex gap-3 mt-10">
          <button className="flex-1 flex items-center justify-center gap-2 border border-black/10 rounded-lg py-3 text-sm font-semibold hover:bg-karigar-cream transition-colors">
            <MessageCircle className="w-4 h-4" /> Chat
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 border border-black/10 rounded-lg py-3 text-sm font-semibold hover:bg-karigar-cream transition-colors">
            <Phone className="w-4 h-4" /> Call
          </button>
          <button className="flex-1 bg-karigar-orange hover:bg-karigar-orangeDark transition-colors text-white rounded-lg py-3 text-sm font-semibold">
            Hire Now
          </button>
        </div>
      </div>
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
