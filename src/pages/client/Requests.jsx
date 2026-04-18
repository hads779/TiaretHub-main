import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import SectionTitle from "../../components/ui/SectionTitle";
import { C } from "../../styles/theme";
import { MOCK_REQUESTS } from "../../data/mockData";

export default function Requests() {
  const myRequests = MOCK_REQUESTS.filter(r => r.client.startsWith("Rachid"));

  return (
    <div>
      <SectionTitle action={<Button size="sm">+ New Request</Button>}>
        My Requests
      </SectionTitle>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {myRequests.map((r) => (
          <Card key={r.id} style={{ display: "flex", gap: 16, padding: "18px 22px" }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, color: C.dark, fontSize: 14, marginBottom: 4 }}>{r.titre}</div>
              <div style={{ fontSize: 12, color: C.muted, marginBottom: 6 }}>Provider: {r.provider || "Awaiting..."} · {r.category}</div>
              <div style={{ fontSize: 13, color: C.text, marginBottom: 8 }}>{r.description}</div>
              <div style={{ display: "flex", gap: 12, fontSize: 12, color: C.muted }}>
                <span>📍 {r.localisation}</span>
                <span>📅 {r.date_prevue}</span>
              </div>
            </div>
            <div style={{ textAlign: "right", flexShrink: 0, display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-end" }}>
              <Badge statut={r.statut} />
              <div style={{ fontSize: 16, fontWeight: 800, color: C.dark }}>{r.price}</div>
              {r.statut === "terminee" && (
                <Button size="sm" variant="outline">⭐ Leave Review</Button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
