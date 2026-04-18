import Card from "../../components/ui/Card";
import SectionTitle from "../../components/ui/SectionTitle";
import Stars from "../../components/ui/Stars";
import Chip from "../../components/ui/Chip";
import { C, F } from "../../styles/theme";
import { MOCK_REVIEWS } from "../../data/mockData";

export default function Reviews() {
  return (
    <div>
      <SectionTitle>Review Moderation</SectionTitle>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {MOCK_REVIEWS.map((r) => (
          <Card key={r.id} style={{ display: "flex", gap: 16, padding: "18px 22px" }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <span style={{ fontWeight: 700, color: C.dark, fontSize: 13 }}>{r.client}</span>
                <span style={{ color: C.muted, fontSize: 12 }}>→</span>
                <span style={{ fontWeight: 600, color: C.text, fontSize: 13 }}>{r.provider}</span>
                <span style={{ color: C.muted, fontSize: 11 }}>·</span>
                <span style={{ color: C.muted, fontSize: 11 }}>{r.service}</span>
              </div>
              <Stars note={r.note} />
              <p style={{ fontSize: 13, color: C.text, margin: "8px 0 0 0", lineHeight: 1.5 }}>{r.commentaire}</p>
              <div style={{ display: "flex", gap: 12, marginTop: 8, fontSize: 11, color: C.muted }}>
                <span>📅 {r.date}</span>
                <span>👍 {r.helpful} helpful</span>
              </div>
            </div>
            <div style={{ textAlign: "right", flexShrink: 0 }}>
              {r.flagged ? (
                <Chip label="⚠ Flagged" bg={C.redLt} color={C.red} />
              ) : (
                <Chip label="✓ Clean" bg={C.greenLt} color={C.green} />
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
