import React from "react";
import { Link, useLocation } from "wouter";
import { CasinoIcon, BetslipIcon, SportsIcon, ChatIcon } from "@/components/StakeIcons";

/* ── Browse icon (Stake's custom browse/list icon) ── */
function BrowseIcon({ size = 22, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="4.5" width="4.5" height="4.5" rx="1.2" fill={color} />
      <rect x="9.5" y="5.5" width="11.5" height="2.2" rx="1.1" fill={color} />
      <rect x="3" y="10.5" width="4.5" height="4.5" rx="1.2" fill={color} />
      <rect x="9.5" y="11.5" width="9" height="2.2" rx="1.1" fill={color} />
      <rect x="3" y="16.5" width="4.5" height="3" rx="1.2" fill={color} />
      <rect x="9.5" y="17" width="11.5" height="2.2" rx="1.1" fill={color} />
    </svg>
  );
}

/* ── Header ── */
export function Header() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "#0f212e",
        padding: "10px 14px",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <Link href="/">
        <span className="stake-logo" style={{ fontSize: "1.9rem", cursor: "pointer" }}>Stake</span>
      </Link>
      <div style={{ display: "flex", gap: "8px" }}>
        <button
          style={{
            backgroundColor: "#2d4255",
            color: "#ffffff",
            border: "none",
            borderRadius: "8px",
            padding: "9px 20px",
            fontWeight: 700,
            fontSize: "14px",
            cursor: "pointer",
          }}
        >
          Login
        </button>
        <button
          style={{
            backgroundColor: "#1475e1",
            color: "#ffffff",
            border: "none",
            borderRadius: "8px",
            padding: "9px 20px",
            fontWeight: 700,
            fontSize: "14px",
            cursor: "pointer",
          }}
        >
          Register
        </button>
      </div>
    </header>
  );
}

/* ── Bottom Nav ── */
const NAV_ITEMS = [
  { href: "/", Icon: BrowseIcon, label: "Browse" },
  { href: "/casino", Icon: CasinoIcon, label: "Casino" },
  { href: "/bets", Icon: BetslipIcon, label: "Bet Slip" },
  { href: "/sports", Icon: SportsIcon, label: "Sports" },
  { href: "/chat", Icon: ChatIcon, label: "Chat" },
];

export function BottomNav() {
  const [location] = useLocation();

  return (
    <nav
      style={{
        position: "fixed",
        bottom: 0,
        width: "100%",
        maxWidth: "430px",
        display: "flex",
        alignItems: "stretch",
        zIndex: 50,
        backgroundColor: "#0f212e",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      {NAV_ITEMS.map(({ href, Icon, label }) => {
        const isActive = location === href || (href !== "/" && location.startsWith(href));
        return (
          <Link key={href} href={href} style={{ flex: 1, display: "block" }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                paddingTop: "10px",
                paddingBottom: "12px",
                cursor: "pointer",
                position: "relative",
              }}
            >
              {/* Active top bar indicator */}
              {isActive && (
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "28px",
                    height: "2px",
                    backgroundColor: "#ffffff",
                    borderRadius: "0 0 2px 2px",
                  }}
                />
              )}
              <Icon size={21} color={isActive ? "#ffffff" : "#5e7a8f"} />
              <span
                style={{
                  fontSize: "9.5px",
                  fontWeight: isActive ? 700 : 400,
                  color: isActive ? "#ffffff" : "#5e7a8f",
                  marginTop: "3px",
                  letterSpacing: "0.01em",
                  lineHeight: 1,
                  whiteSpace: "nowrap",
                }}
              >
                {label}
              </span>
            </div>
          </Link>
        );
      })}
    </nav>
  );
}

/* ── Layout ── */
export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        minHeight: "100dvh",
        display: "flex",
        justifyContent: "center",
        backgroundColor: "#070f18",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "430px",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 0 60px rgba(0,0,0,0.8)",
          backgroundColor: "#0f212e",
        }}
      >
        <Header />
        <main
          className="no-scrollbar"
          style={{
            flex: 1,
            overflowY: "auto",
            paddingBottom: "68px",
          }}
        >
          {children}
        </main>
        <BottomNav />
      </div>
    </div>
  );
}
