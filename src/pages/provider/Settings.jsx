import { useState } from "react";
import Card from "../../components/ui/Card";
import Toggle from "../../components/ui/Toggle";
import SectionTitle from "../../components/ui/SectionTitle";
import Button from "../../components/ui/Button";
import { C, F } from "../../styles/theme";

export default function Settings() {
  const [settings, setSettings] = useState({
    emailNotif: true,
    smsNotif: false,
    whatsappNotif: true,
    darkMode: false,
    publicProfile: true,
    showPhone: true,
  });

  const toggle = (key) => setSettings({ ...settings, [key]: !settings[key] });

  const settingItems = [
    { key: "emailNotif",    icon: "📧", label: "Email Notifications",    desc: "Receive updates via email" },
    { key: "smsNotif",      icon: "📱", label: "SMS Notifications",      desc: "Receive SMS for new requests" },
    { key: "whatsappNotif", icon: "💬", label: "WhatsApp Notifications", desc: "Get notified on WhatsApp" },
    { key: "publicProfile", icon: "👁️", label: "Public Profile",         desc: "Allow clients to see your profile" },
    { key: "showPhone",     icon: "📞", label: "Show Phone Number",      desc: "Display phone on public profile" },
    { key: "darkMode",      icon: "🌙", label: "Dark Mode",              desc: "Switch to dark theme" },
  ];

  return (
    <div>
      <SectionTitle>Settings</SectionTitle>
      <Card>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {settingItems.map((item) => (
            <div key={item.key} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderRadius: 10, background: C.grayLt }}>
              <span style={{ fontSize: 20 }}>{item.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, color: C.dark, fontSize: 13 }}>{item.label}</div>
                <div style={{ fontSize: 11, color: C.muted }}>{item.desc}</div>
              </div>
              <Toggle enabled={settings[item.key]} onChange={() => toggle(item.key)} />
            </div>
          ))}
        </div>
      </Card>

      <Card style={{ marginTop: 20 }}>
        <SectionTitle>Account</SectionTitle>
        <div style={{ display: "flex", gap: 10 }}>
          <Button variant="outline">Change Password</Button>
          <Button variant="dangerOutline">Delete Account</Button>
        </div>
      </Card>
    </div>
  );
}
