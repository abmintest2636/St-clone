import React, { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { SearchIcon, CasinoIcon } from "@/components/StakeIcons";

/* ── promo carousel data ── */
const PROMOS = [
  {
    badge: "Only on Stake",
    badgeColor: "#00c9a7",
    title: "Five Horsemen",
    subtitle: "Let the Reign Begin",
    btn: "Play Now!",
    img: "https://cdn.sanity.io/images/tdrhge4k/stake-com-production/3723e15db9b94c7da070735fe19336cbac908d09-1080x1080.png",
    bg: "linear-gradient(135deg,#1a2c50 0%,#0d1a2e 100%)",
  },
  {
    badge: "New Feature",
    badgeColor: "#1475e1",
    title: "Stake Shield",
    subtitle: "Add 3+ legs to enable",
    btn: "View More Info",
    img: "https://cdn.sanity.io/images/tdrhge4k/stake-com-production/c0e272f35d9342b9ebd1d238efbded5fae26f94f-1080x1080.png",
    bg: "linear-gradient(135deg,#1a3555 0%,#0e1f35 100%)",
  },
  {
    badge: "Promotion",
    badgeColor: "#9b59b6",
    title: "$150,000 Wheel Wars",
    subtitle: "Monthly prize pool",
    btn: "Play Now!",
    img: "https://cdn.sanity.io/images/tdrhge4k/stake-com-production/2de70978c2cd97b5d72b79421e89769bcecbf3af-500x500.png",
    bg: "linear-gradient(135deg,#2d1b69 0%,#11095a 100%)",
  },
];

/* ── Stake Originals game data ── */
const ORIGINALS = [
  {
    title: "DICE",
    img: "https://mediumrare.imgix.net/6f4493246beae78c8e4f2a0d1ac6ed4ea36119fd26a113ae99d74811be24898e?w=180&h=240&fit=crop&auto=format",
    bg: "linear-gradient(160deg,#7c3aed,#4c1d95)",
  },
  {
    title: "MINES",
    img: "https://mediumrare.imgix.net/b87d21f85034f69f338f04a56205fccbb9bbbfd1682780679ce5c3194f34e2cc?w=180&h=240&fit=crop&auto=format",
    bg: "linear-gradient(160deg,#16a34a,#14532d)",
  },
  {
    title: "PLINKO",
    img: "https://mediumrare.imgix.net/3cfaf6a399dfbe852396cfb7e1af587ea8d22d1cdf18c55c1c98c708dbd4e5d8?w=180&h=240&fit=crop&auto=format",
    bg: "linear-gradient(160deg,#d97706,#92400e)",
    badge: "10000×",
  },
];

const TRENDING = [
  { title: "GATES OF OLYMPUS 1000", img: "https://mediumrare.imgix.net/fdf333e96a5e21555bbb4e9e04a3ee4e1986c9cca9aa75141597041cc8334d23?w=180&h=236&fit=min&auto=format", players: 598 },
  { title: "SUGAR RUSH 1000", img: "https://mediumrare.imgix.net/14d5410c6cf4c303d291262a10e949dc14b0ac2eca2a7a730b0401919c01358e?w=180&h=236&fit=min&auto=format", players: 443 },
  { title: "GATES OF HEAVEN 1000", img: "https://mediumrare.imgix.net/0aea6a13c0b3f15d415939a82159e012fc737c70c60650e1162aaa1d6c292dae?w=180&h=236&fit=min&auto=format", players: 232 },
  { title: "SWEET BONANZA 1000", img: "https://mediumrare.imgix.net/73754d4bf421b78fbd3895bbc7890d379797588cb699d6cbe47f3656aa93613b?w=180&h=236&fit=min&auto=format", players: 344 },
  { title: "MOTHERCLUCKER", img: "https://mediumrare.imgix.net/5a225d731c36738d71ac2e8681d889fc246791b0c8815418f97bde9c22500201?w=180&h=236&fit=min&auto=format", players: 127 },
  { title: "ENHANCED RTP ZEUS", img: "https://mediumrare.imgix.net/73318f9e220e1637c4b11338d10f377cd997d0232636f5f5a1940167ad0451cd?w=180&h=236&fit=min&auto=format", players: 219 },
];

type CasinoTab = "home" | "originals";

function SOnlyIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" fill="#00c9a7" />
      <text x="12" y="16.5" textAnchor="middle" fontSize="11" fontWeight="900" fill="white" fontFamily="Arial">S</text>
    </svg>
  );
}

