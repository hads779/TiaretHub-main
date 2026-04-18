import { useState } from "react";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import SectionTitle from "../../components/ui/SectionTitle";
import Chip from "../../components/ui/Chip";
import Toggle from "../../components/ui/Toggle";
import { C, F, SERVICE_STATUS_CONFIG } from "../../styles/theme";
import { MOCK_PROVIDERS } from "../../data/mockData";

export default function Services() {
  const provider = MOCK_PROVIDERS[0]; // Karim
  const [services, setServices] = useState(
    provider.fixedPrices.map((s, i) => ({ id: i + 1, ...s, status: "PUBLISHED", active: true }))
  );

  const toggleService = (id) => {
    setServices((prev) => prev.map((s) => s.id === id ? { ...s, active: !s.active } : s));
  };

  return (
    <div>
      <SectionTitle action={<Button size="sm">+ Add Service</Button>}>
        My Services
      </SectionTitle>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
        {services.map((s) => {
          const st = SERVICE_STATUS_CONFIG[s.status] || {};
          return (
            <Card key={s.id} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 700, color: C.dark, fontSize: 14 }}>{s.service}</span>
                <Toggle enabled={s.active} onChange={() => toggleService(s.id)} />
              </div>
              <div style={{ display: "flex", gap: 14 }}>
                <div>
                  <div style={{ fontSize: 11, color: C.muted }}>Price</div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: C.primary }}>{s.price}</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: C.muted }}>Duration</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.dark }}>{s.duration}</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <Chip label={st.label} bg={st.bg} color={st.color} />
                <Button size="sm" variant="ghost">Edit</Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
