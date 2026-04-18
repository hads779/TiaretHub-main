import { useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import Overview from "./Overview";
import Requests from "./Requests";
import Services from "./Services";
import Availability from "./Availability";
import Portfolio from "./Portfolio";
import Reviews from "./Reviews";
import Messages from "./Messages";
import Profile from "./Profile";
import Settings from "./Settings";

const NAV = [
  { id: "overview",     icon: "📊", label: "Overview" },
  { id: "requests",     icon: "📬", label: "Requests", badge: 3 },
  { id: "services",     icon: "🛠️", label: "My Services" },
  { id: "availability", icon: "📅", label: "Availability" },
  { id: "portfolio",    icon: "📸", label: "Portfolio" },
  { id: "reviews",      icon: "⭐", label: "Reviews" },
  { id: "messages",     icon: "💬", label: "Messages", badge: 2 },
  { id: "profile",      icon: "👤", label: "Profile" },
  { id: "settings",     icon: "⚙️", label: "Settings" },
];

const SECTIONS = { overview: Overview, requests: Requests, services: Services, availability: Availability, portfolio: Portfolio, reviews: Reviews, messages: Messages, profile: Profile, settings: Settings };

export default function ProviderLayout({ user, onLogout, onHome }) {
  const [active, setActive] = useState("overview");
  const Section = SECTIONS[active] || Overview;

  return (
    <DashboardLayout navItems={NAV} active={active} setActive={setActive} user={{ name: user?.name || "Karim Boudiaf", role: "Service Provider", initials: "KB" }} onLogout={onLogout} onHome={onHome}>
      <Section />
    </DashboardLayout>
  );
}
