import Card from "../../components/ui/Card";
import Stars from "../../components/ui/Stars";
import SectionTitle from "../../components/ui/SectionTitle";
import Button from "../../components/ui/Button";
import { C } from "../../styles/theme";
import { MOCK_REVIEWS } from "../../data/mockData";

export default function Reviews() {
  const myReviews = MOCK_REVIEWS.filter(r => r.client.startsWith("Rachid"));

  return (
    <div>
      <SectionTitle action={<Button size="sm">+ Write Review</Button>}>
        My Reviews
      </SectionTitle>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {myReviews.map((r) => (
          <Card key={r.id} style={{ padding: "18px 22px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <span style={{ fontWeight: 700, color: C.dark, fontSize: 13 }}>To: {r.provider}</span>
              <Stars note={r.note} />
              <span style={{ fontSize: 11, color: C.muted, marginLeft: "auto" }}>{r.date}</span>
            </div>
            <p style={{ fontSize: 13, color: C.text, margin: 0, lineHeight: 1.6 }}>{r.commentaire}</p>
            <div style={{ fontSize: 11, color: C.muted, marginTop: 8 }}>{r.service} · 👍 {r.helpful} helpful</div>
          </Card>
        ))}
      </div>
    </div>
  );
}