function FlameIcon({ size = 16, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M12 2c0 0-5 4.5-5 10a5 5 0 0010 0C17 6.5 12 2 12 2zm0 14c-1.66 0-3-1.34-3-3 0-2.5 3-6 3-6s3 3.5 3 6c0 1.66-1.34 3-3 3z" />
    </svg>
  );
}

function OriginalCard({ game }: { game: typeof ORIGINALS[0] }) {
  const [err, setErr] = useState(false);
  return (
    <div
      style={{
        borderRadius: "12px",
        overflow: "hidden",
        cursor: "pointer",
        position: "relative",
        aspectRatio: "3/4",
        background: game.bg,
      }}
    >
      {!err ? (
        <img
          src={game.img}
          alt={game.title}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          onError={() => setErr(true)}
        />
      ) : null}
      {/* Overlay with game name */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "8px",
          background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 55%)",
        }}
      >
        {game.badge && (
          <div
            style={{
              position: "absolute",
              top: "8px",
              right: "8px",
              backgroundColor: "rgba(0,0,0,0.6)",
              color: "#fff",
              fontSize: "10px",
              fontWeight: 800,
              padding: "3px 6px",
              borderRadius: "6px",
            }}
          >
            {game.badge}
          </div>
        )}
        <span
          style={{
            color: "#ffffff",
            fontWeight: 900,
            fontSize: "15px",
            letterSpacing: "0.04em",
            textShadow: "0 1px 4px rgba(0,0,0,0.8)",
          }}
        >
          {game.title}
        </span>
      </div>
    </div>
  );
}

function TrendingCard({ game }: { game: typeof TRENDING[0] }) {
  const [err, setErr] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px", cursor: "pointer" }}>
      <div style={{ borderRadius: "10px", overflow: "hidden", aspectRatio: "3/4", background: "#1a2c38" }}>
        {!err ? (
          <img
            src={game.img}
            alt={game.title}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            onError={() => setErr(true)}
          />
        ) : (
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "flex-end", padding: "8px", background: "linear-gradient(135deg,#1a3555,#0e1f35)" }}>
            <span style={{ color: "#fff", fontSize: "10px", fontWeight: 700 }}>{game.title}</span>
          </div>
        )}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "6px",
          padding: "6px",
          borderRadius: "8px",
          backgroundColor: "#1a2c38",
        }}
      >
        <span style={{ width: "7px", height: "7px", borderRadius: "50%", backgroundColor: "#00c74d", flexShrink: 0 }} />
        <span style={{ color: "#8fa3b1", fontSize: "10px", fontWeight: 500 }}>{game.players} playing</span>
      </div>
    </div>
  );
}

