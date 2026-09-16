"use client";

import { useEffect, useState } from "react";
import { useActionState } from "react";
import type {
  AIConfigData,
  BarSegment,
  CallData,
  DashboardData,
  GuestData,
  IntegrationData,
  MetricTrend,
  ReservationData,
} from "@/lib/dashboard/queries";

// ── Icons (inline SVG components) ─────────────────────────────────────────────

const Icon = ({ d, size = 16 }: { d: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

const Icons = {
  home: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10",
  calendar: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
  phone: "M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81 19.79 19.79 0 01.12 2.18 2 2 0 012.1 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z",
  users: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2 M23 21v-2a4 4 0 00-3-3.87 M16 3.13a4 4 0 010 7.75",
  settings: "M12 15a3 3 0 100-6 3 3 0 000 6z M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z",
  trendUp: "M23 6l-9.5 9.5-5-5L1 18 M17 6h6v6",
  trendDown: "M23 18l-9.5-9.5-5 5L1 6 M17 18h6v-6",
  plug: "M7 2v11m10-11v11M5 8h14M5 21a7 7 0 0014 0v-5H5v5z",
  mic: "M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z M19 10v2a7 7 0 01-14 0v-2 M12 19v4 M8 23h8",
  bell: "M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9 M13.73 21a2 2 0 01-3.46 0",
  search: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
  filter: "M22 3H2l8 9.46V19l4 2v-8.54L22 3z",
  sort: "M3 6h18M7 12h10M11 18h2",
  logout: "M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4 M16 17l5-5-5-5 M21 12H9",
};

// ── Types ──────────────────────────────────────────────────────────────────────

type Screen = "overview" | "reservations" | "calls" | "guests" | "integrations" | "ai-config";

// ── Design tokens ───────────────────────────────────────────────────────────────
// White at varying opacity reads far better than flat dark greys on a near-black
// background, so all text tone comes from this scale instead of hex greys.

const TEXT = {
  primary: "#f6f6f8",
  secondary: "rgba(246,246,248,0.72)",
  tertiary: "rgba(246,246,248,0.52)",
  faint: "rgba(246,246,248,0.36)",
};

const ACCENTS: Record<Screen, string> = {
  overview: "#22c55e",
  reservations: "#3b82f6",
  calls: "#a855f7",
  guests: "#f59e0b",
  integrations: "#06b6d4",
  "ai-config": "#6366f1",
};

function hexToRgba(hex: string, alpha: number) {
  const h = hex.replace("#", "");
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// ── Sub-components ─────────────────────────────────────────────────────────────

function Dot({ color }: { color: string }) {
  const colors: Record<string, string> = {
    green: "#22c55e", blue: "#3b82f6", purple: "#a855f7",
    orange: "#f97316", red: "#ef4444", yellow: "#eab308", gray: TEXT.tertiary,
  };
  const resolved = colors[color] || color;
  return (
    <span style={{
      display: "inline-block", width: 7, height: 7,
      borderRadius: "50%", background: resolved,
      boxShadow: `0 0 6px ${resolved}99`,
      flexShrink: 0,
    }} />
  );
}

function StatusPill({ status }: { status: string }) {
  const map: Record<string, { label: string; color: string; bg: string }> = {
    confirmed: { label: "Confirmed", color: "#22c55e", bg: "rgba(34,197,94,0.12)" },
    seated: { label: "Seated", color: "#3b82f6", bg: "rgba(59,130,246,0.12)" },
    "no-show": { label: "No-show", color: "#ef4444", bg: "rgba(239,68,68,0.12)" },
    cancelled: { label: "Cancelled", color: TEXT.tertiary, bg: "rgba(246,246,248,0.08)" },
    "reservation-made": { label: "Reservation", color: "#22c55e", bg: "rgba(34,197,94,0.12)" },
    inquiry: { label: "Inquiry", color: "#3b82f6", bg: "rgba(59,130,246,0.12)" },
    cancellation: { label: "Cancelled", color: "#f97316", bg: "rgba(249,115,22,0.12)" },
    "no-answer": { label: "No Answer", color: TEXT.tertiary, bg: "rgba(246,246,248,0.08)" },
    connected: { label: "Connected", color: "#22c55e", bg: "rgba(34,197,94,0.12)" },
    disconnected: { label: "Disconnected", color: TEXT.tertiary, bg: "rgba(246,246,248,0.08)" },
    error: { label: "Error", color: "#ef4444", bg: "rgba(239,68,68,0.12)" },
  };
  const s = map[status] || { label: status, color: TEXT.secondary, bg: "rgba(246,246,248,0.08)" };
  return (
    <span style={{
      fontSize: 11, fontWeight: 600, letterSpacing: "0.02em",
      color: s.color, background: s.bg,
      border: `1px solid ${s.color}33`,
      borderRadius: 4, padding: "2px 7px",
      fontFamily: "inherit",
    }}>
      {s.label}
    </span>
  );
}

function SourceDot({ source }: { source: ReservationData["source"] }) {
  const map = {
    "phone-ai": { color: "purple", label: "AI" },
    "widget": { color: "blue", label: "Web" },
    "walk-in": { color: "orange", label: "Walk" },
  };
  const s = map[source];
  return (
    <span style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: TEXT.secondary }}>
      <Dot color={s.color} />
      <span>{s.label}</span>
    </span>
  );
}

function GradientBar({ value, max, segments, height = 5 }: { value: number; max: number; segments?: BarSegment[]; height?: number }) {
  const fill = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  const hasSegments = segments && segments.some((s) => s.pct > 0);
  return (
    <div style={{ width: "100%", height, background: "rgba(255,255,255,0.06)", borderRadius: 3, overflow: "hidden" }}>
      {hasSegments ? (
        <div style={{ display: "flex", height: "100%", width: `${fill}%` }}>
          {segments!.map((seg, i) => (
            <div key={i} style={{ flex: seg.pct || 0.0001, background: seg.color }} />
          ))}
        </div>
      ) : (
        <div style={{ width: `${fill}%`, height: "100%", background: "linear-gradient(90deg, #22c55e, #3b82f6)", borderRadius: 3 }} />
      )}
    </div>
  );
}

// ── Metric Card ────────────────────────────────────────────────────────────────

function MetricCard({ label, value, sub, trend, bar, accent }: {
  label: string; value: string; sub: string; trend: MetricTrend;
  bar: { value: number; max: number; segments?: BarSegment[] };
  accent: string;
}) {
  return (
    <div style={{
      position: "relative", background: "#111318", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10,
      padding: "18px 18px 14px", display: "flex", flexDirection: "column", gap: 10, flex: 1, minWidth: 0,
      overflow: "hidden",
    }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: accent }} />
      <div style={{ fontSize: 11, fontWeight: 600, color: accent, textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 8 }}>
        <div>
          <div style={{ fontSize: 28, fontWeight: 700, color: TEXT.primary, lineHeight: 1, letterSpacing: "-0.02em" }}>{value}</div>
          <div style={{ fontSize: 12, color: TEXT.tertiary, marginTop: 4 }}>{sub}</div>
        </div>
        <div style={{
          display: "flex", alignItems: "center", gap: 4, fontSize: 12, fontWeight: 600,
          color: trend.up ? "#22c55e" : "#ef4444",
        }}>
          <Icon d={trend.up ? Icons.trendUp : Icons.trendDown} size={13} />
          {trend.label}
        </div>
      </div>
      <GradientBar value={bar.value} max={bar.max} segments={bar.segments} />
    </div>
  );
}

