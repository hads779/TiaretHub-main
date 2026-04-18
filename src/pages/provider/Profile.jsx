import { useState } from "react";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import SectionTitle from "../../components/ui/SectionTitle";
import { C, F } from "../../styles/theme";
import { MOCK_PROVIDERS } from "../../data/mockData";

export default function Profile() {
  const provider = MOCK_PROVIDERS[0];
  const [form, setForm] = useState({
    name: provider.name,
    phone: provider.phone,
    bio: provider.bio,
    profession: provider.profession,
    hourlyRate: provider.hourlyRate,
  });

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const inputStyle = {
    width: "100%", padding: "10px 14px", borderRadius: 10,
    border: `2px solid ${C.gray}`, fontSize: 13, fontFamily: F.body,
    outline: "none", boxSizing: "border-box",
  };
  const labelStyle = { display: "block", fontSize: 12, fontWeight: 700, color: C.dark, marginBottom: 6 };

  return (
    <div>
      <SectionTitle>My Profile</SectionTitle>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <Card>
          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Full Name</label>
            <input value={form.name} onChange={handleChange("name")} style={inputStyle} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Profession</label>
            <input value={form.profession} onChange={handleChange("profession")} style={inputStyle} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Phone</label>
            <input value={form.phone} onChange={handleChange("phone")} style={inputStyle} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Hourly Rate</label>
            <input value={form.hourlyRate} onChange={handleChange("hourlyRate")} style={inputStyle} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle}>Bio</label>
            <textarea value={form.bio} onChange={handleChange("bio")} rows={4} style={{ ...inputStyle, resize: "vertical" }} />
          </div>
          <Button>Save Changes</Button>
        </Card>

        <Card>
          <SectionTitle>Skills & Expertise</SectionTitle>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
            {provider.skills.map((skill, i) => (
              <span key={i} style={{ padding: "6px 14px", borderRadius: 20, background: C.primaryLt, color: C.primary, fontSize: 12, fontWeight: 600 }}>
                {skill}
              </span>
            ))}
          </div>
          <Button size="sm" variant="outline">+ Add Skill</Button>

          <SectionTitle>Badges</SectionTitle>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {provider.badges.map((b, i) => (
              <span key={i} style={{ padding: "6px 14px", borderRadius: 20, background: C.yellowLt, color: C.yellow, fontSize: 12, fontWeight: 700 }}>
                🏅 {b}
              </span>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
