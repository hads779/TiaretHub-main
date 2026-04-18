import { useState } from "react";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import SectionTitle from "../../components/ui/SectionTitle";
import { C, F } from "../../styles/theme";

export default function Profile() {
  const [form, setForm] = useState({
    firstName: "Rachid",
    lastName: "Bensaid",
    email: "client@TiaretHub.dz",
    phone: "+213 555 12 34 56",
    city: "Tiaret",
    address: "Hay Salam, Tiaret",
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

      <Card style={{ maxWidth: 600 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          <div>
            <label style={labelStyle}>First Name</label>
            <input value={form.firstName} onChange={handleChange("firstName")} style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>Last Name</label>
            <input value={form.lastName} onChange={handleChange("lastName")} style={inputStyle} />
          </div>
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Email</label>
          <input value={form.email} onChange={handleChange("email")} style={inputStyle} />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label style={labelStyle}>Phone</label>
          <input value={form.phone} onChange={handleChange("phone")} style={inputStyle} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
          <div>
            <label style={labelStyle}>City</label>
            <input value={form.city} onChange={handleChange("city")} style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>Address</label>
            <input value={form.address} onChange={handleChange("address")} style={inputStyle} />
          </div>
        </div>
        <Button>Save Changes</Button>
      </Card>
    </div>
  );
}
