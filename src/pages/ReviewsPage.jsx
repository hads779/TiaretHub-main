import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { MOCK_REVIEWS } from "../data/mockData";
import { C, F } from "../styles/theme";

export default function ReviewsPage({ isLoggedIn, logout, currentUser }) {
  const navigate = useNavigate();

  return (
    <div style={{ fontFamily: F.body, background: C.grayLt, minHeight: "100vh" }}>


      <Navbar isLoggedIn={isLoggedIn} logout={logout} currentUser={currentUser} isDarkBackground={true} />

      {/* Header */}
      <section style={{ background: C.dark, padding: "140px 5% 80px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <p style={{ color: C.primary, fontWeight: 700, fontSize: 13, textTransform: "uppercase", letterSpacing: 2, marginBottom: 8 }}>Tiaret, Algeria</p>
          <h1 style={{ fontFamily: F.heading, fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, color: "#fff", marginBottom: 8 }}>
            Community Reviews
          </h1>
          <p style={{ color: "#adb5bd", fontSize: 15 }}>Real experiences shared by residents across Tiaret wilaya.</p>
        </div>
      </section>

      {/* Reviews */}
      <section style={{ padding: "48px 5%", maxWidth: 900, margin: "0 auto" }}>

        {/* Stats bar */}
        <div style={{ display: "flex", gap: 24, marginBottom: 40, flexWrap: "wrap" }}>
          {[["4.8", "Average Rating"], ["98%", "Recommend"]].map(([n, l]) => (
            <div key={l} style={{ background: "#fff", borderRadius: 14, padding: "20px 28px", border: `1px solid ${C.gray}`, flex: 1, minWidth: 120, textAlign: "center" }}>
              <div style={{ fontFamily: F.heading, fontSize: 28, fontWeight: 800, color: C.primary }}>{n}</div>
              <div style={{ fontSize: 13, color: C.muted, fontWeight: 600 }}>{l}</div>
            </div>
          ))}
        </div>

        {/* Review cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {MOCK_REVIEWS.map(r => (
            <div key={r.id} style={{ background: "#fff", borderRadius: 16, padding: "24px 28px", border: `1px solid ${C.gray}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 2, color: C.dark }}>{r.client}</div>
                  <div style={{ fontSize: 13, color: C.muted }}>
                    Hired <span style={{ color: C.primary, fontWeight: 700 }}>{r.provider}</span> · {r.service}
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ color: C.yellow, fontSize: 16 }}>{"★".repeat(r.note)}</div>
                  <div style={{ fontSize: 12, color: "#adb5bd", marginTop: 2 }}>{r.date}</div>
                </div>
              </div>
              <p style={{ color: C.text, fontSize: 14, lineHeight: 1.7 }}>{r.commentaire}</p>
            </div>
          ))}
        </div>

        {/* Leave review CTA */}
        {isLoggedIn && (
          <div style={{ textAlign: "center", marginTop: 40 }}>
            <button 
              onClick={() => navigate(`/dashboard/${currentUser?.role}/reviews`)}
              style={{
                padding: "14px 36px", borderRadius: 12, border: "none",
                background: C.primary, color: "#fff", fontWeight: 700, fontSize: 15,
                cursor: "pointer", fontFamily: F.body,
              }}
            >
              ✍️ Leave a Review from Dashboard
            </button>
          </div>
        )}

      </section>

      <Footer />
    </div>
  );
}