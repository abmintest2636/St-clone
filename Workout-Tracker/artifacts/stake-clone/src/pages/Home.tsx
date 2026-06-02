import React, { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import {
  ChevronRightIcon,
  ChevronLeftIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  GiftIcon,
  TrendingIcon,
  SportsIcon,
  InfoIcon,
  SearchIcon,
} from "@/components/StakeIcons";

/* ─── Data ─── */

const GAMES = [
  {
    title: "GATES OF HEAVEN 1000",
    provider: "PRAGMATIC PLAY",
    players: 289,
    img: "https://mediumrare.imgix.net/0aea6a13c0b3f15d415939a82159e012fc737c70c60650e1162aaa1d6c292dae?w=180&h=236&fit=min&auto=format",
  },
  {
    title: "GATES OF OLYMPUS 1000",
    provider: "PRAGMATIC PLAY",
    players: 558,
    img: "https://mediumrare.imgix.net/fdf333e96a5e21555bbb4e9e04a3ee4e1986c9cca9aa75141597041cc8334d23?w=180&h=236&fit=min&auto=format",
  },
  {
    title: "SUGAR RUSH 1000",
    provider: "PRAGMATIC PLAY",
    players: 501,
    img: "https://mediumrare.imgix.net/14d5410c6cf4c303d291262a10e949dc14b0ac2eca2a7a730b0401919c01358e?w=180&h=236&fit=min&auto=format",
  },
];

const MORE_GAMES = [
  {
    title: "SWEET BONANZA 1000",
    provider: "PRAGMATIC PLAY",
    players: 344,
    img: "https://mediumrare.imgix.net/73754d4bf421b78fbd3895bbc7890d379797588cb699d6cbe47f3656aa93613b?w=180&h=236&fit=min&auto=format",
  },
  {
    title: "MOTHERCLUCKER",
    provider: "HACKSAW GAMING",
    players: 127,
    img: "https://mediumrare.imgix.net/5a225d731c36738d71ac2e8681d889fc246791b0c8815418f97bde9c22500201?w=180&h=236&fit=min&auto=format",
  },
  {
    title: "GATES OF OLYMPUS SUPER SCATTER",
    provider: "PRAGMATIC PLAY",
    players: 219,
    img: "https://mediumrare.imgix.net/73318f9e220e1637c4b11338d10f377cd997d0232636f5f5a1940167ad0451cd?w=180&h=236&fit=min&auto=format",
  },
];

const SPORTS = [
  { name: "TENNIS", img: "https://mediumrare.imgix.net/tennis-en.png?w=180&h=180&fit=min&auto=format" },
  { name: "SOCCER", img: "https://mediumrare.imgix.net/soccer-en.png?w=180&h=180&fit=min&auto=format" },
  { name: "BASKETBALL", img: "https://mediumrare.imgix.net/basketball-en.png?w=180&h=180&fit=min&auto=format" },
];

const MORE_SPORTS = [
  { name: "CRICKET", img: "https://mediumrare.imgix.net/cricket-en.png?w=180&h=180&fit=min&auto=format" },
  { name: "BASEBALL", img: "https://mediumrare.imgix.net/baseball-en.png?w=180&h=180&fit=min&auto=format" },
  { name: "ICE HOCKEY", img: "https://mediumrare.imgix.net/ice-hockey-en.png?w=180&h=180&fit=min&auto=format" },
];

const PROMOTIONS = [
  {
    tag: "New Feature",
    title: "Stake Shield",
    desc: "Add 3+ legs to enable Stake Shield",
    link: "Read More",
    img: "https://cdn.sanity.io/images/tdrhge4k/stake-com-production/c0e272f35d9342b9ebd1d238efbded5fae26f94f-1080x1080.png",
    bg: "linear-gradient(135deg, #1a3555 0%, #0e1f35 100%)",
  },
  {
    tag: "Promotion",
    title: "$150,000 Wheel Wars",
    desc: "Monthly prize pool for all players",
    link: "Read More",
    img: "https://cdn.sanity.io/images/tdrhge4k/stake-com-production/2de70978c2cd97b5d72b79421e89769bcecbf3af-500x500.png",
    bg: "linear-gradient(135deg, #2d1b69 0%, #11095a 100%)",
  },
];

const FAQS = [
  {
    q: "Who is Stake?",
    a: "Leading the online gambling industry since 2017, Stake.com offers a wide variety of online casino and sports betting options, operating globally in 15 different languages. With a reputable and secure platform, Stake Casino is home to worldwide local currencies and crypto betting options for online slot games, Stake Originals and live casino games. Stake Sportsbook offers unbeatable odds on all major sporting events including a range of Esport leagues.",
  },
  { q: "Is Stake Licensed?", a: "Stake is licensed and regulated by the Government of Curaçao under Master License 365/JAZ. We are committed to providing a safe, fair and transparent gaming environment." },
  { q: "Is Betting on Stake Safe?", a: "Yes. Stake uses provably fair technology and advanced encryption to ensure all games are fair and your funds are secure." },
  { q: "What Currencies Can I Bet With?", a: "Stake accepts Bitcoin, Ethereum, Litecoin, Dogecoin, Ripple, Tron, EOS, USDT, BNB, and many more cryptocurrencies as well as select fiat currencies." },
  { q: "What Types of Casino Games Can I Play?", a: "Stake offers Stake Originals (Crash, Plinko, Mines, etc.), live casino games, slots, table games, game shows, and sports betting." },
  { q: "What Sports Can I Bet On?", a: "Stake Sportsbook covers soccer, basketball, tennis, cricket, baseball, ice hockey, esports (Dota 2, CS2, LoL), MMA, boxing and more." },
  { q: "How Do I Watch Live Streams?", a: "Stake offers live streaming for thousands of events. Simply navigate to the Sports section and look for the stream icon next to any live event." },
];

const FOOTER_SECTIONS = [
  { label: "Casino" },
  { label: "Sports" },
  { label: "Poker" },
  { label: "About Us" },
];

/* ─── Sub-components ─── */

function GameCard({ game }: { game: typeof GAMES[0] }) {
  const [err, setErr] = useState(false);
  return (
    <div className="flex flex-col gap-1.5 group cursor-pointer" data-testid={`card-game-${game.title}`}>
      <div
        className="rounded-lg overflow-hidden"
        style={{ aspectRatio: "3/4", background: "#1a2c38" }}
      >
        {!err ? (
          <img
            src={game.img}
            alt={game.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            onError={() => setErr(true)}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-end justify-end p-2 bg-gradient-to-b from-purple-800 to-indigo-900">
            <p className="text-[9px] text-white/70 font-bold mb-0.5">{game.provider}</p>
            <h3 className="text-white font-bold text-[10px] leading-tight text-right">{game.title}</h3>
          </div>
        )}
      </div>
      <div
        className="flex items-center justify-center gap-1.5 py-1.5 rounded-md"
        style={{ backgroundColor: "#1a2c38" }}
      >
        <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: "#1fff20" }} />
        <span className="text-[10px] font-medium" style={{ color: "#8fa3b1" }}>
          {game.players} playing
        </span>
      </div>
    </div>
  );
}

