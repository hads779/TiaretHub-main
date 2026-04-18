import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { C, F } from "../styles/theme";

const CONVERSATIONS = [
  { id: 1, name: "Sara M.",    last: "Are you still available this weekend?", time: "10:32 AM", unread: 2, avatar: "SM" },
  { id: 2, name: "Rachid B.",  last: "Thank you, great job!", time: "Yesterday", unread: 0, avatar: "RB" },
  { id: 3, name: "Omar T.",    last: "How much would it cost?", time: "Monday", unread: 1, avatar: "OT" },
  { id: 4, name: "Nadia K.",   last: "Can you come tomorrow morning?", time: "Sunday", unread: 0, avatar: "NK" },
];

const DUMMY_CHAT = [
  { from: "them", text: "Hi! Are you available this weekend for a plumbing job?" },
  { from: "me",   text: "Hello! Yes I'm available Saturday afternoon. What's the issue?" },
  { from: "them", text: "I have a leaking pipe under the kitchen sink." },
  { from: "me",   text: "No problem, I can fix that. It usually takes about 1 hour." },
  { from: "them", text: "Are you still available this weekend?" },
];

export default function MessagesPage({ isLoggedIn, logout, currentUser }) {
  const [activeConv, setActiveConv] = useState(CONVERSATIONS[0]);
  const [newMsg, setNewMsg] = useState("");
  const [chat, setChat] = useState(DUMMY_CHAT);
  const navigate = useNavigate();

  if (!isLoggedIn) {
    return (
      <div style={{ fontFamily: F.body, background: C.grayLt, minHeight: "100vh" }}>
        <Navbar isLoggedIn={isLoggedIn} logout={logout} currentUser={currentUser} isDarkBackground={true} />
        <section style={{ background: C.dark, padding: "140px 5% 80px", textAlign: "center" }}>
          <div style={{ fontSize: 64, marginBottom: 24 }}>🔒</div>
          <h1 style={{ fontFamily: F.heading, fontWeight: 800, fontSize: "clamp(2rem, 4vw, 2.6rem)", color: "#fff", marginBottom: 12 }}>Messages</h1>
          <p style={{ color: "#adb5bd", fontSize: 16, maxWidth: 600, margin: "0 auto" }}>Log in to view your messages and chat with service providers in Tiaret.</p>
        </section>
        <div style={{ textAlign: "center", padding: "80px 5%" }}>
          <button onClick={() => navigate("/auth")} style={{
            padding: "14px 36px", borderRadius: 12, border: "none",
            background: C.primary, color: "#fff", fontWeight: 700, fontSize: 15,
            cursor: "pointer", fontFamily: F.body,
          }}>Log In / Sign Up</button>
        </div>
        <Footer />
      </div>
    );
  }

  const sendMessage = () => {
    if (!newMsg.trim()) return;
    setChat(prev => [...prev, { from: "me", text: newMsg }]);
    setNewMsg("");
  };

  return (
    <div style={{ fontFamily: F.body, background: C.grayLt, minHeight: "100vh" }}>
      <Navbar isLoggedIn={isLoggedIn} logout={logout} currentUser={currentUser} isDarkBackground={true} />

      <section style={{ background: C.dark, padding: "140px 5% 60px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20 }}>
          <div>
            <h1 style={{ fontFamily: F.heading, fontWeight: 800, fontSize: "clamp(2rem, 4vw, 2.6rem)", color: "#fff", marginBottom: 8 }}>Messages</h1>
            <p style={{ color: "#adb5bd", fontSize: 14 }}>Manage your conversations with service providers in Tiaret.</p>
          </div>
          <button 
            onClick={() => navigate(`/dashboard/${currentUser?.role}/messages`)}
            style={{ padding: "10px 20px", borderRadius: 10, border: `1px solid ${C.primary}`, background: "rgba(232, 89, 12, 0.1)", color: C.primary, fontWeight: 700, fontSize: 14, cursor: "pointer" }}
          >
            Go to Dashboard View
          </button>
        </div>
      </section>

      <section style={{ padding: "40px 5%", maxWidth: 1000, margin: "0 auto" }}>

        <div style={{ display: "flex", gap: 20, height: 560 }}>
          {/* Conversations list */}
          <div style={{ width: 280, flexShrink: 0, background: "#fff", borderRadius: 16, border: `1px solid ${C.gray}`, overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "16px 20px", borderBottom: `1px solid ${C.gray}`, fontWeight: 800, fontSize: 14, color: C.dark, background: C.grayLt }}>Conversations</div>
            <div style={{ overflowY: "auto", flex: 1 }}>
              {CONVERSATIONS.map(conv => (
                <div key={conv.id} onClick={() => setActiveConv(conv)} style={{
                  padding: "14px 20px", cursor: "pointer", transition: "all 0.15s",
                  background: activeConv.id === conv.id ? C.primaryLt : "transparent",
                  borderLeft: activeConv.id === conv.id ? `4px solid ${C.primary}` : "3px solid transparent",
                  display: "flex", alignItems: "center", gap: 12,
                }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: "50%", flexShrink: 0,
                    background: C.dark, color: "#fff",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontWeight: 700, fontSize: 13,
                  }}>{conv.avatar}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 2 }}>
                      <div style={{ fontWeight: 700, fontSize: 13, color: C.dark }}>{conv.name}</div>
                      <div style={{ fontSize: 10, color: C.muted }}>{conv.time}</div>
                    </div>
                    <div style={{ fontSize: 12, color: C.muted, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{conv.last}</div>
                  </div>
                  {conv.unread > 0 && (
                    <div style={{ background: C.primary, color: "#fff", borderRadius: "50%", width: 18, height: 18, fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      {conv.unread}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Chat window */}
          <div style={{ flex: 1, background: "#fff", borderRadius: 16, border: `1px solid ${C.gray}`, display: "flex", flexDirection: "column", overflow: "hidden" }}>
            {/* Chat header */}
            <div style={{ padding: "16px 20px", borderBottom: `1px solid ${C.gray}`, display: "flex", alignItems: "center", gap: 12, background: C.grayLt }}>
              <div style={{ width: 38, height: 38, borderRadius: "50%", background: C.dark, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13 }}>{activeConv.avatar}</div>
              <div style={{ fontWeight: 700, fontSize: 15, color: C.dark }}>{activeConv.name}</div>
            </div>

            {/* Messages */}
            <div style={{ flex: 1, overflowY: "auto", padding: "24px", display: "flex", flexDirection: "column", gap: 16 }}>
              {chat.map((msg, i) => (
                <div key={i} style={{ display: "flex", justifyContent: msg.from === "me" ? "flex-end" : "flex-start" }}>
                  <div style={{
                    maxWidth: "75%", padding: "12px 18px", borderRadius: 16, fontSize: 14, lineHeight: 1.6,
                    background: msg.from === "me" ? C.primary : C.white,
                    color: msg.from === "me" ? "#fff" : C.dark,
                    boxShadow: msg.from === "me" ? "none" : "0 2px 8px rgba(0,0,0,.05)",
                    borderBottomRightRadius: msg.from === "me" ? 4 : 16,
                    borderBottomLeftRadius: msg.from === "them" ? 4 : 16,
                  }}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div style={{ padding: "16px 20px", borderTop: `1px solid ${C.gray}`, display: "flex", gap: 10, background: C.grayLt }}>
              <input
                value={newMsg}
                onChange={e => setNewMsg(e.target.value)}
                onKeyDown={e => e.key === "Enter" && sendMessage()}
                placeholder="Type a message..."
                style={{ flex: 1, padding: "12px 16px", borderRadius: 12, border: `2px solid ${C.gray}`, fontSize: 14, fontFamily: F.body, outline: "none" }}
              />
              <button onClick={sendMessage} style={{
                padding: "12px 24px", borderRadius: 12, border: "none",
                background: C.primary, color: "#fff", fontWeight: 700, fontSize: 14,
                cursor: "pointer", fontFamily: F.body,
              }}>Send</button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}