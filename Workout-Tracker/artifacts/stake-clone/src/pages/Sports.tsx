import React, { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { SearchIcon, SportsIcon, ChevronLeftIcon, ChevronRightIcon } from "@/components/StakeIcons";

const SHIELD_IMG = "https://cdn.sanity.io/images/tdrhge4k/stake-com-production/c0e272f35d9342b9ebd1d238efbded5fae26f94f-1080x1080.png";

type SportsTab = "home" | "live";

function MoneyIcon({ size = 18, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
    </svg>
  );
}

function LiveIcon({ size = 16, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="2" y="4" width="20" height="14" rx="2" stroke={color} strokeWidth="1.8" />
      <path d="M10 9.5l5 2.5-5 2.5V9.5z" fill={color} />
    </svg>
  );
}

function GroupIcon({ size = 14, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
    </svg>
  );
}

function TrendSmallIcon({ size = 14, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <polyline points="22,7 13.5,15.5 8.5,10.5 2,17" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="16,7 22,7 22,13" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const MATCHES = [
  {
    timeLabel: "4h",
    badge: "SGM",
    viewers: "9,881",
    team1: "Germany",
    team2: "Finland",
    flag1: "🇩🇪",
    flag2: "🇫🇮",
    sport: "Soccer",
    live: false,
    odds: ["2.20", "3.40", "3.10"],
  },
  {
    timeLabel: "LIVE",
    badge: "SGM",
    viewers: "14,220",
    team1: "Real Madrid",
    team2: "Barcelona",
    flag1: "🇪🇸",
    flag2: "🇪🇸",
    sport: "Soccer",
    live: true,
    odds: ["1.95", "3.20", "2.10"],
  },
  {
    timeLabel: "2h",
    badge: "SGM",
    viewers: "6,502",
    team1: "Lakers",
    team2: "Warriors",
    flag1: "🇺🇸",
    flag2: "🇺🇸",
    sport: "Basketball",
    live: false,
    odds: ["1.55", "", "2.50"],
  },
  {
    timeLabel: "Tomorrow",
    badge: null,
    viewers: "3,109",
    team1: "Djokovic N.",
    team2: "Alcaraz C.",
    flag1: "🇷🇸",
    flag2: "🇪🇸",
    sport: "Tennis",
    live: false,
    odds: ["1.70", "", "2.20"],
  },
];

function MatchCard({ match }: { match: typeof MATCHES[0] }) {
  const [selectedOdd, setSelectedOdd] = useState<number | null>(null);
  const odds = match.odds.filter(Boolean);

  return (
    <div
      style={{
        backgroundColor: "#1a2c38",
        borderRadius: "14px",
        padding: "12px 14px 14px",
        cursor: "pointer",
      }}
    >
      {/* Top row */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span
            style={{
              backgroundColor: match.live ? "#e53935" : "rgba(255,255,255,0.1)",
              color: "#fff",
              fontSize: "10px",
              fontWeight: 700,
              padding: "3px 7px",
              borderRadius: "5px",
              letterSpacing: "0.03em",
            }}
          >
            {match.timeLabel}
          </span>
          <TrendSmallIcon size={13} color="#8fa3b1" />
          {match.badge && (
            <span
              style={{
                backgroundColor: "rgba(255,255,255,0.1)",
                color: "#8fa3b1",
                fontSize: "10px",
                fontWeight: 700,
                padding: "3px 7px",
                borderRadius: "5px",
              }}
            >
              {match.badge}
            </span>
          )}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
          <GroupIcon size={13} color="#8fa3b1" />
          <span style={{ color: "#8fa3b1", fontSize: "11px" }}>{match.viewers}</span>
          <span style={{ fontSize: "13px" }}>
            {match.sport === "Soccer" ? "⚽" : match.sport === "Basketball" ? "🏀" : match.sport === "Tennis" ? "🎾" : "⚽"}
          </span>
        </div>
      </div>

      {/* Teams */}
      <div style={{ marginBottom: "12px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "5px" }}>
          <span style={{ fontSize: "18px" }}>{match.flag1}</span>
          <span style={{ color: "#fff", fontWeight: 600, fontSize: "15px" }}>{match.team1}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "18px" }}>{match.flag2}</span>
          <span style={{ color: "#fff", fontWeight: 600, fontSize: "15px" }}>{match.team2}</span>
        </div>
      </div>

      {/* Odds */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "6px" }}>
        {match.live
          ? ["1", "2"].map((label, i) => (
              <button
                key={i}
                onClick={() => setSelectedOdd(i)}
                style={{
                  padding: "9px 6px",
                  borderRadius: "10px",
                  border: "none",
                  backgroundColor: selectedOdd === i ? "#1475e1" : "#253648",
                  color: selectedOdd === i ? "#fff" : "#8fa3b1",
                  cursor: "pointer",
                  fontSize: "13px",
                  fontWeight: 700,
                  gridColumn: i === 0 ? "span 1" : "span 2",
                }}
              >
                <span style={{ color: selectedOdd === i ? "rgba(255,255,255,0.7)" : "#5e7a8f", fontSize: "10px", marginRight: "4px" }}>
                  {label}
                </span>
                {odds[i]}
              </button>
            ))
          : match.odds.map((odd, i) => (
              odd ? (
                <button
                  key={i}
                  onClick={() => setSelectedOdd(i)}
                  style={{
                    padding: "9px 6px",
                    borderRadius: "10px",
                    border: "none",
                    backgroundColor: selectedOdd === i ? "#1475e1" : "#253648",
                    color: selectedOdd === i ? "#fff" : "#8fa3b1",
                    cursor: "pointer",
                    fontSize: "13px",
                    fontWeight: 700,
                  }}
                >
                  <span style={{ color: selectedOdd === i ? "rgba(255,255,255,0.7)" : "#5e7a8f", fontSize: "10px", display: "block", marginBottom: "1px" }}>
                    {i === 0 ? "1" : i === 1 ? "X" : "2"}
                  </span>
                  {odd}
                </button>
              ) : (
                <div key={i} style={{ padding: "9px 6px", borderRadius: "10px", backgroundColor: "#253648", textAlign: "center" }}>
                  <span style={{ color: "#5e7a8f", fontSize: "13px" }}>—</span>
                </div>
              )
            ))
        }
      </div>
    </div>
  );
}

export default function Sports() {
  const [activeTab, setActiveTab] = useState<SportsTab>("home");
  const [matchPage, setMatchPage] = useState(0);

  const pageMatches = MATCHES.slice(matchPage * 2, matchPage * 2 + 2);

  return (
    <AppLayout>
      <div style={{ minHeight: "100%" }}>

        {/* ── Stake Shield promo ── */}
        <div
          style={{
            margin: "12px 12px 0",
            borderRadius: "16px",
            overflow: "hidden",
            background: "linear-gradient(135deg,#1a3555 0%,#0e1f35 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "18px 14px 18px 18px",
            minHeight: "140px",
          }}
        >
          <div style={{ flex: 1, zIndex: 1 }}>
            <div
              style={{
                display: "inline-flex",
                padding: "3px 10px",
                borderRadius: "100px",
                backgroundColor: "rgba(255,255,255,0.15)",
                color: "#fff",
                fontSize: "11px",
                fontWeight: 700,
                marginBottom: "10px",
                border: "1px solid rgba(255,255,255,0.15)",
              }}
            >
              New Feature
            </div>
            <div style={{ color: "#fff", fontWeight: 900, fontSize: "20px", lineHeight: 1.15, marginBottom: "6px" }}>
              Stake Shield
            </div>
            <div style={{ color: "rgba(255,255,255,0.65)", fontSize: "13px", marginBottom: "14px" }}>
              Add 3+ legs to enable<br />Stake Shield
            </div>
            <button
              style={{
                background: "none",
                border: "1.5px solid rgba(255,255,255,0.7)",
                borderRadius: "100px",
                color: "#fff",
                fontSize: "13px",
                fontWeight: 700,
                padding: "8px 18px",
                cursor: "pointer",
              }}
            >
              View More Info
            </button>
          </div>
          <div style={{ width: "110px", height: "110px", flexShrink: 0, marginLeft: "10px" }}>
            <img
              src={SHIELD_IMG}
              alt="Stake Shield"
              style={{ width: "100%", height: "100%", objectFit: "contain", borderRadius: "14px" }}
              onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
            />
          </div>
        </div>

        {/* ── Search ── */}
        <div style={{ padding: "14px 12px 0" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              backgroundColor: "#1a2c38",
              borderRadius: "12px",
              padding: "12px 14px",
            }}
          >
            <SearchIcon size={17} color="#5e7a8f" />
            <span style={{ color: "#5e7a8f", fontSize: "14px" }}>Search your game or event</span>
          </div>
        </div>

        {/* ── Tabs ── */}
        <div style={{ padding: "12px 12px 0", display: "flex", gap: "8px" }}>
          <button
            onClick={() => setActiveTab("home")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "7px",
              padding: "10px 16px",
              borderRadius: "100px",
              backgroundColor: activeTab === "home" ? "#253648" : "transparent",
              color: activeTab === "home" ? "#fff" : "#5e7a8f",
              border: "none",
              cursor: "pointer",
              fontWeight: 700,
              fontSize: "14px",
            }}
          >
            <SportsIcon size={16} color={activeTab === "home" ? "#fff" : "#5e7a8f"} />
            Sports Home
          </button>
          <button
            onClick={() => setActiveTab("live")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "7px",
              padding: "10px 16px",
              borderRadius: "100px",
              backgroundColor: activeTab === "live" ? "#253648" : "transparent",
              color: activeTab === "live" ? "#fff" : "#5e7a8f",
              border: "none",
              cursor: "pointer",
              fontWeight: 700,
              fontSize: "14px",
            }}
          >
            <LiveIcon size={16} color={activeTab === "live" ? "#fff" : "#5e7a8f"} />
            Live Betting
          </button>
        </div>
        {/* Tab line */}
        <div style={{ margin: "0 12px", height: "2px", background: "rgba(255,255,255,0.07)", borderRadius: 1, marginTop: "4px" }}>
          <div style={{
            height: "2px",
            width: "115px",
            background: "#fff",
            borderRadius: 1,
            marginLeft: activeTab === "home" ? 0 : "115px",
            transition: "margin-left 0.2s",
          }} />
        </div>

        {/* ── Top Matches ── */}
        <div style={{ padding: "16px 12px 0" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
              <MoneyIcon size={17} color="#5e7a8f" />
              <span style={{ color: "#fff", fontWeight: 800, fontSize: "16px" }}>Top Matches</span>
            </div>
            <div style={{ display: "flex", gap: "6px" }}>
              <button
                onClick={() => setMatchPage((p) => Math.max(0, p - 1))}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  backgroundColor: "#1a2c38",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <ChevronLeftIcon size={16} color="#8fa3b1" />
              </button>
              <button
                onClick={() => setMatchPage((p) => Math.min(Math.ceil(MATCHES.length / 2) - 1, p + 1))}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  backgroundColor: "#1a2c38",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <ChevronRightIcon size={16} color="#8fa3b1" />
              </button>
            </div>
          </div>

          {/* Match cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", paddingBottom: "16px" }}>
            {pageMatches.map((match, i) => (
              <MatchCard key={i} match={match} />
            ))}
          </div>

          {/* ── More sports ── */}
          <div style={{ height: 1, background: "rgba(255,255,255,0.06)", margin: "4px 0 16px" }} />
          {[
            { name: "Soccer", flag: "⚽", count: "1,240 matches" },
            { name: "Basketball", flag: "🏀", count: "342 matches" },
            { name: "Tennis", flag: "🎾", count: "580 matches" },
            { name: "Cricket", flag: "🏏", count: "89 matches" },
            { name: "Ice Hockey", flag: "🏒", count: "124 matches" },
            { name: "Esports", flag: "🎮", count: "210 matches" },
          ].map((sport, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 2px",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
                cursor: "pointer",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ fontSize: "20px" }}>{sport.flag}</span>
                <span style={{ color: "#fff", fontWeight: 600, fontSize: "14px" }}>{sport.name}</span>
              </div>
              <span style={{ color: "#5e7a8f", fontSize: "12px" }}>{sport.count}</span>
            </div>
          ))}
        </div>

      </div>
    </AppLayout>
  );
}