function SportCard({ sport }: { sport: typeof SPORTS[0] }) {
  const [err, setErr] = useState(false);
  return (
    <div
      className="relative rounded-lg overflow-hidden cursor-pointer group"
      style={{ aspectRatio: "1/1" }}
      data-testid={`card-sport-${sport.name}`}
    >
      {!err ? (
        <img
          src={sport.img}
          alt={sport.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          onError={() => setErr(true)}
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-blue-600 to-blue-900" />
      )}
      <div
        className="absolute inset-0 flex items-end p-2"
        style={{ background: "linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 60%)" }}
      >
        <span className="font-bold text-white" style={{ fontSize: "11px", letterSpacing: "0.08em" }}>
          {sport.name}
        </span>
      </div>
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="cursor-pointer"
      style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}
      onClick={() => setOpen((v) => !v)}
    >
      <div className="flex items-center justify-between py-4 px-4">
        <span className="font-semibold text-white" style={{ fontSize: "14px" }}>{q}</span>
        {open
          ? <ChevronUpIcon size={18} color="#7a8fa6" />
          : <ChevronDownIcon size={18} color="#7a8fa6" />}
      </div>
      {open && (
        <div className="px-4 pb-4" style={{ color: "#8fa3b1", fontSize: "13px", lineHeight: 1.6 }}>
          {a}
        </div>
      )}
    </div>
  );
}

/* ─── Page ─── */

