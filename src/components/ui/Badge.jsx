import { STATUS_CONFIG } from "../../styles/theme";

export default function Badge({ statut }) {
  const s = STATUS_CONFIG[statut];
  if (!s) return null;
  return (
    <span
      style={{
        padding: "4px 12px",
        borderRadius: 20,
        fontSize: 12,
        fontWeight: 700,
        background: s.bg,
        color: s.color,
        whiteSpace: "nowrap",
      }}
    >
      {s.icon} {s.label}
    </span>
  );
}
