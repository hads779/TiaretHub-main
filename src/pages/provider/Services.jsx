import { useState } from "react";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import SectionTitle from "../../components/ui/SectionTitle";
import Chip from "../../components/ui/Chip";
import Toggle from "../../components/ui/Toggle";
import { C, F, SERVICE_STATUS_CONFIG } from "../../styles/theme";
import { MOCK_PROVIDERS } from "../../data/mockData";

export default function Services() {
  const provider = MOCK_PROVIDERS[0]; // Karim Boudiaf
  const [services, setServices] = useState(provider.services);
  const [expandedId, setExpandedId] = useState(provider.services?.[0]?.id || null);

  const toggleServiceActive = (id) => {
    setServices((prev) => prev.map((s) => s.id === id ? { ...s, is_active: !s.is_active } : s));
  };

  const getStatusChip = (status) => {
    return SERVICE_STATUS_CONFIG[status] || { label: status, bg: C.grayLt, color: C.dark };
  };

  return (
    <div>
      <SectionTitle>
        My Service Tasks & Pricing
      </SectionTitle>

      <div style={{ background: C.primaryLt, borderLeft: `4px solid ${C.primary}`, padding: "12px 16px", borderRadius: "0 10px 10px 0", marginBottom: 24, fontSize: 13, color: C.dark }}>
        <b>Structure your offer:</b> A <b>Service</b> is your high-level category (e.g., Plumbing). <b>Tasks</b> are the specific, granular interventions you offer within that category.
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {services.map((s) => {
          const st = getStatusChip(s.status);
          const isExpanded = expandedId === s.id;

          return (
            <Card key={s.id} style={{ display: "flex", flexDirection: "column", gap: 0, padding: 0, overflow: "hidden", border: isExpanded ? `1.5px solid ${C.primary}33` : `1px solid ${C.gray}` }}>
              {/* Service Header Row */}
              <div 
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px", cursor: "pointer", background: isExpanded ? `${C.primary}05` : "transparent" }}
                onClick={() => setExpandedId(isExpanded ? null : s.id)}
              >
                 <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: C.primary, textTransform: "uppercase", letterSpacing: 0.5 }}>Service Category</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                       <span style={{ fontWeight: 800, color: C.dark, fontSize: 18, fontFamily: F.heading }}>{s.title}</span>
                       <Chip label={st.label} bg={st.bg} color={st.color} />
                    </div>
                    <div style={{ fontSize: 13, color: C.muted }}>{s.description}</div>
                 </div>

                 <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
                    <div>
                      <div style={{ fontSize: 11, color: C.muted, textTransform: "uppercase", fontWeight: 700 }}>Base Trip Fee</div>
                      <div style={{ fontSize: 18, fontWeight: 800, color: C.primary }}>{s.price} {s.currency}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }} onClick={e => e.stopPropagation()}>
                       <span style={{ fontSize: 12, fontWeight: 700, color: s.is_active ? C.primary : C.muted }}>{s.is_active ? "Active" : "Disabled"}</span>
                       <Toggle enabled={s.is_active} onChange={() => toggleServiceActive(s.id)} />
                    </div>
                    <div style={{ color: C.muted, fontWeight: 900 }}>{isExpanded ? "−" : "+"}</div>
                 </div>
              </div>

              {/* Expanded Tasks List */}
              {isExpanded && (
                <div style={{ borderTop: `1px solid ${C.gray}55`, padding: 24, background: C.white }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                    <div>
                      <h4 style={{ margin: 0, fontSize: 15, fontWeight: 800, color: C.dark }}>Configured Intervention Tasks</h4>
                      <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>These are the granular items clients can select when requesting this service.</div>
                    </div>
                    <Button size="sm">+ New Task</Button>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {s.tasks && s.tasks.map(t => (
                      <div key={t.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: 16, borderRadius: 12, border: `1px solid ${C.gray}` }}>
                        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                             <span style={{ fontWeight: 700, fontSize: 13, color: C.dark }}>{t.name}</span>
                             {t.mandatory && <span style={{ fontSize: 10, background: C.yellowLt, color: C.yellow, padding: "2px 8px", borderRadius: 10, fontWeight: 800 }}>MANDATORY</span>}
                          </div>
                          <span style={{ fontSize: 12, color: C.muted }}>{t.description}</span>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                           <div style={{ textAlign: "right" }}>
                             <div style={{ fontSize: 11, color: C.muted }}>Duration</div>
                             <div style={{ fontSize: 13, fontWeight: 600, color: C.dark }}>{t.duration} hours</div>
                           </div>
                           <div style={{ textAlign: "right" }}>
                             <div style={{ fontSize: 11, color: C.muted }}>Add. Price</div>
                             <div style={{ fontSize: 14, fontWeight: 800, color: C.dark }}>+{t.price} {s.currency}</div>
                           </div>
                           <Button size="sm" variant="ghost">Edit</Button>
                        </div>
                      </div>
                    ))}
                    {(!s.tasks || s.tasks.length === 0) && (
                      <div style={{ padding: 20, textAlign: "center", color: C.muted, fontSize: 13, background: C.grayLt, borderRadius: 12 }}>
                        No secondary tasks configured for this service.
                      </div>
                    )}
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