export default function Home() {
  const [showMoreGames, setShowMoreGames] = useState(false);
  const [showMoreSports, setShowMoreSports] = useState(false);
  const [promoIdx, setPromoIdx] = useState(0);

  const games = showMoreGames ? [...GAMES, ...MORE_GAMES] : GAMES;
  const sports = showMoreSports ? [...SPORTS, ...MORE_SPORTS] : SPORTS;

  return (
    <AppLayout>
      {/* ── Hero ── */}
      <section style={{ padding: "32px 20px 24px", textAlign: "center" }}>
        <h1
          className="font-bold text-white leading-tight"
          style={{ fontSize: "26px", marginBottom: "24px" }}
        >
          The World's Largest<br />Online Casino and<br />Sportsbook
        </h1>

        <button
          className="w-full py-3 rounded-xl font-bold text-white mb-4"
          style={{ backgroundColor: "#1475e1", fontSize: "16px", border: "none", cursor: "pointer" }}
          data-testid="button-hero-register"
        >
          Register
        </button>

        <p style={{ color: "#7a8fa6", fontSize: "13px", marginBottom: "12px" }}>Or Sign Up With</p>

        <div className="flex gap-3">
          {/* Google */}
          <button
            className="flex-1 flex items-center justify-center py-3 rounded-xl font-bold"
            style={{ backgroundColor: "#1a2c38", border: "none", cursor: "pointer" }}
            data-testid="button-signup-google"
          >
            <svg width="22" height="22" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
          </button>
          {/* Facebook */}
          <button
            className="flex-1 flex items-center justify-center py-3 rounded-xl font-bold"
            style={{ backgroundColor: "#1a2c38", border: "none", cursor: "pointer" }}
            data-testid="button-signup-facebook"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#1877F2">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </button>
          {/* Kick */}
          <button
            className="flex-1 flex items-center justify-center py-3 rounded-xl font-bold"
            style={{ backgroundColor: "#1a2c38", border: "none", cursor: "pointer" }}
            data-testid="button-signup-kick"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#53FC18">
              <path d="M2 1h7.564v4.899h2.43V3.382h2.567V1H22v7.292h-2.43v2.517h-2.567v2.382h2.567v2.517H22V23h-7.44v-2.382h-2.567v-2.517h-2.43V23H2z"/>
            </svg>
          </button>
        </div>
      </section>

      {/* ── Casino / Sports big cards ── */}
      <section style={{ padding: "0 12px 20px" }}>
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "Casino", count: "49,157", img: "https://mediumrare.imgix.net/casino-16-jan-2026-en.png?w=350&h=230&fit=min&auto=format" },
            { label: "Sports", count: "53,901", img: "https://mediumrare.imgix.net/sports-16-jan-2026-en.png?cacheBuster=1&w=350&h=230&fit=min&auto=format" },
          ].map((item) => (
            <div key={item.label} className="rounded-xl overflow-hidden cursor-pointer group" data-testid={`card-category-${item.label}`}>
              <div style={{ aspectRatio: "4/3", overflow: "hidden", position: "relative" }}>
                <img
                  src={item.img}
                  alt={item.label}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => { (e.target as HTMLImageElement).style.background = "#1a2c38"; }}
                />
              </div>
              <div style={{ backgroundColor: "#1a2c38", padding: "10px 12px" }}>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white" style={{ fontSize: "14px" }}>{item.label}</span>
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: "#1fff20" }} />
                  <span style={{ color: "#8fa3b1", fontSize: "11px" }}>{item.count}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Search bar ── */}
      <section style={{ padding: "0 12px 20px" }}>
        <div
          className="flex items-center gap-3 rounded-xl px-4 py-3"
          style={{ backgroundColor: "#1a2c38" }}
        >
          <SearchIcon size={17} color="#7a8fa6" />
          <span style={{ color: "#7a8fa6", fontSize: "14px" }}>Search your game or event</span>
        </div>
      </section>

      <div style={{ height: "1px", backgroundColor: "rgba(255,255,255,0.06)", margin: "0 0 20px" }} />

      {/* ── Trending Games ── */}
      <section style={{ padding: "0 12px" }}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-white flex items-center gap-2" style={{ fontSize: "16px" }}>
            <TrendingIcon size={16} color="#1475e1" />
            Trending Games
          </h2>
          <button className="flex items-center gap-0.5 font-semibold" style={{ color: "#7a8fa6", fontSize: "13px", background: "none", border: "none", cursor: "pointer" }}>
            View All <ChevronRightIcon size={14} color="#7a8fa6" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {games.map((g, i) => <GameCard key={i} game={g} />)}
        </div>

        {!showMoreGames && (
          <button
            className="w-full mt-3 py-2.5 rounded-lg font-semibold"
            style={{ backgroundColor: "#1a2c38", color: "#8fa3b1", fontSize: "13px", border: "none", cursor: "pointer" }}
            onClick={() => setShowMoreGames(true)}
            data-testid="button-load-more-games"
          >
            Load More
          </button>
        )}
      </section>

      <div style={{ height: "1px", backgroundColor: "rgba(255,255,255,0.06)", margin: "20px 0" }} />

      {/* ── Trending Sports ── */}
      <section style={{ padding: "0 12px" }}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-white flex items-center gap-2" style={{ fontSize: "16px" }}>
            <SportsIcon size={16} color="#1475e1" />
            Trending Sports
          </h2>
          <button className="flex items-center gap-0.5 font-semibold" style={{ color: "#7a8fa6", fontSize: "13px", background: "none", border: "none", cursor: "pointer" }}>
            View All <ChevronRightIcon size={14} color="#7a8fa6" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {sports.map((s, i) => <SportCard key={i} sport={s} />)}
        </div>

        {!showMoreSports && (
          <button
            className="w-full mt-3 py-2.5 rounded-lg font-semibold"
            style={{ backgroundColor: "#1a2c38", color: "#8fa3b1", fontSize: "13px", border: "none", cursor: "pointer" }}
            onClick={() => setShowMoreSports(true)}
            data-testid="button-load-more-sports"
          >
            Load More
          </button>
        )}
      </section>

      <div style={{ height: "1px", backgroundColor: "rgba(255,255,255,0.06)", margin: "20px 0" }} />

      {/* ── Promotions ── */}
      <section style={{ padding: "0 12px 20px" }}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-white flex items-center gap-2" style={{ fontSize: "16px" }}>
            <GiftIcon size={16} color="#1475e1" />
            Promotions
          </h2>
          <div className="flex gap-2">
            <button
              className="flex items-center justify-center rounded-full"
              style={{ width: 32, height: 32, backgroundColor: "#1a2c38", border: "none", cursor: "pointer" }}
              onClick={() => setPromoIdx((p) => Math.max(0, p - 1))}
              data-testid="button-promo-prev"
            >
              <ChevronLeftIcon size={16} color="#8fa3b1" />
            </button>
            <button
              className="flex items-center justify-center rounded-full"
              style={{ width: 32, height: 32, backgroundColor: "#1a2c38", border: "none", cursor: "pointer" }}
              onClick={() => setPromoIdx((p) => Math.min(PROMOTIONS.length - 1, p + 1))}
              data-testid="button-promo-next"
            >
              <ChevronRightIcon size={16} color="#8fa3b1" />
            </button>
          </div>
        </div>

        {PROMOTIONS.map((promo, i) => (
          <div
            key={i}
            className="rounded-xl relative overflow-hidden"
            style={{
              display: i === promoIdx ? "flex" : "none",
              background: promo.bg,
              padding: "20px",
              alignItems: "center",
              justifyContent: "space-between",
              minHeight: "130px",
            }}
          >
            <div style={{ maxWidth: "60%", zIndex: 1 }}>
              <div
                className="inline-flex items-center px-2 py-0.5 rounded mb-2"
                style={{ backgroundColor: "rgba(255,255,255,0.15)", color: "#fff", fontSize: "11px", fontWeight: 700 }}
              >
                {promo.tag}
              </div>
              <h3 className="font-bold text-white leading-tight mb-1.5" style={{ fontSize: "16px" }}>{promo.title}</h3>
              <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "12px", marginBottom: "12px" }}>{promo.desc}</p>
              <button
                className="font-bold rounded-lg px-4 py-1.5"
                style={{ backgroundColor: "white", color: "#0f1923", fontSize: "12px", border: "none", cursor: "pointer" }}
                data-testid={`button-promo-read-${i}`}
              >
                {promo.link}
              </button>
            </div>
            <div style={{ width: 90, height: 90, flexShrink: 0 }}>
              <img
                src={promo.img}
                alt={promo.title}
                style={{ width: "100%", height: "100%", objectFit: "contain", borderRadius: 12 }}
                onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
              />
            </div>
          </div>
        ))}

        <div className="flex justify-center gap-1.5 mt-3">
          {PROMOTIONS.map((_, i) => (
            <button
              key={i}
              onClick={() => setPromoIdx(i)}
              style={{
                width: i === promoIdx ? 20 : 6,
                height: 6,
                borderRadius: 3,
                backgroundColor: i === promoIdx ? "#1475e1" : "#2d3f50",
                border: "none",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            />
          ))}
        </div>
      </section>

      <div style={{ height: "1px", backgroundColor: "rgba(255,255,255,0.06)" }} />

      {/* ── FAQ ── */}
      <section style={{ padding: "20px 0 0" }}>
        <div className="flex items-center gap-2 px-4 mb-2">
          <InfoIcon size={16} color="#7a8fa6" />
          <h2 className="font-bold text-white" style={{ fontSize: "15px" }}>Still Have Questions?</h2>
        </div>
        <div>
          {FAQS.map((item, i) => <FaqItem key={i} q={item.q} a={item.a} />)}
        </div>
      </section>

      {/* ── Footer accordion sections ── */}
      <div style={{ padding: "8px 0" }}>
        {FOOTER_SECTIONS.map((s, i) => (
          <div
            key={i}
            className="flex items-center justify-between px-4 py-4 cursor-pointer"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}
          >
            <span className="font-semibold text-white" style={{ fontSize: "14px" }}>{s.label}</span>
            <ChevronDownIcon size={18} color="#7a8fa6" />
          </div>
        ))}
      </div>

      {/* ── Footer ── */}
      <footer style={{ padding: "24px 16px 20px", textAlign: "center" }}>
        <p style={{ color: "#7a8fa6", fontSize: "12px", marginBottom: "12px" }}>
          © 2026 Stake.com | All Rights Reserved.
        </p>
        <p style={{ color: "#7a8fa6", fontSize: "11px", lineHeight: 1.6, marginBottom: "12px" }}>
          Stake is owned and operated by Medium Rare N.V., registration number: 145353, registered address: Seru Loraweg 17 B, Curaçao. Payment agent companies are Medium Rare Limited and MRS Tech Limited. Contact us at support@stake.com.
        </p>
        <p style={{ color: "#7a8fa6", fontSize: "11px", marginBottom: "16px" }}>
          Stake is committed to responsible gambling, for more information visit{" "}
          <span style={{ textDecoration: "underline" }}>GamblingTherapy.org</span>
        </p>

        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg mb-6"
          style={{ backgroundColor: "#1a2c38", color: "#ffffff", fontSize: "13px", fontWeight: 500 }}
        >
          1 USDT = $1.00
        </div>

        <div className="flex items-center justify-center mb-6">
          <button
            className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold"
            style={{ backgroundColor: "#1a2c38", color: "#ffffff", fontSize: "13px", border: "none", cursor: "pointer" }}
          >
            English <ChevronDownIcon size={14} color="#7a8fa6" />
          </button>
        </div>

        <div className="flex justify-center mb-4">
          <span className="stake-logo" style={{ fontSize: "2rem" }}>Stake</span>
        </div>

        {/* GAMECHECK badge */}
        <div
          className="inline-flex items-center gap-3 px-4 py-2.5 rounded-lg mb-3"
          style={{ border: "2px solid #2e7d32", backgroundColor: "transparent" }}
        >
          <div
            className="flex items-center justify-center rounded-full"
            style={{ width: 32, height: 32, backgroundColor: "#2e7d32" }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
            </svg>
          </div>
          <div className="text-left">
            <span className="font-black text-white" style={{ fontSize: "14px", letterSpacing: "0.05em" }}>
              GAME<span style={{ color: "#4caf50" }}>CHECK</span>
            </span>
          </div>
        </div>

        {/* GCB cert */}
        <div className="flex justify-center">
          <div
            className="flex items-center justify-center px-4 py-2 rounded"
            style={{ backgroundColor: "#2e7d32", minWidth: 80 }}
          >
            <span className="font-black text-white" style={{ fontSize: "16px", letterSpacing: "0.05em" }}>GCB</span>
          </div>
        </div>
        <p style={{ color: "#7a8fa6", fontSize: "10px", marginTop: "4px" }}>cert.gcb.cw</p>
      </footer>
    </AppLayout>
  );
}
