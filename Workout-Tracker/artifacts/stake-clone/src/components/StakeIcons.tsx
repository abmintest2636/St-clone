import React from "react";

interface IconProps {
  size?: number;
  color?: string;
  className?: string;
}

function Icon({ size = 20, color = "currentColor", paths, viewBox = "0 0 24 24", className }: {
  size?: number; color?: string; paths: string[]; viewBox?: string; className?: string;
}) {
  return (
    <svg width={size} height={size} viewBox={viewBox} fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {paths.map((d, i) => (
        <path key={i} d={d} fill={color} />
      ))}
    </svg>
  );
}

export function SearchIcon({ size, color, className }: IconProps) {
  return <Icon size={size} color={color} className={className} paths={["m22.71 21.29-4.82-4.82a9.47 9.47 0 0 0 2.12-5.97c0-5.25-4.25-9.5-9.5-9.5S1 5.25 1 10.5 5.25 20 10.5 20c2.26 0 4.34-.79 5.97-2.12l4.82 4.82c.2.2.45.29.71.29s.51-.1.71-.29a.996.996 0 0 0 0-1.41M3 10.5C3 6.36 6.36 3 10.5 3S18 6.36 18 10.5 14.64 18 10.5 18 3 14.64 3 10.5"]} />;
}

export function CasinoIcon({ size, color, className }: IconProps) {
  return <Icon size={size} color={color} className={className} paths={["m2.14 4.63 7.25-3.38c.63-.3 1.34-.23 1.89.11-.09.14-.18.28-.26.43L4.81 15.1 1.17 7.29c-.47-1-.03-2.19.97-2.66","m21.86 4.63-7.25-3.38c-1-.47-2.19-.03-2.66.97l-6.76 14.5c-.47 1-.03 2.19.97 2.66l7.25 3.38c1 .47 2.19.03 2.66-.97l6.76-14.5c.47-1 .03-2.19-.97-2.66m-9.54 11-.85-4.81 4.23-2.44.85 4.81z"]} />;
}

export function BetslipIcon({ size, color, className }: IconProps) {
  return <Icon size={size} color={color} className={className} paths={["M23 20.8V1H1v19.8c1.21 0 2.2.99 2.2 2.2h6.6c0-1.21.99-2.2 2.2-2.2s2.2.99 2.2 2.2h6.6c0-1.21.99-2.2 2.2-2.2m-8.8-4.4H5.4c-.605 0-1.1-.495-1.1-1.1s.495-1.1 1.1-1.1h8.8c.605 0 1.1.495 1.1 1.1s-.495 1.1-1.1 1.1m4.4-4.4H5.4c-.605 0-1.1-.495-1.1-1.1s.495-1.1 1.1-1.1h13.2c.605 0 1.1.495 1.1 1.1s-.495 1.1-1.1 1.1m0-4.4H5.4c-.605 0-1.1-.495-1.1-1.1s.495-1.1 1.1-1.1h13.2c.605 0 1.1.495 1.1 1.1s-.495 1.1-1.1 1.1"]} />;
}

export function SportsIcon({ size, color, className }: IconProps) {
  return <Icon size={size} color={color} className={className} paths={["M20.864 18.483a11 11 0 0 0 1.824-3.931 8.5 8.5 0 0 0-3.529 1.402 36 36 0 0 1 1.705 2.529m-5.399 3.94a11.1 11.1 0 0 0 4.134-2.493 33 33 0 0 0-1.833-2.776 8.48 8.48 0 0 0-2.292 5.269zm1.998-17.63a11.43 11.43 0 0 1-2.218 6.772c.98.934 1.907 1.915 2.768 2.96a10.35 10.35 0 0 1 4.95-1.842c.019-.23.037-.45.037-.688 0-4.196-2.356-7.843-5.812-9.694.175.806.275 1.64.275 2.492m-13.365-.43a35.2 35.2 0 0 1 9.362 7.578 11.38 11.38 0 0 0 2.218-6.772c0-.852.1-1.686.275-2.492A11 11 0 0 0 3.1 8.888q.04.537.001 1.076zM1 12c0 .238.018.458.037.688a10.35 10.35 0 0 1 4.95 1.842 34 34 0 0 0 2.768-2.96A11.38 11.38 0 0 0 6.537 4.8 11 11 0 0 0 1 12m3.136 6.483a36 36 0 0 1 1.705-2.529 8.5 8.5 0 0 0-3.529-1.402 11 11 0 0 0 1.824 3.931m5.399 3.94a8.48 8.48 0 0 0-2.292-5.269 33 33 0 0 0-1.833 2.776 11.1 11.1 0 0 0 4.134 2.493zM12 23c1.18 0 2.31-.186 3.373-.529a10.48 10.48 0 0 1-3.364-5.457 10.48 10.48 0 0 1-3.373 5.46A11 11 0 0 0 12 23m0-10.29c-.961 1.028-1.972 2-3.052 2.9a9.48 9.48 0 0 1 3.052 4.647 9.48 9.48 0 0 1 3.052-4.646A35 35 0 0 1 12 12.71"]} />;
}