// ── Sidebar ────────────────────────────────────────────────────────────────────

const navGroups: { label: string; items: { id: Screen; label: string; icon: string }[] }[] = [
  {
    label: "OVERVIEW",
    items: [
      { id: "overview", label: "Dashboard", icon: Icons.home },
    ],
  },
  {
    label: "OPERATIONS",
    items: [
      { id: "reservations", label: "Reservations", icon: Icons.calendar },
      { id: "calls", label: "Calls", icon: Icons.phone },
      { id: "guests", label: "Guests", icon: Icons.users },
    ],
  },
  {
    label: "INTEGRATIONS",
    items: [
      { id: "integrations", label: "Integrations", icon: Icons.plug },
    ],
  },
  {
    label: "MANAGE",
    items: [
      { id: "ai-config", label: "AI Configuration", icon: Icons.mic },
    ],
  },
];

function initialsFromEmail(email: string) {
  const local = email.split("@")[0] || "";
  const parts = local.split(/[._-]+/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return local.slice(0, 2).toUpperCase() || "?";
}

function Sidebar({
  active,
  onNav,
  restaurantName,
  cityState,
  userEmail,
  onSignOut,
}: {
  active: Screen;
  onNav: (s: Screen) => void;
  restaurantName: string;
  cityState: string | null;
  userEmail: string;
  onSignOut: () => void;
}) {
  return (
    <aside style={{
      width: 224, flexShrink: 0, background: "#0d0e13",
      borderRight: "1px solid rgba(255,255,255,0.08)",
      display: "flex", flexDirection: "column",
      padding: "0 0 16px", height: "100vh", position: "sticky", top: 0,
    }}>
      {/* Logo area */}
      <div style={{ padding: "20px 16px 16px", borderBottom: "1px solid rgba(255,255,255,0.08)", marginBottom: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 30, height: 30, borderRadius: 8,
            background: "linear-gradient(135deg, #22c55e, #3b82f6 55%, #a855f7)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 13, fontWeight: 700, color: "#06070a", letterSpacing: "-0.03em",
            boxShadow: "0 0 0 1px rgba(255,255,255,0.12)",
          }}>{restaurantName.slice(0, 1).toUpperCase() || "R"}</div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: TEXT.primary, letterSpacing: "-0.01em", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{restaurantName}</div>
            {cityState && <div style={{ fontSize: 11, color: TEXT.faint }}>{cityState}</div>}
          </div>
        </div>
      </div>

      {/* Nav groups */}
      <div style={{ flex: 1, overflow: "auto", padding: "4px 8px" }}>
        {navGroups.map((group) => (
          <div key={group.label} style={{ marginBottom: 20 }}>
            <div style={{
              fontSize: 10, fontWeight: 700, color: "rgba(246,246,248,0.3)", letterSpacing: "0.1em",
              padding: "4px 8px 6px", textTransform: "uppercase",
            }}>
              {group.label}
            </div>
            {group.items.map((item) => {
              const isActive = active === item.id;
              const accent = ACCENTS[item.id];
              return (
                <button
                  key={item.id}
                  onClick={() => onNav(item.id)}
                  style={{
                    width: "100%", display: "flex", alignItems: "center", gap: 9,
                    padding: "7px 10px", borderRadius: 7, cursor: "pointer",
                    background: isActive ? hexToRgba(accent, 0.14) : "transparent",
                    border: `1px solid ${isActive ? hexToRgba(accent, 0.35) : "transparent"}`,
                    borderLeft: isActive ? `3px solid ${accent}` : "3px solid transparent",
                    color: isActive ? TEXT.primary : TEXT.tertiary,
                    fontSize: 13, fontWeight: isActive ? 600 : 400,
                    textAlign: "left", transition: "all 0.12s",
                  }}
                  onMouseEnter={(e) => { if (!isActive) { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)"; (e.currentTarget as HTMLElement).style.color = TEXT.secondary; } }}
                  onMouseLeave={(e) => { if (!isActive) { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = TEXT.tertiary; } }}
                >
                  <span style={{ color: isActive ? accent : "inherit", display: "flex" }}>
                    <Icon d={item.icon} size={14} />
                  </span>
                  {item.label}
                  {isActive && (
                    <div style={{ marginLeft: "auto", width: 5, height: 5, borderRadius: "50%", background: accent, boxShadow: `0 0 6px ${accent}` }} />
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Bottom status */}
      <div style={{ padding: "12px 16px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{
            width: 28, height: 28, borderRadius: "50%",
            background: "linear-gradient(135deg, #3b82f6, #a855f7)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 11, fontWeight: 700, color: "#06070a", flexShrink: 0,
          }}>
            {initialsFromEmail(userEmail)}
          </div>
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 500, color: TEXT.secondary, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{userEmail}</div>
            <div style={{ fontSize: 11, color: TEXT.faint }}>Owner</div>
          </div>
          <button
            onClick={onSignOut}
            title="Sign out"
            style={{
              background: "none", border: "none", cursor: "pointer",
              color: TEXT.faint, padding: 4, display: "flex", alignItems: "center", flexShrink: 0,
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#ef4444"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = TEXT.faint; }}
          >
            <Icon d={Icons.logout} size={14} />
          </button>
        </div>
      </div>
    </aside>
  );
}

// ── Top Bar ────────────────────────────────────────────────────────────────────

function TopBar({ screenLabel, accent }: { screenLabel: string; accent: string }) {
  return (
    <div style={{
      height: 52, borderBottom: "1px solid rgba(255,255,255,0.08)",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 24px", background: "#0a0a0a", flexShrink: 0,
      position: "sticky", top: 0, zIndex: 10,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent, boxShadow: `0 0 6px ${accent}` }} />
        <span style={{ fontSize: 13, fontWeight: 600, color: TEXT.primary, letterSpacing: "-0.01em" }}>{screenLabel}</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {/* Live pill */}
        <div style={{
          display: "flex", alignItems: "center", gap: 6,
          background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)",
          borderRadius: 20, padding: "4px 10px",
        }}>
          <div style={{
            width: 6, height: 6, borderRadius: "50%", background: "#22c55e",
            boxShadow: "0 0 6px rgba(34,197,94,0.8)",
            animation: "pulse 2s infinite",
          }} />
          <span style={{ fontSize: 12, fontWeight: 600, color: "#22c55e" }}>Live</span>
        </div>
        <div style={{ width: 1, height: 18, background: "rgba(255,255,255,0.1)" }} />
        <button style={{
          background: "none", border: "none", cursor: "pointer",
          color: TEXT.tertiary, padding: 4, display: "flex", alignItems: "center",
        }}>
          <Icon d={Icons.bell} size={16} />
        </button>
        <button style={{
          background: "none", border: "none", cursor: "pointer",
          color: TEXT.tertiary, padding: 4, display: "flex", alignItems: "center",
        }}>
          <Icon d={Icons.settings} size={16} />
        </button>
      </div>
    </div>
  );
}

function EmptyRow({ message }: { message: string }) {
  return (
    <div style={{ padding: "32px 14px", textAlign: "center", fontSize: 12, color: TEXT.faint }}>{message}</div>
  );
}

// ── Overview Screen ────────────────────────────────────────────────────────────

function OverviewScreen({ data }: { data: DashboardData }) {
  const { metrics, reservations } = data;
  return (
    <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Metric cards */}
      <div style={{ display: "flex", gap: 12 }}>
        <MetricCard
          label="Covers Tonight"
          value={String(metrics.coversTonight)}
          sub={`of ${metrics.seatCapacity} capacity`}
          trend={metrics.coversTrend}
          bar={{ value: metrics.coversTonight, max: metrics.seatCapacity, segments: metrics.coversSegments }}
          accent="#22c55e"
        />
        <MetricCard
          label="Reservations Today"
          value={String(metrics.reservationsToday)}
          sub={`${metrics.confirmedToday} confirmed · ${metrics.seatedToday} seated`}
          trend={metrics.reservationsTrend}
          bar={{ value: metrics.reservationsToday, max: Math.max(metrics.reservationsToday, 20), segments: metrics.reservationsSegments }}
          accent="#3b82f6"
        />
        <MetricCard
          label="No-Shows This Week"
          value={String(metrics.noShowsThisWeek)}
          sub={`${metrics.noShowRate.toFixed(1)}% of bookings`}
          trend={metrics.noShowsTrend}
          bar={{ value: metrics.noShowsThisWeek, max: 15, segments: [{ pct: 100, color: "#ef4444" }] }}
          accent="#ef4444"
        />
        <MetricCard
          label="Avg. Response Time"
          value={`${metrics.avgResponseSeconds.toFixed(1)}s`}
          sub="AI phone latency"
          trend={metrics.responseTrend}
          bar={{ value: metrics.avgResponseSeconds, max: 5, segments: [{ pct: 60, color: "#a855f7" }, { pct: 40, color: "#3b82f6" }] }}
          accent="#a855f7"
        />
      </div>

      {/* Live reservations list */}
      <div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: TEXT.primary, letterSpacing: "-0.01em" }}>
            Tonight&apos;s Reservations
            <span style={{ marginLeft: 8, fontSize: 11, color: TEXT.secondary, fontFamily: "var(--font-mono)", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 4, padding: "1px 6px" }}>
              {reservations.length}
            </span>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <span style={{ fontSize: 11, color: TEXT.tertiary, display: "flex", alignItems: "center", gap: 4 }}><Dot color="purple" /> Phone AI</span>
            <span style={{ fontSize: 11, color: TEXT.tertiary, display: "flex", alignItems: "center", gap: 4 }}><Dot color="blue" /> Web Widget</span>
            <span style={{ fontSize: 11, color: TEXT.tertiary, display: "flex", alignItems: "center", gap: 4 }}><Dot color="orange" /> Walk-in</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {reservations.length === 0 && <EmptyRow message="No reservations booked for tonight yet." />}
          {reservations.map((res) => (
            <div key={res.id} style={{
              display: "flex", alignItems: "center",
              background: "#111318", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8,
              padding: "10px 14px", gap: 16, cursor: "pointer",
              transition: "border-color 0.12s, background 0.12s",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#161822"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.16)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#111318"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; }}
            >
              <SourceDot source={res.source} />
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: TEXT.secondary, width: 36, flexShrink: 0 }}>{res.time}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: TEXT.primary, width: 160, flexShrink: 0 }}>{res.name}</span>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: TEXT.tertiary, flex: 1 }}>{res.phone}</span>
              <span style={{ fontSize: 12, color: TEXT.secondary, width: 60, flexShrink: 0 }}>{res.party}p</span>
              {res.notes && (
                <span style={{ fontSize: 11, color: "#f59e0b", fontStyle: "italic", flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{res.notes}</span>
              )}
              {!res.notes && <span style={{ flex: 1 }} />}
              <StatusPill status={res.status} />
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: TEXT.faint, width: 70, flexShrink: 0, textAlign: "right" }}>{res.id.slice(0, 8)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Calls Screen ───────────────────────────────────────────────────────────────

function CallsScreen({ calls }: { calls: CallData[] }) {
  const [selectedCall, setSelectedCall] = useState<CallData | null>(calls[0] ?? null);
  const [activeTab, setActiveTab] = useState<"overview" | "transcript" | "analysis">("transcript");

  const tabs = ["overview", "transcript", "analysis"] as const;
  const accent = ACCENTS.calls;

  if (!selectedCall) {
    return <EmptyRow message="No calls logged today yet." />;
  }

  const outcomeColor: Record<string, string> = {
    "reservation-made": "#22c55e",
    inquiry: "#3b82f6",
    cancellation: "#f97316",
    "no-answer": TEXT.faint,
  };

  return (
    <div style={{ display: "flex", height: "100%", overflow: "hidden" }}>
      {/* Call list */}
      <div style={{ width: 300, flexShrink: 0, borderRight: "1px solid rgba(255,255,255,0.08)", overflowY: "auto", padding: "16px 0" }}>
        <div style={{ padding: "0 16px 12px", fontSize: 11, fontWeight: 700, color: TEXT.faint, letterSpacing: "0.08em", textTransform: "uppercase" }}>
          Today — {calls.length} calls
        </div>
        {calls.map((call) => {
          const isSelected = selectedCall.id === call.id;
          const oc = outcomeColor[call.outcome] ?? accent;
          return (
            <div key={call.id}
              onClick={() => setSelectedCall(call)}
              style={{
                padding: "10px 16px", cursor: "pointer",
                background: isSelected ? hexToRgba(accent, 0.12) : "transparent",
                borderLeft: `3px solid ${isSelected ? oc : "transparent"}`,
                transition: "all 0.12s",
              }}
              onMouseEnter={(e) => { if (!isSelected) e.currentTarget.style.background = "rgba(255,255,255,0.05)"; }}
              onMouseLeave={(e) => { if (!isSelected) e.currentTarget.style.background = "transparent"; }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: TEXT.secondary }}>{call.time}</span>
                <StatusPill status={call.outcome} />
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: TEXT.primary, marginBottom: 3 }}>{call.phone}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 11, color: TEXT.faint }}>
                <span>{call.duration}</span>
                <span>·</span>
                <span>{call.confidence > 0 ? `${call.confidence}% conf.` : "—"}</span>
                <span>·</span>
                <span style={{ fontFamily: "var(--font-mono)" }}>${call.cost.toFixed(2)}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Call detail */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Header */}
        <div style={{ padding: "16px 24px", borderBottom: "1px solid rgba(255,255,255,0.08)", flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: TEXT.primary, fontWeight: 600 }}>{selectedCall.phone}</span>
            <StatusPill status={selectedCall.outcome} />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: TEXT.faint, marginLeft: "auto" }}>{selectedCall.id.slice(0, 8)}</span>
          </div>

          {/* Metric row */}
          <div style={{ display: "flex", gap: 16, marginBottom: 12 }}>
            {[
              { label: "Duration", value: selectedCall.duration, color: "#3b82f6" },
              { label: "AI Confidence", value: `${selectedCall.confidence}%`, color: "#22c55e" },
              { label: "Call Cost", value: `$${selectedCall.cost.toFixed(2)}`, color: "#f59e0b" },
            ].map((m) => (
              <div key={m.label} style={{ position: "relative", overflow: "hidden", flex: 1, background: "#111318", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 7, padding: "8px 12px" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: m.color }} />
                <div style={{ fontSize: 10, color: m.color, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 4 }}>{m.label}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: TEXT.primary, fontFamily: "var(--font-mono)" }}>{m.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 2, padding: "0 24px", borderBottom: "1px solid rgba(255,255,255,0.08)", flexShrink: 0 }}>
          {tabs.map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              background: "none", border: "none", cursor: "pointer",
              padding: "10px 14px", fontSize: 12, fontWeight: 600,
              color: activeTab === tab ? TEXT.primary : TEXT.tertiary,
              borderBottom: `2px solid ${activeTab === tab ? accent : "transparent"}`,
              textTransform: "capitalize", transition: "color 0.1s",
              marginBottom: -1,
            }}>
              {tab}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div style={{ flex: 1, overflowY: "auto", padding: 24 }}>
          {activeTab === "transcript" && (
            selectedCall.transcript.length === 0 ? (
              <EmptyRow message="No transcript recorded for this call." />
            ) : (
              <div style={{
                background: "#0d0e13", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8,
                padding: "20px", fontFamily: "var(--font-mono)", fontSize: 12, lineHeight: 1.8,
              }}>
                {selectedCall.transcript.map((line, i) => (
                  <div key={i} style={{ display: "flex", gap: 16, marginBottom: 12, alignItems: "flex-start" }}>
                    <span style={{ color: TEXT.faint, width: 36, flexShrink: 0, fontSize: 11, paddingTop: 2 }}>{line.time}</span>
                    <span style={{
                      fontSize: 10, fontWeight: 700, letterSpacing: "0.06em", flexShrink: 0,
                      width: 40, paddingTop: 3,
                      color: line.speaker === "AI" ? "#a855f7" : "#3b82f6",
                    }}>
                      {line.speaker}
                    </span>
                    <span style={{ color: TEXT.secondary, flex: 1, fontFamily: "var(--font-mono)" }}>{line.text}</span>
                  </div>
                ))}
              </div>
            )
          )}
          {activeTab === "overview" && (
            <div style={{ color: TEXT.tertiary, fontSize: 13 }}>
              <p>Call placed from <span style={{ fontFamily: "var(--font-mono)", color: TEXT.primary }}>{selectedCall.phone}</span> at <span style={{ fontFamily: "var(--font-mono)", color: TEXT.primary }}>{selectedCall.time}</span>.</p>
              <p>Outcome: <StatusPill status={selectedCall.outcome} /></p>
            </div>
          )}
          {activeTab === "analysis" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { label: "AI Confidence", value: selectedCall.confidence, color: "#22c55e" },
              ].map((m) => (
                <div key={m.label} style={{ background: "#111318", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 7, padding: "12px 14px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                    <span style={{ fontSize: 12, color: TEXT.secondary }}>{m.label}</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: TEXT.primary, fontWeight: 600 }}>{m.value}%</span>
                  </div>
                  <GradientBar value={m.value} max={100} segments={[{ pct: 100, color: m.color }]} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Reservations Screen ────────────────────────────────────────────────────────

function ReservationsScreen({ reservations }: { reservations: ReservationData[] }) {
  const [sortCol, setSortCol] = useState<string>("time");
  const accent = ACCENTS.reservations;

  const cols = [
    { key: "time", label: "Time" }, { key: "name", label: "Guest" },
    { key: "phone", label: "Phone" }, { key: "party", label: "Party" },
    { key: "source", label: "Source" }, { key: "status", label: "Status" },
    { key: "notes", label: "Notes" },
  ];

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, background: "#111318", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 7, padding: "6px 12px" }}>
          <span style={{ color: accent, display: "flex" }}><Icon d={Icons.search} size={13} /></span>
          <input placeholder="Search guests, phone…" style={{ background: "none", border: "none", outline: "none", fontSize: 13, color: TEXT.primary, width: "100%", fontFamily: "inherit" }} />
        </div>
        <button style={{ display: "flex", alignItems: "center", gap: 6, background: "#111318", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 7, padding: "6px 12px", color: TEXT.secondary, fontSize: 12, cursor: "pointer", fontFamily: "inherit" }}>
          <Icon d={Icons.filter} size={13} /> Filter
        </button>
      </div>

      <div style={{ background: "#0d0e13", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 9, overflow: "hidden" }}>
        {/* Table header */}
        <div style={{ display: "grid", gridTemplateColumns: "60px 1fr 130px 60px 80px 100px 1fr", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          {cols.map((col) => (
            <button key={col.key} onClick={() => setSortCol(col.key)} style={{
              padding: "9px 12px", fontSize: 10, fontWeight: 700, letterSpacing: "0.07em",
              color: sortCol === col.key ? accent : TEXT.faint, textTransform: "uppercase",
              background: "none", border: "none", cursor: "pointer", textAlign: "left",
              display: "flex", alignItems: "center", gap: 4, fontFamily: "inherit",
              borderRight: "1px solid rgba(255,255,255,0.08)",
            }}>
              {col.label}
              <Icon d={Icons.sort} size={10} />
            </button>
          ))}
        </div>
        {/* Table rows */}
        {reservations.length === 0 && <EmptyRow message="No reservations booked for tonight yet." />}
        {reservations.map((res, i) => (
          <div key={res.id} style={{
            display: "grid", gridTemplateColumns: "60px 1fr 130px 60px 80px 100px 1fr",
            borderBottom: i < reservations.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
            transition: "background 0.12s", cursor: "pointer",
          }}
            onMouseEnter={(e) => (e.currentTarget.style.background = hexToRgba(accent, 0.06))}
            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
          >
            <div style={{ padding: "10px 12px", fontFamily: "var(--font-mono)", fontSize: 12, color: TEXT.secondary, borderRight: "1px solid rgba(255,255,255,0.06)" }}>{res.time}</div>
            <div style={{ padding: "10px 12px", fontSize: 13, color: TEXT.primary, fontWeight: 600, borderRight: "1px solid rgba(255,255,255,0.06)" }}>{res.name}</div>
            <div style={{ padding: "10px 12px", fontFamily: "var(--font-mono)", fontSize: 11, color: TEXT.tertiary, borderRight: "1px solid rgba(255,255,255,0.06)" }}>{res.phone}</div>
            <div style={{ padding: "10px 12px", fontSize: 12, color: TEXT.secondary, borderRight: "1px solid rgba(255,255,255,0.06)" }}>{res.party}</div>
            <div style={{ padding: "10px 12px", borderRight: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center" }}><SourceDot source={res.source} /></div>
            <div style={{ padding: "10px 12px", display: "flex", alignItems: "center", borderRight: "1px solid rgba(255,255,255,0.06)" }}><StatusPill status={res.status} /></div>
            <div style={{ padding: "10px 12px", fontSize: 11, color: res.notes ? "#f59e0b" : TEXT.faint, fontStyle: res.notes ? "italic" : "normal" }}>{res.notes || "—"}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Guests Screen ──────────────────────────────────────────────────────────────

function Tag({ label }: { label: string }) {
  const colors: Record<string, { bg: string; color: string }> = {
    VIP: { bg: "rgba(234,179,8,0.14)", color: "#eab308" },
    Wine: { bg: "rgba(168,85,247,0.14)", color: "#a855f7" },
    Alcove: { bg: "rgba(59,130,246,0.14)", color: "#3b82f6" },
    Corporate: { bg: "rgba(59,130,246,0.1)", color: "#60a5fa" },
    Birthday: { bg: "rgba(249,115,22,0.14)", color: "#f97316" },
  };
  const c = colors[label] || { bg: "rgba(255,255,255,0.08)", color: TEXT.tertiary };
  return (
    <span style={{ fontSize: 10, fontWeight: 600, color: c.color, background: c.bg, border: `1px solid ${c.color}33`, borderRadius: 3, padding: "1px 6px", letterSpacing: "0.03em" }}>
      {label}
    </span>
  );
}

function GuestsScreen({ guests }: { guests: GuestData[] }) {
  const accent = ACCENTS.guests;
  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, background: "#111318", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 7, padding: "6px 12px" }}>
          <span style={{ color: accent, display: "flex" }}><Icon d={Icons.search} size={13} /></span>
          <input placeholder="Search guests…" style={{ background: "none", border: "none", outline: "none", fontSize: 13, color: TEXT.primary, width: "100%", fontFamily: "inherit" }} />
        </div>
      </div>
      <div style={{ background: "#0d0e13", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 9, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 130px 60px 100px 50px 1fr", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          {["Guest", "Phone", "Visits", "Last Visit", "Deps.", "Tags"].map((h) => (
            <div key={h} style={{ padding: "9px 12px", fontSize: 10, fontWeight: 700, letterSpacing: "0.07em", color: TEXT.faint, textTransform: "uppercase", borderRight: "1px solid rgba(255,255,255,0.08)" }}>{h}</div>
          ))}
        </div>
        {guests.length === 0 && <EmptyRow message="No guests recorded yet." />}
        {guests.map((g, i) => (
          <div key={g.name + g.phone} style={{
            display: "grid", gridTemplateColumns: "1fr 130px 60px 100px 50px 1fr",
            borderBottom: i < guests.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
            cursor: "pointer", transition: "background 0.12s",
          }}
            onMouseEnter={(e) => (e.currentTarget.style.background = hexToRgba(accent, 0.06))}
            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
          >
            <div style={{ padding: "10px 12px", fontSize: 13, fontWeight: 600, color: TEXT.primary, borderRight: "1px solid rgba(255,255,255,0.06)" }}>{g.name}</div>
            <div style={{ padding: "10px 12px", fontFamily: "var(--font-mono)", fontSize: 11, color: TEXT.tertiary, borderRight: "1px solid rgba(255,255,255,0.06)" }}>{g.phone}</div>
            <div style={{ padding: "10px 12px", fontSize: 12, color: TEXT.secondary, borderRight: "1px solid rgba(255,255,255,0.06)" }}>{g.visits}</div>
            <div style={{ padding: "10px 12px", fontFamily: "var(--font-mono)", fontSize: 11, color: TEXT.tertiary, borderRight: "1px solid rgba(255,255,255,0.06)" }}>{g.last}</div>
            <div style={{ padding: "10px 12px", fontSize: 12, color: TEXT.secondary, borderRight: "1px solid rgba(255,255,255,0.06)" }}>{g.total}</div>
            <div style={{ padding: "10px 12px", display: "flex", gap: 4, flexWrap: "wrap", alignItems: "center" }}>
              {g.tags.map((t) => <Tag key={t} label={t} />)}
              {g.tags.length === 0 && <span style={{ fontSize: 11, color: TEXT.faint }}>—</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Integrations Screen ────────────────────────────────────────────────────────

function IntegrationsScreen({ integrations }: { integrations: IntegrationData[] }) {
  const statusColor: Record<string, string> = {
    connected: "#22c55e",
    error: "#ef4444",
    disconnected: TEXT.faint,
  };
  return (
    <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: TEXT.primary, marginBottom: 4 }}>Connected services</div>
      {integrations.length === 0 && <EmptyRow message="No integrations configured yet." />}
      {integrations.map((intg) => {
        const sc = statusColor[intg.status] ?? TEXT.faint;
        return (
          <div key={intg.name} style={{
            position: "relative", overflow: "hidden",
            background: "#111318", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 9,
            padding: "14px 18px 14px 21px", display: "flex", alignItems: "center", gap: 14,
          }}>
            <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: 3, background: sc }} />
            <div style={{
              width: 36, height: 36, borderRadius: 7, background: hexToRgba(sc, 0.14),
              border: `1px solid ${hexToRgba(sc, 0.3)}`, display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 12, fontWeight: 700, color: sc, letterSpacing: "-0.02em",
              flexShrink: 0,
            }}>
              {intg.name.slice(0, 2).toUpperCase()}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: TEXT.primary }}>{intg.name}</div>
              <div style={{ fontSize: 12, color: TEXT.tertiary, marginTop: 2 }}>{intg.desc}</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <Dot color={intg.status === "connected" ? "green" : intg.status === "error" ? "red" : "gray"} />
              <span style={{ fontSize: 12, color: TEXT.secondary, textTransform: "capitalize" }}>{intg.status}</span>
            </div>
            <button style={{
              background: hexToRgba(sc, 0.12), border: `1px solid ${hexToRgba(sc, 0.3)}`, borderRadius: 6,
              padding: "5px 12px", fontSize: 12, color: sc, cursor: "pointer", fontFamily: "inherit", fontWeight: 600,
            }}>
              {intg.status === "connected" ? "Configure" : intg.status === "error" ? "Reconnect" : "Connect"}
            </button>
          </div>
        );
      })}
    </div>
  );
}

// ── AI Config Screen ───────────────────────────────────────────────────────────

const presetModes = [
  { id: "balanced", label: "Balanced", desc: "gpt-4o-mini · 1.2s avg" },
  { id: "smart", label: "High Intelligence", desc: "gpt-4o · 1.8s avg" },
  { id: "fast", label: "Ultra Fast", desc: "gpt-4o-mini-turbo · 0.7s avg" },
];

type SavePromptAction = (
  prevState: unknown,
  formData: FormData,
) => Promise<{ error: string } | { success: true } | undefined>;

function AIConfigScreen({
  aiConfig,
  restaurantId,
  onSaveSystemPrompt,
}: {
  aiConfig: AIConfigData;
  restaurantId: string;
  onSaveSystemPrompt: SavePromptAction;
}) {
  const [state, formAction, pending] = useActionState(onSaveSystemPrompt, undefined);
  const [mode, setMode] = useState(aiConfig.mode);
  const [prompt, setPrompt] = useState(aiConfig.systemPrompt);
  const [edited, setEdited] = useState(false);
  const accent = ACCENTS["ai-config"];

  useEffect(() => {
    if (state && "success" in state && state.success) {
      setEdited(false);
    }
  }, [state]);

  const modelRow: { label: string; value: string; color: string; mono?: boolean }[] = [
    { label: "Transcriber", value: aiConfig.transcriber, color: "#22c55e" },
    { label: "Language Model", value: aiConfig.languageModel, color: "#3b82f6" },
    { label: "Voice", value: aiConfig.voice, color: "#a855f7" },
    { label: "Phone Number", value: aiConfig.phoneNumber, color: "#f97316", mono: true },
  ];

  return (
    <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Mode presets */}
      <div>
        <div style={{ fontSize: 11, fontWeight: 700, color: accent, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>Response Mode</div>
        <div style={{ display: "flex", gap: 6, background: "#111318", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 9, padding: 5, width: "fit-content" }}>
          {presetModes.map((m) => {
            const isSelected = mode === m.id;
            return (
              <button key={m.id} onClick={() => setMode(m.id as AIConfigData["mode"])} style={{
                background: isSelected ? hexToRgba("#22c55e", 0.16) : "transparent",
                border: isSelected ? "1px solid rgba(34,197,94,0.5)" : "1px solid transparent",
                borderRadius: 7, padding: "8px 18px", cursor: "pointer", fontFamily: "inherit",
                transition: "all 0.15s",
              }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: isSelected ? "#22c55e" : TEXT.secondary }}>{m.label}</div>
                <div style={{ fontSize: 10, color: isSelected ? "rgba(34,197,94,0.75)" : TEXT.faint, fontFamily: "var(--font-mono)", marginTop: 2 }}>{m.desc}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* AI model config row */}
      <div style={{ display: "flex", gap: 12 }}>
        {modelRow.map((row) => (
          <div key={row.label} style={{
            position: "relative", overflow: "hidden",
            flex: 1, background: "#111318", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8,
            padding: "10px 14px",
          }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: row.color }} />
            <div style={{ fontSize: 10, color: row.color, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 6 }}>{row.label}</div>
            <div style={{ fontSize: 12, color: TEXT.primary, fontFamily: row.mono ? "var(--font-mono)" : "inherit", fontWeight: 500 }}>{row.value}</div>
          </div>
        ))}
      </div>

      {/* Deposit / no-show settings */}
      <div style={{ position: "relative", overflow: "hidden", background: "#111318", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 9, padding: 18 }}>
        <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, width: 3, background: accent }} />
        <div style={{ fontSize: 13, fontWeight: 600, color: TEXT.primary, marginBottom: 14 }}>Deposit &amp; No-Show Policy</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {[
            { label: "Deposit per person (parties 6+)", value: `$${aiConfig.depositPerPerson.toFixed(2)}` },
            { label: "Reservation hold time", value: `${aiConfig.holdTimeMinutes} minutes` },
            { label: "Call-forward on missed call", value: aiConfig.callForwardNumber },
          ].map((field) => (
            <div key={field.label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <label style={{ fontSize: 14, color: TEXT.secondary }}>{field.label}</label>
              <input defaultValue={field.value} style={{
                background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 6,
                padding: "8px 12px", fontSize: 13, color: TEXT.primary, fontFamily: "inherit",
                outline: "none", width: 220,
              }}
                onFocus={(e) => { e.target.style.borderColor = accent; }}
                onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* System prompt editor */}
      <form action={formAction}>
        <input type="hidden" name="restaurantId" value={restaurantId} />
        <input type="hidden" name="systemPrompt" value={prompt} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: TEXT.primary }}>System Prompt</div>
            {edited && <span style={{ fontSize: 10, color: "#f97316", background: "rgba(249,115,22,0.14)", border: "1px solid rgba(249,115,22,0.3)", borderRadius: 3, padding: "1px 6px" }}>Unsaved</span>}
            {state && "error" in state && state.error && (
              <span style={{ fontSize: 10, color: "#ef4444" }}>{state.error}</span>
            )}
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <button type="button" onClick={() => { setPrompt(aiConfig.systemPrompt); setEdited(false); }} style={{
              background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 6,
              padding: "5px 12px", fontSize: 12, color: TEXT.secondary, cursor: "pointer", fontFamily: "inherit",
            }}>Reset</button>
            {edited && (
              <button type="submit" disabled={pending} style={{
                background: "rgba(34,197,94,0.14)", border: "1px solid rgba(34,197,94,0.4)", borderRadius: 6,
                padding: "5px 12px", fontSize: 12, color: "#22c55e", cursor: "pointer", fontFamily: "inherit", fontWeight: 600,
                opacity: pending ? 0.6 : 1,
              }}>{pending ? "Saving…" : "Save"}</button>
            )}
          </div>
        </div>
        <textarea
          value={prompt}
          onChange={(e) => { setPrompt(e.target.value); setEdited(true); }}
          style={{
            width: "100%", height: 360, background: "#0d0e13",
            border: "1px solid rgba(255,255,255,0.08)", borderRadius: 9, padding: "16px 18px",
            fontFamily: "var(--font-mono)", fontSize: 12, color: TEXT.secondary,
            lineHeight: 1.7, outline: "none", resize: "vertical",
          }}
          onFocus={(e) => { e.target.style.borderColor = accent; }}
          onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.08)"; }}
        />
      </form>
    </div>
  );
}

// ── Main Dashboard ───────────────────────────────────────────────────────────────

const screenLabels: Record<Screen, string> = {
  overview: "Dashboard",
  reservations: "Reservations",
  calls: "Calls",
  guests: "Guests",
  integrations: "Integrations",
  "ai-config": "AI Configuration",
};

export default function Dashboard({
  data,
  userEmail,
  onSignOut,
  onSaveSystemPrompt,
}: {
  data: DashboardData;
  userEmail: string;
  onSignOut: () => void;
  onSaveSystemPrompt: SavePromptAction;
}) {
  const [screen, setScreen] = useState<Screen>("overview");

  const renderScreen = () => {
    switch (screen) {
      case "overview": return <OverviewScreen data={data} />;
      case "reservations": return <ReservationsScreen reservations={data.reservations} />;
      case "calls": return <CallsScreen calls={data.calls} />;
      case "guests": return <GuestsScreen guests={data.guests} />;
      case "integrations": return <IntegrationsScreen integrations={data.integrations} />;
      case "ai-config":
        return data.aiConfig ? (
          <AIConfigScreen aiConfig={data.aiConfig} restaurantId={data.restaurantId} onSaveSystemPrompt={onSaveSystemPrompt} />
        ) : (
          <EmptyRow message="AI configuration hasn't been set up yet." />
        );
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", background: "#0a0a0a", overflow: "hidden" }}>
      <Sidebar
        active={screen}
        onNav={setScreen}
        restaurantName={data.restaurantName}
        cityState={data.cityState}
        userEmail={userEmail}
        onSignOut={onSignOut}
      />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <TopBar screenLabel={screenLabels[screen]} accent={ACCENTS[screen]} />
        <main style={{ flex: 1, overflowY: "auto" }}>
          {renderScreen()}
        </main>
      </div>
    </div>
  );
}