export default function Casino() {
  const [promoIdx, setPromoIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<CasinoTab>("home");
  const [query, setQuery] = useState("");

  const promo = PROMOS[promoIdx];

  return (
    <AppLayout>
      <div style={{ minHeight: "100%" }}>

        {/* ── Promo carousel ── */}
        <div
          style={{
            margin: "12px 12px 0",
            borderRadius: "16px",
            overflow: "hidden",
            background: promo.bg,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "18px 14px 18px 18px",
            minHeight: "140px",
            position: "relative",
          }}
        >
          {/* Left side */}
          <div style={{ flex: 1, minWidth: 0, zIndex: 1 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "3px 10px",
                borderRadius: "100px",
                backgroundColor: promo.badgeColor,
                color: "#fff",
                fontSize: "11px",
                fontWeight: 700,
                marginBottom: "10px",
              }}
            >
              {promo.badge}
            </div>
            <div
              style={{
                color: "#fff",
                fontWeight: 900,
                fontSize: "20px",
                lineHeight: 1.15,
                marginBottom: "6px",
              }}
            >
              {promo.title}
            </div>
            <div style={{ color: "rgba(255,255,255,0.65)", fontSize: "13px", marginBottom: "14px" }}>
              {promo.subtitle}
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
              {promo.btn}
            </button>
          </div>
          {/* Right image */}
          <div style={{ width: "110px", height: "110px", flexShrink: 0, marginLeft: "10px" }}>
            <img
              src={promo.img}
              alt={promo.title}
              style={{ width: "100%", height: "100%", objectFit: "contain", borderRadius: "14px" }}
              onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
            />
          </div>
          {/* Dot nav */}
          <div style={{ position: "absolute", bottom: "12px", left: "18px", display: "flex", gap: "5px" }}>
            {PROMOS.map((_, i) => (
              <button
                key={i}
                onClick={() => setPromoIdx(i)}
                style={{
                  width: i === promoIdx ? 18 : 6,
                  height: 6,
                  borderRadius: 3,
                  backgroundColor: i === promoIdx ? "#fff" : "rgba(255,255,255,0.35)",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                  transition: "all 0.2s",
                }}
              />
            ))}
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
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search your game or event"
              style={{
                background: "none",
                border: "none",
                outline: "none",
                color: "#fff",
                fontSize: "14px",
                width: "100%",
              }}
            />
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
            <CasinoIcon size={16} color={activeTab === "home" ? "#fff" : "#5e7a8f"} />
            Casino Home
          </button>
          <button
            onClick={() => setActiveTab("originals")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "7px",
              padding: "10px 16px",
              borderRadius: "100px",
              backgroundColor: activeTab === "originals" ? "#253648" : "transparent",
              color: activeTab === "originals" ? "#fff" : "#5e7a8f",
              border: "none",
              cursor: "pointer",
              fontWeight: 700,
              fontSize: "14px",
            }}
          >
            <SOnlyIcon size={16} />
            Only on Stake
          </button>
        </div>
        {/* Tab bottom line */}
        <div style={{ margin: "0 12px", height: "2px", background: "rgba(255,255,255,0.07)", borderRadius: 1, marginTop: "4px" }}>
          <div style={{
            height: "2px",
            width: "120px",
            background: "#fff",
            borderRadius: 1,
            marginLeft: activeTab === "home" ? 0 : "120px",
            transition: "margin-left 0.2s",
          }} />
        </div>

        {/* ── Stake Originals ── */}
        <div style={{ padding: "16px 12px 0" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
              <FlameIcon size={18} color="#f97316" />
              <span style={{ color: "#fff", fontWeight: 800, fontSize: "16px" }}>Stake Originals</span>
            </div>
            <button style={{ background: "none", border: "none", cursor: "pointer", color: "#5e7a8f", fontSize: "13px", fontWeight: 600 }}>
              View All
            </button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
            {ORIGINALS.map((g, i) => <OriginalCard key={i} game={g} />)}
          </div>
        </div>

        {/* ── Divider ── */}
        <div style={{ height: 1, background: "rgba(255,255,255,0.06)", margin: "16px 0" }} />

        {/* ── Trending Games ── */}
        <div style={{ padding: "0 12px 16px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
            <span style={{ color: "#fff", fontWeight: 800, fontSize: "16px" }}>Trending Games</span>
            <button style={{ background: "none", border: "none", cursor: "pointer", color: "#5e7a8f", fontSize: "13px", fontWeight: 600 }}>
              View All
            </button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
            {TRENDING.map((g, i) => <TrendingCard key={i} game={g} />)}
          </div>
          <button
            style={{
              width: "100%",
              marginTop: "12px",
              padding: "12px",
              backgroundColor: "transparent",
              border: "none",
              color: "#8fa3b1",
              fontSize: "13px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Load More
          </button>
        </div>

      </div>
    </AppLayout>
  );
}