export function ChatIcon({ size, color, className }: IconProps) {
  return <Icon size={size} color={color} className={className} paths={["M20 4H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h10v3l4-3h2c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2M8 13c-.83 0-1.5-.67-1.5-1.5S7.17 10 8 10s1.5.67 1.5 1.5S8.83 13 8 13m4 0c-.83 0-1.5-.67-1.5-1.5S11.17 10 12 10s1.5.67 1.5 1.5S12.83 13 12 13m4 0c-.83 0-1.5-.67-1.5-1.5S15.17 10 16 10s1.5.67 1.5 1.5S16.83 13 16 13"]} />;
}

export function GiftIcon({ size, color, className }: IconProps) {
  return <Icon size={size} color={color} className={className} paths={["M21 5h-3.35c.22-.46.35-.96.35-1.5C18 1.57 16.43 0 14.5 0c-.98 0-1.86.41-2.5 1.06A3.5 3.5 0 0 0 9.5 0C7.57 0 6 1.57 6 3.5c0 .54.13 1.04.35 1.5H3c-1.1 0-2 .9-2 2v1c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2m-6.5-3c.83 0 1.5.67 1.5 1.5S15.33 5 14.5 5 13 4.33 13 3.5 13.67 2 14.5 2M8 3.5C8 2.67 8.67 2 9.5 2s1.5.67 1.5 1.5S10.33 5 9.5 5 8 4.33 8 3.5M3 21c0 1.1.9 2 2 2h6V12H3zm10 2h6c1.1 0 2-.9 2-2v-9h-8z"]} />;
}

export function TrendingIcon({ size, color, className }: IconProps) {
  return <Icon size={size} color={color} className={className} paths={["M12 1C5.92 1 1 5.92 1 12s4.92 11 11 11 11-4.92 11-11S18.08 1 12 1m7 12.23c-.55 0-1-.45-1-1V9.98l-5.88 5.88a.996.996 0 0 1-1.41 0l-2.29-2.29-2.71 2.71c-.2.2-.45.29-.71.29s-.51-.1-.71-.29a.996.996 0 0 1 0-1.41l3.42-3.42a.996.996 0 0 1 1.41 0l2.29 2.29 5.17-5.17h-2.25c-.55 0-1-.45-1-1s.45-1 1-1H19c.55 0 1 .45 1 1v4.67c0 .55-.45 1-1 1z"]} />;
}

export function InfoIcon({ size, color, className }: IconProps) {
  return <Icon size={size} color={color} className={className} paths={["M12 1C6.48 1 2 5.48 2 11s4.48 10 10 10v2l3.54-2.66C19.31 18.91 22 15.27 22 11c0-5.52-4.48-10-10-10m-.5 3c.83 0 1.5.67 1.5 1.5S12.33 7 11.5 7 10 6.33 10 5.5 10.67 4 11.5 4M15 17H9c-.55 0-1-.45-1-1s.45-1 1-1h2v-5H9c-.55 0-1-.45-1-1s.45-1 1-1h3c.55 0 1 .45 1 1v6h2c.55 0 1 .45 1 1s-.45 1-1 1"]} />;
}

export function ChevronDownIcon({ size, color, className }: IconProps) {
  return <Icon size={size} color={color} className={className} paths={["M17.293 8.293a1 1 0 1 1 1.414 1.414l-6 6a1 1 0 0 1-1.414 0l-6-6-.068-.076A1 1 0 0 1 6.63 8.225l.076.068L12 13.586z"]} />;
}

export function ChevronUpIcon({ size, color, className }: IconProps) {
  return (
    <svg width={size ?? 20} height={size ?? 20} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M6.707 15.707a1 1 0 0 1-1.414-1.414l6-6a1 1 0 0 1 1.414 0l6 6a1 1 0 0 1-1.414 1.414L12 10.414z" fill={color ?? "currentColor"} />
    </svg>
  );
}

export function ChevronRightIcon({ size, color, className }: IconProps) {
  return <Icon size={size} color={color} className={className} paths={["M8.293 5.293a1 1 0 0 1 1.338-.069l.076.069 6 6a1 1 0 0 1 0 1.414l-6 6a1 1 0 1 1-1.414-1.414L13.586 12 8.293 6.707l-.068-.076a1 1 0 0 1 .068-1.338"]} />;
}

export function ChevronLeftIcon({ size, color, className }: IconProps) {
  return <Icon size={size} color={color} className={className} paths={["M14.293 5.293a1 1 0 1 1 1.414 1.414L10.414 12l5.293 5.293.068.076a1 1 0 0 1-1.406 1.406l-.076-.068-6-6a1 1 0 0 1 0-1.414z"]} />;
}

export function ArrowUpIcon({ size, color, className }: IconProps) {
  return (
    <svg width={size ?? 20} height={size ?? 20} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M12 4l-8 8h5v8h6v-8h5L12 4z" fill={color ?? "currentColor"} />
    </svg>
  );
}

