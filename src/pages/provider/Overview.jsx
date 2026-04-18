import StatCard from "../../components/ui/StatCard";
import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import SectionTitle from "../../components/ui/SectionTitle";
import { C } from "../../styles/theme";
import { MOCK_REQUESTS, MOCK_REVIEWS } from "../../data/mockData";

export default function Overview() {
  const myRequests = MOCK_REQUESTS.filter(r => r.provider === "Karim Boudiaf");
  const myReviews = MOCK_REVIEWS.filter(r => r.provider === "Karim Boudiaf");

  const stats = [
    { icon: "📬", label: "Active Requests", value: myRequests.filter(r => r.statut === "en_cours" || r.statut === "acceptee").length, color: C.primary, bg: C.primaryLt },
    { icon: "✅", label: "Completed",       value: myRequests.filter(r => r.statut === "terminee").length, color: C.green,   bg: C.greenLt },
    { icon: "⭐", label: "Avg Rating",      value: "4.9", color: C.yellow, bg: C.yellowLt },
    { icon: "💰", label: "This Month",      value: "18,500 DA", color: C.blue, bg: C.blueLt },
  ];

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 28 }}>
        {stats.map((s, i) => <StatCard key={i} {...s} />)}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <Card>
          <SectionTitle>Recent Requests</SectionTitle>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {myRequests.slice(0, 4).map((r) => (
              <div key={r.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", background: C.grayLt, borderRadius: 10 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.dark }}>{r.titre}</div>
                  <div style={{ fontSize: 11, color: C.muted }}>{r.client} · {r.date}</div>
                </div>
                <Badge statut={r.statut} />
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <SectionTitle>Latest Reviews</SectionTitle>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {myReviews.slice(0, 3).map((r) => (
              <div key={r.id} style={{ padding: "10px 14px", background: C.grayLt, borderRadius: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: C.dark }}>{r.client}</span>
                  <span style={{ fontSize: 12 }}>{"★".repeat(r.note)}</span>
                </div>
                <div style={{ fontSize: 12, color: C.text }}>{r.commentaire}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
