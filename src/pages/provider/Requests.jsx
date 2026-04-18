import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import SectionTitle from "../../components/ui/SectionTitle";
import { C } from "../../styles/theme";
import { MOCK_REQUESTS } from "../../data/mockData";

export default function Requests() {
  const myRequests = MOCK_REQUESTS.filter(r => r.provider === "Karim Boudiaf" || r.provider === null);

  return (
    <div>
      <SectionTitle>Incoming Requests</SectionTitle>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {myRequests.map((r) => (
          <Card key={r.id} style={{ display: "flex", gap: 16, padding: "18px 22px" }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, color: C.dark, fontSize: 14, marginBottom: 4 }}>{r.titre}</div>
              <div style={{ fontSize: 12, color: C.muted, marginBottom: 6 }}>From: {r.client} · {r.category} · 📍 {r.localisation}</div>
              <div style={{ fontSize: 13, color: C.text, marginBottom: 8 }}>{r.description}</div>
              <div style={{ display: "flex", gap: 8, fontSize: 12, color: C.muted }}>
                <span>📅 Requested: {r.date}</span>
                <span>📅 Scheduled: {r.date_prevue}</span>
              </div>
            </div>
            <div style={{ textAlign: "right", flexShrink: 0, display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-end" }}>
              <Badge statut={r.statut} />
              <div style={{ fontSize: 16, fontWeight: 800, color: C.dark }}>{r.price}</div>
              {r.statut === "en_attente" && (
                <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
                  <Button size="sm" variant="green">Accept</Button>
                  <Button size="sm" variant="dangerOutline">Decline</Button>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