export function ProtectionIcon({ size, color, className }: IconProps) {
  return <Icon size={size} color={color} className={className} paths={["m20.69 4.146-7.78-2.951c-.57-.26-1.23-.26-1.81 0l-7.78 2.95A2.25 2.25 0 0 0 2 6.187v1.89C2 17.97 7.47 20.93 10.32 22.55c1.05.6 2.32.6 3.36 0C16.53 20.93 22 17.969 22 8.077v-1.89c0-.881-.52-1.681-1.32-2.041zm-1.91 4.49-7 8.503c-.19.23-.46.36-.76.36H11a.98.98 0 0 1-.75-.34l-3.5-4.001c-.36-.42-.32-1.05.09-1.41.42-.36 1.05-.32 1.41.09l2.72 3.11 6.25-7.592a1 1 0 0 1 1.41-.14 1 1 0 0 1 .14 1.41z"]} />;
}

export function TrophyIcon({ size, color, className }: IconProps) {
  return <Icon size={size} color={color} className={className} paths={["M21.08 4H19c0-1.1-.9-2-2-2H7c-1.1 0-2 .9-2 2H2.92C1.8 4 .9 4.91.92 6.03c.04 2.48.69 6.41 4.35 6.86A6.98 6.98 0 0 0 11 17.9v1.08h-1c-2.21 0-4 1.79-4 4h12c0-2.21-1.79-4-4-4h-1V17.9c2.76-.4 4.99-2.39 5.73-5.02 3.65-.46 4.31-4.38 4.35-6.86.02-1.12-.88-2.03-2-2.03zM4 10.11c-.57-.68-1.04-1.9-1.08-4.1H4z"]} />;
}

export function CrossIcon({ size, color, className }: IconProps) {
  return <Icon size={size} color={color} className={className} paths={["M4.293 4.293a1 1 0 0 1 1.338-.069l.076.069L12 10.586l6.293-6.293.076-.069a1 1 0 0 1 1.407 1.407l-.069.076L13.414 12l6.293 6.293.069.076a1 1 0 0 1-1.407 1.406l-.076-.068L12 13.414l-6.293 6.293a1 1 0 0 1-1.414-1.414L10.586 12 4.293 5.707l-.068-.076a1 1 0 0 1 .068-1.338"]} />;
}

export function RacesIcon({ size, color, className }: IconProps) {
  return <Icon size={size} color={color} className={className} paths={["m20.55 8.11.99-.99a.996.996 0 1 0-1.41-1.41l-.85.85a9 9 0 0 0-5.27-2.5V3h1c.55 0 1-.45 1-1s-.45-1-1-1h-4c-.55 0-1 .45-1 1s.45 1 1 1h1v1.07A8.98 8.98 0 0 0 6.32 7H3.01c-.55 0-1 .45-1 1s.45 1 1 1h5.54c1.1-1.22 2.69-2 4.46-2 3.31 0 6 2.69 6 6s-2.69 6-6 6c-1.77 0-3.36-.78-4.46-2H3c-.55 0-1 .45-1 1s.45 1 1 1h3.3a9 9 0 0 0 12.87-9.69z"]} />;
}

export function USDTIcon({ size = 18, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className={className}>
      <circle cx="12" cy="12" r="11" fill="#26a17b" />
      <path d="M13.5 8.5H16V7H8v1.5h2.5v1.5C8.5 10.2 7 11 7 12.5c0 1.7 1.5 2.5 5 2.5s5-.8 5-2.5c0-1.5-1.5-2.3-3.5-2.5V8.5zM12 14c-2.8 0-3.5-.5-3.5-1.5S9.2 11 12 11s3.5.5 3.5 1.5S14.8 14 12 14z" fill="white" />
    </svg>
  );
}

export function CrashGameIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3.5 17.5L9 10l4 4 5.5-8" stroke="#e84343" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="19" cy="5" r="2" fill="#e84343"/>
    </svg>
  );
}

export function RouletteGameIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="10" stroke="#9b59b6" strokeWidth="1.5"/>
      <circle cx="12" cy="12" r="5" stroke="#9b59b6" strokeWidth="1.5"/>
      <circle cx="12" cy="12" r="1.5" fill="#9b59b6"/>
      <line x1="12" y1="2" x2="12" y2="7" stroke="#9b59b6" strokeWidth="1.5"/>
      <line x1="12" y1="17" x2="12" y2="22" stroke="#9b59b6" strokeWidth="1.5"/>
      <line x1="2" y1="12" x2="7" y2="12" stroke="#9b59b6" strokeWidth="1.5"/>
      <line x1="17" y1="12" x2="22" y2="12" stroke="#9b59b6" strokeWidth="1.5"/>
    </svg>
  );
}

export function KenoGameIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="20" height="20" rx="4" stroke="#3498db" strokeWidth="1.5"/>
      <text x="12" y="16" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#3498db" fontFamily="Arial">9</text>
    </svg>
  );
}

export function PlinkoGameIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="6" r="3" fill="#e91e8c"/>
      <path d="M7 22c0-2.76 2.24-5 5-5s5 2.24 5 5" stroke="#e91e8c" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="12" y1="9" x2="12" y2="17" stroke="#e91e8c" strokeWidth="1.5"/>
    </svg>
  );
}
