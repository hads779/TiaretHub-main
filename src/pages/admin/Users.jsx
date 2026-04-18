import { useState } from "react";
import Card from "../../components/ui/Card";
import SearchBar from "../../components/ui/SearchBar";
import SectionTitle from "../../components/ui/SectionTitle";
import Chip from "../../components/ui/Chip";
import Avatar from "../../components/ui/Avatar";
import { C, F } from "../../styles/theme";
import { MOCK_USERS } from "../../data/mockData";

export default function Users() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = MOCK_USERS.filter((u) => {
    const matchSearch = u.first_name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || u.user_type === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div>
      <SectionTitle>
        User Management
      </SectionTitle>

      {/* Filters */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ flex: 1, minWidth: 220 }}>
          <SearchBar value={search} onChange={setSearch} placeholder="Search users by name or email..." />
        </div>
        {["all", "client", "provider"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: "8px 18px",
              borderRadius: 8,
              border: "none",
              background: filter === f ? C.primary : C.grayLt,
              color: filter === f ? "#fff" : C.text,
              fontWeight: 700,
              fontSize: 13,
              cursor: "pointer",
              fontFamily: F.body,
            }}
          >
            {f === "all" ? "All" : f.charAt(0).toUpperCase() + f.slice(1) + "s"}
          </button>
        ))}
      </div>

      {/* Table */}
      <Card style={{ padding: 0, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, fontFamily: F.body }}>
          <thead>
            <tr style={{ background: C.grayLt, textAlign: "left" }}>
              <th style={{ padding: 14, fontWeight: 700, color: C.dark }}>User</th>
              <th style={{ padding: 14, fontWeight: 700, color: C.dark }}>Email</th>
              <th style={{ padding: 14, fontWeight: 700, color: C.dark }}>Type</th>
              <th style={{ padding: 14, fontWeight: 700, color: C.dark }}>City</th>
              <th style={{ padding: 14, fontWeight: 700, color: C.dark }}>Status</th>
              <th style={{ padding: 14, fontWeight: 700, color: C.dark }}>Joined</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u.id} style={{ borderBottom: `1px solid ${C.gray}` }}>
                <td style={{ padding: 14 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <Avatar initials={u.first_name[0] + u.last_name[0]} color={u.user_type === "provider" ? C.primary : C.blue} size={34} fontSize={11} />
                    <span style={{ fontWeight: 600, color: C.dark }}>{u.first_name} {u.last_name}</span>
                  </div>
                </td>
                <td style={{ padding: 14, color: C.muted }}>{u.email}</td>
                <td style={{ padding: 14 }}>
                  <Chip label={u.user_type} bg={u.user_type === "provider" ? C.primaryLt : C.blueLt} color={u.user_type === "provider" ? C.primary : C.blue} />
                </td>
                <td style={{ padding: 14, color: C.text }}>{u.city}</td>
                <td style={{ padding: 14 }}>
                  <Chip label={u.is_active ? "Active" : "Inactive"} bg={u.is_active ? C.greenLt : C.redLt} color={u.is_active ? C.green : C.red} />
                </td>
                <td style={{ padding: 14, color: C.muted }}>{u.joined}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
