import React from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { BetslipIcon, ChevronDownIcon, CrossIcon, USDTIcon } from "@/components/StakeIcons";

function GearIcon({ size = 20, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6m7.26-1.92 1.84-1.69L19 4.25l-2.22.8a.994.994 0 0 1-1.32-.74L15 2H9l-.52 2.59c-.12.58-.71.94-1.28.76l-2.52-.79-2.9 5.26 1.91 1.61c.46.39.48 1.09.03 1.5l-1.84 1.69 3.1 5.14 2.22-.8c.58-.21 1.2.14 1.32.74l.46 2.31h6l.52-2.59c.12-.58.71-.94 1.28-.76l2.52.79 2.9-5.26z" />
    </svg>
  );
}

/* ── Empty Bet Slip illustration ── */
function EmptySlipIllustration() {
  return (
    <svg width="120" height="140" viewBox="0 0 120 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Clipboard body */}
      <rect x="20" y="20" width="80" height="90" rx="8" fill="#1a2c38" />
      {/* Horizontal lines */}
      <rect x="32" y="50" width="56" height="5" rx="2.5" fill="#253648" />
      <rect x="32" y="62" width="40" height="5" rx="2.5" fill="#253648" />
      <rect x="32" y="74" width="48" height="5" rx="2.5" fill="#253648" />
      <rect x="32" y="86" width="30" height="5" rx="2.5" fill="#253648" />
      {/* Soccer ball */}
      <circle cx="75" cy="36" r="18" fill="#253648" />
      <circle cx="75" cy="36" r="18" stroke="#2d4255" strokeWidth="1.5" />
      {/* Ball pentagons */}
      <path d="M75 24l4 3-1.5 5h-5L71 27z" fill="#3d5570" />
      <path d="M83 29l3 4-3 4-4-1.5-.5-5z" fill="#3d5570" />
      <path d="M81 42l-3 3-4-1 .5-5 4-1.5z" fill="#3d5570" />
      <path d="M69 43l-3-2 1-5 4-.5 2 4z" fill="#3d5570" />
      <path d="M65 31l2-4 5 .5.5 4-3 3z" fill="#3d5570" />
      {/* Grass */}
      <rect x="15" y="105" width="90" height="20" rx="5" fill="#1a3a1a" />
      <rect x="15" y="105" width="90" height="8" rx="4" fill="#1e4d1e" />
    </svg>
  );
}

export default function BetSlip() {
  return (
    <AppLayout>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          height: "calc(100dvh - 118px)",
          backgroundColor: "#0f212e",
        }}
      >
        {/* ── Sub-header: Bet Slip title ── */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "14px 16px",
            borderBottom: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <button
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
            }}
          >
            <BetslipIcon size={20} color="#fff" />
            <span style={{ color: "#fff", fontWeight: 700, fontSize: "15px" }}>Bet Slip</span>
            <ChevronDownIcon size={16} color="#8fa3b1" />
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <button style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
              <GearIcon size={20} color="#8fa3b1" />
            </button>
            <button style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
              <CrossIcon size={20} color="#8fa3b1" />
            </button>
          </div>
        </div>

        {/* ── Empty state ── */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
          }}
        >
          <EmptySlipIllustration />
          <p
            style={{
              color: "#8fa3b1",
              fontSize: "15px",
              fontWeight: 500,
              marginTop: "20px",
              marginBottom: "6px",
            }}
          >
            Bet Slip is Empty
          </p>
          <button
            style={{
              marginTop: "12px",
              padding: "10px 28px",
              backgroundColor: "transparent",
              border: "1.5px solid rgba(255,255,255,0.25)",
              borderRadius: "100px",
              color: "#fff",
              fontSize: "14px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Use Bet Code
          </button>
        </div>

        {/* ── Bottom section ── */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.07)",
            padding: "16px 16px 20px",
          }}
        >
          {/* Total Stake */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "10px",
            }}
          >
            <span style={{ color: "#8fa3b1", fontSize: "14px" }}>Total Stake</span>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span style={{ color: "#fff", fontSize: "14px", fontWeight: 600 }}>$0.00</span>
              <USDTIcon size={18} />
            </div>
          </div>
          {/* Payout */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "16px",
            }}
          >
            <span style={{ color: "#8fa3b1", fontSize: "14px" }}>Payout</span>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span style={{ color: "#fff", fontSize: "14px", fontWeight: 600 }}>$0.00</span>
              <USDTIcon size={18} />
            </div>
          </div>
          {/* Register to Bet button */}
          <button
            style={{
              width: "100%",
              padding: "15px",
              backgroundColor: "#1475e1",
              border: "none",
              borderRadius: "12px",
              color: "#fff",
              fontSize: "16px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Register to Bet
          </button>
        </div>
      </div>
    </AppLayout>
  );
}
