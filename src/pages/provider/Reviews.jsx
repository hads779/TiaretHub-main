import Card from "../../components/ui/Card";
import Stars from "../../components/ui/Stars";
import SectionTitle from "../../components/ui/SectionTitle";
import StatCard from "../../components/ui/StatCard";
import { C } from "../../styles/theme";
import { MOCK_REVIEWS } from "../../data/mockData";

export default function Reviews() {
  const myReviews = MOCK_REVIEWS.filter(r => r.provider === "Karim Boudiaf");
  const avg = myReviews.length ? (myReviews.reduce((s, r) => s + r.note, 0) / myReviews.length).toFixed(1) : "0";

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16, marginBottom: 24 }}>
        <StatCard icon="⭐" label="Average Rating" value={avg} color={C.yellow} bg={C.yellowLt} />
        <StatCard icon="📝" label="Total Reviews" value={myReviews.length} color={C.blue} bg={C.blueLt} />
        <StatCard icon="👍" label="Positive" value={myReviews.filter(r => r.note >= 4).length} color={C.green} bg={C.greenLt} />
      </div>

      <SectionTitle>All Reviews</SectionTitle>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {myReviews.map((r) => (
          <Card key={r.id} style={{ padding: "18px 22px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <span style={{ fontWeight: 700, color: C.dark, fontSize: 13 }}>{r.client}</span>
              <Stars note={r.note} />
              <span style={{ fontSize: 11, color: C.muted, marginLeft: "auto" }}>{r.date}</span>
            </div>
            <p style={{ fontSize: 13, color: C.text, margin: 0, lineHeight: 1.6 }}>{r.commentaire}</p>
            <div style={{ fontSize: 11, color: C.muted, marginTop: 8 }}>👍 {r.helpful} people found this helpful · {r.service}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}
