import React, { useState, useRef, useEffect } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { BetslipIcon, ChevronDownIcon, CrossIcon } from "@/components/StakeIcons";

/* ── Types ── */
interface Message {
  id: number;
  type: "user" | "star";
  initials?: string;
  bgColor?: string;
  initialsColor?: string;
  username: string;
  usernameColor: string;
  text: string;
  mentions?: string[];
}

/* ── Initial messages ── */
const INITIAL: Message[] = [
  { id: 1, type: "user", initials: "CM", bgColor: "#00897b", initialsColor: "#fff", username: "KatarinaDo", usernameColor: "#f59e0b", text: "time to put some music on" },
  { id: 2, type: "star", username: "Queen0612", usernameColor: "#8fa3b1", text: "zaljubljeno hahaaaaaaa", mentions: ["@Marie1701"] },
  { id: 3, type: "star", username: "jaguaregoz1", usernameColor: "#8fa3b1", text: "Am doing ok sleeping more now... Something happened yesterday but can't talk about it here", mentions: ["@MarkoCo"] },
  { id: 4, type: "star", username: "Kurniak", usernameColor: "#8fa3b1", text: "🍺🍺🧀🧀" },
  { id: 5, type: "user", initials: "MC", bgColor: "#6c3dd3", initialsColor: "#fff", username: "MarkoCo", usernameColor: "#3b82f6", text: "I thougth he was your king", mentions: ["@Queen0612"] },
  { id: 6, type: "star", username: "StakePro", usernameColor: "#8fa3b1", text: "Who's winning tonight? 🎰" },
  { id: 7, type: "user", initials: "DH", bgColor: "#1d4ed8", initialsColor: "#fff", username: "DiamondHands", usernameColor: "#22c55e", text: "Gates of Olympus is hitting today!!" },
];

function StarRankIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="11" fill="#1a2c38" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
      <path d="M12 5l1.8 3.6L18 9.3l-3 2.9.7 4.1L12 14.4l-3.7 1.9.7-4.1-3-2.9 4.2-.7z" fill="#f59e0b" />
    </svg>
  );
}

function AvatarCircle({ msg }: { msg: Message }) {
  if (msg.type === "star") {
    return <StarRankIcon size={22} />;
  }
  return (
    <div
      style={{
        width: 22,
        height: 22,
        borderRadius: "50%",
        backgroundColor: msg.bgColor,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <span style={{ color: msg.initialsColor, fontSize: "8px", fontWeight: 800, letterSpacing: "0.02em" }}>
        {msg.initials}
      </span>
    </div>
  );
}

function MessageText({ text, mentions }: { text: string; mentions?: string[] }) {
  if (!mentions?.length) return <span>{text}</span>;
  let remaining = text;
  const parts: React.ReactNode[] = [];
  let key = 0;
  mentions.forEach((mention) => {
    const idx = remaining.indexOf(mention);
    if (idx >= 0) {
      if (idx > 0) parts.push(<span key={key++}>{remaining.slice(0, idx)}</span>);
      parts.push(
        <span
          key={key++}
          style={{
            backgroundColor: "rgba(20,117,225,0.25)",
            color: "#60a5fa",
            borderRadius: "4px",
            padding: "0 4px",
            fontSize: "13px",
          }}
        >
          {mention}
        </span>
      );
      remaining = remaining.slice(idx + mention.length);
    }
  });
  if (remaining) parts.push(<span key={key++}>{remaining}</span>);
  return <>{parts}</>;
}

export default function Chat() {
  const [messages, setMessages] = useState(INITIAL);
  const [input, setInput] = useState("");
  const [charCount, setCharCount] = useState(160);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const newMsg: Message = {
      id: Date.now(),
      type: "user",
      initials: "YO",
      bgColor: "#1475e1",
      initialsColor: "#fff",
      username: "You",
      usernameColor: "#1475e1",
      text: input.trim(),
    };
    setMessages((prev) => [...prev, newMsg]);
    setInput("");
    setCharCount(160);
  };

  const handleInputChange = (val: string) => {
    setInput(val.slice(0, 160));
    setCharCount(160 - val.slice(0, 160).length);
  };

  return (
    <AppLayout>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          height: "calc(100dvh - 118px)",
        }}
      >
        {/* ── Language header ── */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 16px",
            borderBottom: "1px solid rgba(255,255,255,0.07)",
            backgroundColor: "#0f212e",
          }}
        >
          <button
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
            }}
          >
            <span style={{ fontSize: "16px" }}>🇬🇧</span>
            <span style={{ color: "#fff", fontWeight: 600, fontSize: "14px" }}>English</span>
            <ChevronDownIcon size={14} color="#8fa3b1" />
          </button>
          <button style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
            <CrossIcon size={18} color="#8fa3b1" />
          </button>
        </div>

        {/* ── Message list ── */}
        <div
          ref={listRef}
          className="no-scrollbar"
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "12px 12px 8px",
          }}
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              style={{
                display: "flex",
                gap: "8px",
                marginBottom: "12px",
                alignItems: "flex-start",
              }}
            >
              <div style={{ paddingTop: "1px", flexShrink: 0 }}>
                <AvatarCircle msg={msg} />
              </div>
              <div
                style={{
                  backgroundColor: "#1a2c38",
                  borderRadius: "4px 12px 12px 12px",
                  padding: "8px 12px",
                  maxWidth: "85%",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <span style={{ color: msg.usernameColor, fontWeight: 700, fontSize: "12px", marginRight: "6px" }}>
                  {msg.username}:
                </span>
                <span style={{ color: "rgba(255,255,255,0.85)", fontSize: "13px", lineHeight: 1.5 }}>
                  <MessageText text={msg.text} mentions={msg.mentions} />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* ── Input area ── */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.07)",
            backgroundColor: "#0f212e",
          }}
        >
          {/* Input field */}
          <div style={{ padding: "10px 12px 4px", display: "flex", alignItems: "center", gap: "8px" }}>
            <input
              value={input}
              onChange={(e) => handleInputChange(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type your message"
              style={{
                flex: 1,
                backgroundColor: "#1a2c38",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "10px",
                padding: "11px 14px",
                color: "#fff",
                fontSize: "14px",
                outline: "none",
              }}
            />
            <button
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "8px",
                fontSize: "18px",
              }}
            >
              😊
            </button>
          </div>

          {/* Bottom bar: online + char count + betslip + Send */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "6px 12px 14px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "5px", flex: 1 }}>
              <span style={{ width: "7px", height: "7px", borderRadius: "50%", backgroundColor: "#22c55e", flexShrink: 0 }} />
              <span style={{ color: "#8fa3b1", fontSize: "12px" }}>Online: 105,550</span>
            </div>
            <span style={{ color: "#8fa3b1", fontSize: "12px" }}>{charCount}</span>
            <button
              style={{
                width: 36,
                height: 36,
                borderRadius: "8px",
                backgroundColor: "#1a2c38",
                border: "1px solid rgba(255,255,255,0.08)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <BetslipIcon size={16} color="#8fa3b1" />
            </button>
            <button
              onClick={handleSend}
              style={{
                padding: "9px 20px",
                backgroundColor: "#1475e1",
                border: "none",
                borderRadius: "10px",
                color: "#fff",
                fontSize: "14px",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
