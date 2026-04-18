import { useState } from "react";
import Card from "../../components/ui/Card";
import SearchBar from "../../components/ui/SearchBar";
import SectionTitle from "../../components/ui/SectionTitle";
import Stars from "../../components/ui/Stars";
import Chip from "../../components/ui/Chip";
import Avatar from "../../components/ui/Avatar";
import { C, F, ACCOUNT_STATUS_CONFIG } from "../../styles/theme";
import { MOCK_ADMIN_PROVIDERS } from "../../data/mockData";

export default function Providers() {
  const [search, setSearch] = useState("");

  const filtered = MOCK_ADMIN_PROVIDERS.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <SectionTitle>Provider Management</SectionTitle>
      <div style={{ marginBottom: 20 }}>
        <SearchBar value={search} onChange={setSearch} placeholder="Search providers by name or category..." />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 16 }}>
        {filtered.map((p) => {
          const st = ACCOUNT_STATUS_CONFIG[p.account_status] || {};
          return (
            <Card key={p.id} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Avatar initials={p.name.split(" ").map(n => n[0]).join("")} color={C.primary} size={44} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontWeight: 700, color: C.dark, fontSize: 14 }}>{p.name}</span>
                    {p.is_verified && <span style={{ fontSize: 14 }}>✅</span>}
                  </div>
                  <div style={{ fontSize: 12, color: C.muted }}>{p.email}</div>
                </div>
                <Chip label={st.label} bg={st.bg} color={st.color} />
              </div>

              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <div>
                  <div style={{ fontSize: 11, color: C.muted, marginBottom: 2 }}>Category</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.dark }}>{p.category}</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: C.muted, marginBottom: 2 }}>City</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.dark }}>{p.city}</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: C.muted, marginBottom: 2 }}>Services</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.dark }}>{p.services}</div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: C.muted, marginBottom: 2 }}>Trust</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: p.trust_score >= 80 ? C.green : p.trust_score >= 50 ? C.yellow : C.red }}>{p.trust_score}%</div>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Stars note={Math.round(p.rating)} />
                <span style={{ fontSize: 12, fontWeight: 600, color: C.dark }}>{p.rating}</span>
                <span style={{ fontSize: 11, color: C.muted }}>({p.reviews} reviews)</span>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
