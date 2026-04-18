import { useState } from "react";
import Card from "../../components/ui/Card";
import SectionTitle from "../../components/ui/SectionTitle";
import Toggle from "../../components/ui/Toggle";
import { C, F } from "../../styles/theme";
import { MOCK_PROVIDERS } from "../../data/mockData";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function Availability() {
  const provider = MOCK_PROVIDERS[0];
  const [hours, setHours] = useState(provider.workingHours);
  const [available, setAvailable] = useState(provider.available);

  return (
    <div>
      <SectionTitle>Availability & Schedule</SectionTitle>

      <Card style={{ marginBottom: 20, display: "flex", alignItems: "center", gap: 14, padding: "18px 22px" }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, color: C.dark, fontSize: 15 }}>Available for new jobs</div>
          <div style={{ fontSize: 12, color: C.muted }}>Toggle OFF if you're busy or on vacation</div>
        </div>
        <Toggle enabled={available} onChange={() => setAvailable(!available)} />
      </Card>

      <Card>
        <SectionTitle>Working Hours</SectionTitle>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {DAYS.map((day) => (
            <div key={day} style={{ display: "flex", alignItems: "center", gap: 16, padding: "10px 14px", background: C.grayLt, borderRadius: 10 }}>
              <div style={{ width: 50, fontWeight: 700, fontSize: 13, color: C.dark }}>{day}</div>
              <div style={{ flex: 1, fontSize: 13, color: hours[day] === "Closed" ? C.red : C.text, fontWeight: hours[day] === "Closed" ? 700 : 500 }}>
                {hours[day]}
              </div>
              <button
                style={{ background: "none", border: "none", color: C.muted, cursor: "pointer", fontSize: 14 }}
              >
                ✏️
              </button>
            </div>
          ))}
        </div>
      </Card>

      <Card style={{ marginTop: 20 }}>
        <SectionTitle>Service Area</SectionTitle>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {provider.serviceArea.map((area, i) => (
            <span key={i} style={{ padding: "6px 14px", borderRadius: 20, background: C.primaryLt, color: C.primary, fontSize: 12, fontWeight: 600 }}>
              📍 {area}
            </span>
          ))}
        </div>
        <div style={{ marginTop: 12, fontSize: 13, color: C.muted }}>
          Maximum distance: <strong style={{ color: C.dark }}>{provider.maxDistance}</strong>
        </div>
      </Card>
    </div>
  );
}
