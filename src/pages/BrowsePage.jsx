import { useState, useMemo, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { MOCK_PROVIDERS, MOCK_CATEGORIES } from "../data/mockData";
import { C, F } from "../styles/theme";

export default function BrowsePage({ isLoggedIn, logout, currentUser }) {
  const [search, setSearch] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [ratingFilter, setRatingFilter] = useState(0);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [sortBy, setSortBy] = useState("rating");
  const [viewMode, setViewMode] = useState("grid");

  const navigate = useNavigate();
  const location = useLocation();

  // ── DEEP LINKING ──
  // Parse query parameters on load (e.g., ?q=plumber or ?category=Plumbing)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get("q");
    const cat = params.get("category");

    if (q) setSearch(decodeURIComponent(q));
    if (cat) setSelectedCategory(decodeURIComponent(cat));
  }, [location.search]);

  const LOCATIONS = ["Tiaret Centre", "Hay Salam", "Hay Khaled", "Centre Ville", "Hay Douar", "Hay Bamaarouf", "Sougueur", "Frenda", "Ksar Chellala"];

  const resetFilters = () => {
    setSearch("");
    setLocationFilter("");
    setSelectedCategory("All");
    setRatingFilter(0);
    setMinPrice("");
    setMaxPrice("");
    setVerifiedOnly(false);
    setOnlyAvailable(false);
    setSortBy("rating");
  };

  const filtered = useMemo(() => {
    return MOCK_PROVIDERS.filter(w => {
      const q = search.toLowerCase();
      const matchSearch = !q ||
        w.name.toLowerCase().includes(q) ||
        w.profession.toLowerCase().includes(q) ||
        w.location.toLowerCase().includes(q) ||
        w.skills.some(s => s.toLowerCase().includes(q));
      
      const matchCategory = selectedCategory === "All" || w.category === selectedCategory || w.profession.toLowerCase().includes(selectedCategory.toLowerCase());
      const matchLocation = !locationFilter || w.location.toLowerCase().includes(locationFilter.toLowerCase());
      const matchRating = w.rating >= ratingFilter;
      const matchVerified = verifiedOnly ? w.verified : true;
      const matchAvailable = onlyAvailable ? w.available : true;
      
      const providerPrice = parseInt(w.hourlyRate);
      const matchMin = !minPrice || providerPrice >= parseInt(minPrice);
      const matchMax = !maxPrice || providerPrice <= parseInt(maxPrice);
      
      return matchSearch && matchCategory && matchLocation && matchRating && matchVerified && matchAvailable && matchMin && matchMax;
    });
  }, [search, selectedCategory, locationFilter, ratingFilter, verifiedOnly, onlyAvailable, minPrice, maxPrice]);

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      if (sortBy === "rating")     return b.rating - a.rating;
      if (sortBy === "reviews")    return b.reviewsCount - a.reviewsCount;
      if (sortBy === "available")  return b.available - a.available;
      if (sortBy === "price_asc")  return parseInt(a.hourlyRate) - parseInt(b.hourlyRate);
      if (sortBy === "price_desc") return parseInt(b.hourlyRate) - parseInt(a.hourlyRate);
      if (sortBy === "name")       return a.name.localeCompare(b.name);
      return 0;
    });
  }, [filtered, sortBy]);

  const activeFiltersCount = [
    selectedCategory !== "All",
    locationFilter,
    ratingFilter > 0,
    minPrice,
    maxPrice,
    verifiedOnly,
    onlyAvailable,
  ].filter(Boolean).length;

  return (
    <div style={{ fontFamily: F.body, background: C.grayLt, minHeight: "100vh" }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        input:focus, select:focus { outline: none; border-color: ${C.primary} !important; }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .card-fade { animation: fadeUp 0.4s ease both; }
      `}</style>

      <Navbar isLoggedIn={isLoggedIn} logout={logout} currentUser={currentUser} isDarkBackground={true} />

      {/* ── SEARCH HEADER ── */}
      <section style={{ background: `linear-gradient(135deg, ${C.dark}, #2d3561)`, padding: "140px 5% 80px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <p style={{ color: C.primary, fontWeight: 700, fontSize: 13, textTransform: "uppercase", letterSpacing: 2, marginBottom: 8 }}>
             — Wilaya of Tiaret
          </p>
          <h1 style={{ fontFamily: F.heading, fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, color: "#fff", marginBottom: 8 }}>
            Browse Service Providers
          </h1>
          <p style={{ color: "#adb5bd", fontSize: 15, marginBottom: 32 }}>
            Skilled professionals serving Tiaret and surrounding areas
          </p>

          {/* Search bar */}
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <div style={{ flex: 2, minWidth: 200, position: "relative" }}>
              <span style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", fontSize: 18 }}>🔍</span>
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search by name, profession, or skill..."
                style={{
                  width: "100%", padding: "16px 16px 16px 48px",
                  borderRadius: 12, border: "2px solid #2d3561",
                  background: "#ffffff10", color: "#fff",
                  fontSize: 15, fontFamily: F.body,
                }}
              />
            </div>
            <div style={{ flex: 1, minWidth: 160, position: "relative" }}>
              <span style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", fontSize: 16 }}>📍</span>
              <select
                value={locationFilter}
                onChange={e => setLocationFilter(e.target.value)}
                style={{
                  width: "100%", padding: "16px 16px 16px 44px",
                  borderRadius: 12, border: "2px solid #2d3561",
                  background: C.dark, color: locationFilter ? "#fff" : "#adb5bd",
                  fontSize: 15, fontFamily: F.body, cursor: "pointer",
                }}
              >
                <option value="">All Areas</option>
                {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
          </div>

          <div style={{ display: "flex", gap: 8, marginTop: 20, flexWrap: "wrap" }}>
            <span style={{ fontSize: 12, color: "#6c757d", fontWeight: 600, display: "flex", alignItems: "center" }}>🔍 Quick:</span>
            {["Plumber", "Electrician", "Painter", "Carpenter", "Cleaning"].map(tag => (
              <button key={tag} onClick={() => setSearch(tag)} style={{
                padding: "5px 14px", borderRadius: 20,
                border: "1px solid #2d3561", background: "transparent",
                color: "#adb5bd", fontSize: 12, cursor: "pointer",
                fontFamily: F.body,
              }}>{tag}</button>
            ))}
          </div>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section style={{ padding: "40px 5%", maxWidth: 1100, margin: "0 auto" }}>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <div style={{ fontSize: 14, color: C.muted, fontWeight: 600 }}>
              Showing <span style={{ color: C.dark, fontWeight: 800 }}>{sorted.length}</span> providers
            </div>
            {activeFiltersCount > 0 && (
              <span style={{ fontSize: 12, background: C.primaryLt, color: C.primary, fontWeight: 700, padding: "4px 12px", borderRadius: 20, border: `1px solid ${C.primary}44` }}>
                {activeFiltersCount} filter{activeFiltersCount > 1 ? "s" : ""} active
              </span>
            )}
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{
              padding: "8px 14px", borderRadius: 10, border: `2px solid ${C.gray}`,
              fontSize: 13, fontWeight: 600, fontFamily: F.body,
              background: "#fff", color: C.text, cursor: "pointer",
            }}>
              <option value="rating">Top Rated</option>
              <option value="reviews">Most Reviews</option>
              <option value="available">Available First</option>
              <option value="price_asc">Price: Low → High</option>
              <option value="price_desc">Price: High → Low</option>
              <option value="name">Name A–Z</option>
            </select>

            <div style={{ display: "flex", background: "#fff", border: `2px solid ${C.gray}`, borderRadius: 10, overflow: "hidden" }}>
              {[["grid", "⊞"], ["list", "☰"]].map(([mode, icon]) => (
                <button key={mode} onClick={() => setViewMode(mode)} style={{
                  padding: "8px 14px", border: "none", cursor: "pointer",
                  background: viewMode === mode ? C.primary : "transparent",
                  color: viewMode === mode ? "#fff" : C.muted,
                  fontSize: 16, fontWeight: 700, transition: "all 0.2s",
                }}>{icon}</button>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 28, alignItems: "flex-start" }}>

          {/* SIDEBAR FILTERS */}
          <div style={{ width: 240, flexShrink: 0 }}>
            <div style={{ background: "#fff", borderRadius: 16, padding: "24px 20px", border: `1px solid ${C.gray}`, marginBottom: 16 }}>
              <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 16, color: C.dark }}>📂 Category</div>
              {["All", ...MOCK_CATEGORIES.map(c => c.name)].map(cat => (
                <div key={cat} onClick={() => setSelectedCategory(cat)} style={{
                  padding: "8px 12px", borderRadius: 8, cursor: "pointer",
                  marginBottom: 4, fontSize: 14, fontWeight: 600,
                  background: selectedCategory === cat ? C.primaryLt : "transparent",
                  color: selectedCategory === cat ? C.primary : C.text,
                  transition: "all 0.15s",
                }}>{cat}</div>
              ))}
            </div>

            <div style={{ background: "#fff", borderRadius: 16, padding: "24px 20px", border: `1px solid ${C.gray}`, marginBottom: 16 }}>
              <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 16, color: C.dark }}>⭐ Minimum Rating</div>
              {[0, 4, 4.5, 4.8].map(r => (
                <label key={r} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", marginBottom: 10 }}>
                  <input type="radio" name="rating" checked={ratingFilter === r} onChange={() => setRatingFilter(r)}
                    style={{ accentColor: C.primary, width: 15, height: 15 }} />
                  <span style={{ fontSize: 13, fontWeight: 600, color: C.text }}>
                    {r === 0 ? "Any Rating" : `${r}+ ⭐`}
                  </span>
                </label>
              ))}
            </div>

            <div style={{ background: "#fff", borderRadius: 16, padding: "24px 20px", border: `1px solid ${C.gray}`, marginBottom: 16 }}>
              <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 16 }}>🔎 More Filters</div>
              <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", marginBottom: 12 }}>
                <input type="checkbox" checked={verifiedOnly} onChange={e => setVerifiedOnly(e.target.checked)}
                  style={{ accentColor: C.primary, width: 16, height: 16 }} />
                <span style={{ fontSize: 14, fontWeight: 600, color: C.text }}>✅ Verified only</span>
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
                <input type="checkbox" checked={onlyAvailable} onChange={e => setOnlyAvailable(e.target.checked)}
                  style={{ accentColor: C.primary, width: 16, height: 16 }} />
                <span style={{ fontSize: 14, fontWeight: 600, color: C.text }}>🟢 Available only</span>
              </label>
            </div>

            {activeFiltersCount > 0 && (
              <button onClick={resetFilters} style={{
                width: "100%", padding: "12px 0", borderRadius: 12,
                border: `2px solid ${C.primary}`, background: "transparent",
                color: C.primary, fontWeight: 700, fontSize: 14,
                cursor: "pointer", fontFamily: F.body,
              }}>🔄 Reset Filters</button>
            )}
          </div>

          {/* PROVIDER CARDS */}
          <div style={{ flex: 1 }}>
            {sorted.length === 0 ? (
              <div style={{ textAlign: "center", padding: "80px 20px", background: "#fff", borderRadius: 20, border: `1px solid ${C.gray}` }}>
                <div style={{ fontSize: 64, marginBottom: 16 }}>🔍</div>
                <div style={{ fontFamily: F.heading, fontWeight: 800, fontSize: 22, marginBottom: 8 }}>No providers found</div>
                <p style={{ color: C.muted, fontSize: 15, marginBottom: 24 }}>Try changing your search terms or filters.</p>
                <button onClick={resetFilters} style={{
                  padding: "12px 28px", borderRadius: 12, border: "none",
                  background: C.primary, color: "#fff", fontWeight: 700, fontSize: 14,
                  cursor: "pointer", fontFamily: F.body,
                }}>Clear All Filters</button>
              </div>
            ) : viewMode === "grid" ? (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
                {sorted.map((w, idx) => (
                  <div key={w.id} className="card-fade" style={{ 
                    animationDelay: `${idx * 0.05}s`,
                    background: "#fff", border: `1px solid ${C.gray}`, borderRadius: 20, padding: 24,
                    cursor: "pointer", transition: "all 0.2s", display: "flex", flexDirection: "column", gap: 12,
                  }}
                    onClick={() => navigate(`/provider/${w.id}`)}
                    onMouseOver={e => { e.currentTarget.style.borderColor = C.primary; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 12px 32px rgba(0,0,0,.08)`; }}
                    onMouseOut={e => { e.currentTarget.style.borderColor = C.gray; e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <div style={{ width: 56, height: 56, borderRadius: "50%", background: C.primaryLt, color: C.primary, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 18, flexShrink: 0 }}>
                        {w.initials}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                          <div style={{ fontWeight: 700, fontSize: 15, color: C.dark }}>{w.name}</div>
                          {w.verified && <span title="Verified Professional" style={{ cursor: "help" }}>✅</span>}
                        </div>
                        <div style={{ fontSize: 13, color: C.primary, fontWeight: 600 }}>{w.profession}</div>
                      </div>
                    </div>
                    
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", margin: "4px 0" }}>
                      <span style={{ fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 20, background: C.grayLt, color: C.text }}>📍 {w.location}</span>
                      <span style={{ fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20, background: w.available ? C.greenLt : C.yellowLt, color: w.available ? C.green : C.yellowDk }}>
                        {w.available ? "Available" : "Busy"}
                      </span>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ color: C.yellow, fontSize: 13 }}>★</span>
                      <span style={{ fontSize: 13, fontWeight: 700, color: C.dark }}>{w.rating}</span>
                      <span style={{ fontSize: 12, color: C.muted }}>({w.reviewsCount} reviews)</span>
                      <span style={{ marginLeft: "auto", fontWeight: 800, fontSize: 15, color: C.dark }}>{w.hourlyRate}</span>
                    </div>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: 5, minHeight: 48 }}>
                      {w.skills.slice(0, 3).map(skill => (
                        <span key={skill} style={{ fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 20, background: "#f1f3f5", color: "#495057" }}>{skill}</span>
                      ))}
                    </div>

                    <button style={{
                        width: "100%", padding: "12px 0", borderRadius: 12, border: `2px solid ${C.primary}`,
                        background: "transparent", color: C.primary, fontWeight: 700, fontSize: 13,
                        cursor: "pointer", fontFamily: F.body, marginTop: 8
                    }}>View Profile</button>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {sorted.map((w, idx) => (
                  <div key={w.id} className="card-fade" style={{ 
                    animationDelay: `${idx * 0.05}s`,
                    background: "#fff", border: `1px solid ${C.gray}`, borderRadius: 16, padding: "20px 24px",
                    display: "flex", gap: 20, alignItems: "center", transition: "all 0.2s", cursor: "pointer"
                  }}
                    onClick={() => navigate(`/provider/${w.id}`)}
                    onMouseOver={e => { e.currentTarget.style.borderColor = C.primary; e.currentTarget.style.boxShadow = `0 8px 24px rgba(0,0,0,.04)`; }}
                    onMouseOut={e => { e.currentTarget.style.borderColor = C.gray; e.currentTarget.style.boxShadow = "none"; }}
                  >
                    <div style={{ width: 60, height: 60, borderRadius: "50%", background: C.primaryLt, color: C.primary, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 20, flexShrink: 0 }}>
                        {w.initials}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                        <div style={{ fontWeight: 800, fontSize: 16, color: C.dark }}>{w.name}</div>
                        {w.verified && <span>✅</span>}
                        <span style={{ fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 20, background: w.available ? C.greenLt : C.yellowLt, color: w.available ? C.green : C.yellowDk }}>
                           {w.available ? "Available" : "Busy"}
                        </span>
                      </div>
                      <div style={{ fontSize: 13, color: C.primary, fontWeight: 600, marginBottom: 8 }}>
                        {w.profession} · 📍 {w.location}
                      </div>
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                        {w.skills.slice(0, 5).map(skill => (
                          <span key={skill} style={{ fontSize: 11, fontWeight: 600, padding: "2px 10px", borderRadius: 20, background: C.grayLt, color: C.text }}>{skill}</span>
                        ))}
                      </div>
                    </div>
                    <div style={{ textAlign: "right", flexShrink: 0 }}>
                      <div style={{ fontWeight: 800, fontSize: 18, color: C.dark, marginBottom: 4 }}>{w.hourlyRate}</div>
                      <div style={{ fontSize: 13, color: C.muted }}>★ {w.rating} ({w.reviewsCount})</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}