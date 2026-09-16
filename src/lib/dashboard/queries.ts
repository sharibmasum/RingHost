import type { SupabaseClient } from "@supabase/supabase-js";

export type ReservationSource = "phone-ai" | "widget" | "walk-in";
export type ReservationStatus = "confirmed" | "seated" | "no-show" | "cancelled";
export type CallOutcome = "reservation-made" | "inquiry" | "cancellation" | "no-answer";

export interface ReservationData {
  id: string;
  time: string;
  name: string;
  phone: string;
  party: number;
  source: ReservationSource;
  status: ReservationStatus;
  notes?: string;
}

export interface TranscriptLine {
  time: string;
  speaker: "AI" | "USER";
  text: string;
}

export interface CallData {
  id: string;
  time: string;
  duration: string;
  phone: string;
  outcome: CallOutcome;
  confidence: number;
  cost: number;
  transcript: TranscriptLine[];
}

export interface GuestData {
  name: string;
  phone: string;
  visits: number;
  last: string;
  total: number;
  tags: string[];
}

export interface IntegrationData {
  name: string;
  desc: string;
  status: "connected" | "disconnected" | "error";
}

export interface AIConfigData {
  mode: "balanced" | "smart" | "fast";
  transcriber: string;
  languageModel: string;
  voice: string;
  phoneNumber: string;
  depositPerPerson: number;
  holdTimeMinutes: number;
  callForwardNumber: string;
  systemPrompt: string;
}

export interface BarSegment {
  pct: number;
  color: string;
}

export interface MetricTrend {
  label: string;
  up: boolean;
}

export interface DashboardMetrics {
  coversTonight: number;
  seatCapacity: number;
  coversTrend: MetricTrend;
  coversSegments: BarSegment[];
  reservationsToday: number;
  confirmedToday: number;
  seatedToday: number;
  reservationsTrend: MetricTrend;
  reservationsSegments: BarSegment[];
  noShowsThisWeek: number;
  noShowRate: number;
  noShowsTrend: MetricTrend;
  avgResponseSeconds: number;
  responseTrend: MetricTrend;
}

export interface DashboardData {
  restaurantId: string;
  restaurantName: string;
  cityState: string | null;
  reservations: ReservationData[];
  calls: CallData[];
  guests: GuestData[];
  integrations: IntegrationData[];
  aiConfig: AIConfigData | null;
  metrics: DashboardMetrics;
}

export interface RestaurantRow {
  id: string;
  name: string;
  city_state: string | null;
  seat_capacity: number;
}

export async function getRestaurantForUser(
  supabase: SupabaseClient,
  userId: string,
): Promise<RestaurantRow | null> {
  const { data } = await supabase
    .from("restaurants")
    .select("id, name, city_state, seat_capacity")
    .eq("owner_id", userId)
    .maybeSingle();

  return data;
}

function formatTime(iso: string): string {
  return new Date(iso).toISOString().slice(11, 16);
}

function formatCallTime(iso: string): string {
  return new Date(iso).toISOString().slice(11, 19);
}

function formatDuration(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}m ${String(seconds).padStart(2, "0")}s`;
}

const COUNTS_AS_COVER: ReservationStatus[] = ["confirmed", "seated"];

function sumCovers(rows: { party_size: number; status: ReservationStatus }[]) {
  return rows
    .filter((r) => COUNTS_AS_COVER.includes(r.status))
    .reduce((sum, r) => sum + r.party_size, 0);
}

export async function getDashboardData(
  supabase: SupabaseClient,
  restaurant: RestaurantRow,
): Promise<DashboardData> {
  const now = new Date();
  const startOfToday = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const startOfTomorrow = new Date(startOfToday.getTime() + 86_400_000);
  const startOfYesterday = new Date(startOfToday.getTime() - 86_400_000);
  const fourteenDaysAgo = new Date(startOfToday.getTime() - 14 * 86_400_000);
  const sevenDaysAgo = new Date(startOfToday.getTime() - 7 * 86_400_000);
  const startOfLastWeekSameDay = new Date(startOfToday.getTime() - 7 * 86_400_000);
  const startOfLastWeekNextDay = new Date(startOfToday.getTime() - 6 * 86_400_000);

  const restaurantId = restaurant.id;

  const [
    { data: todayReservationRows },
    { data: windowReservationRows },
    { data: todayCallRows },
    { data: windowCallRows },
    { data: guestRows },
    { data: integrationRows },
    { data: aiConfigRow },
  ] = await Promise.all([
    supabase
      .from("reservations")
      .select("id, guest_name, phone, party_size, source, status, notes, reservation_time")
      .eq("restaurant_id", restaurantId)
      .gte("reservation_time", startOfToday.toISOString())
      .lt("reservation_time", startOfTomorrow.toISOString())
      .order("reservation_time", { ascending: true }),
    supabase
      .from("reservations")
      .select("party_size, status, reservation_time")
      .eq("restaurant_id", restaurantId)
      .gte("reservation_time", fourteenDaysAgo.toISOString())
      .lt("reservation_time", startOfTomorrow.toISOString()),
    supabase
      .from("calls")
      .select("id, phone, call_time, duration_seconds, outcome, confidence, cost, call_transcript_lines(seq, offset_label, speaker, message)")
      .eq("restaurant_id", restaurantId)
      .gte("call_time", startOfToday.toISOString())
      .lt("call_time", startOfTomorrow.toISOString())
      .order("call_time", { ascending: false }),
    supabase
      .from("calls")
      .select("latency_ms, call_time")
      .eq("restaurant_id", restaurantId)
      .gte("call_time", startOfYesterday.toISOString())
      .lt("call_time", startOfTomorrow.toISOString()),
    supabase
      .from("guests")
      .select("name, phone, visits, last_visit, deposit_count, tags")
      .eq("restaurant_id", restaurantId)
      .order("visits", { ascending: false }),
    supabase
      .from("integrations")
      .select("name, description, status")
      .eq("restaurant_id", restaurantId)
      .order("name", { ascending: true }),
    supabase
      .from("ai_configs")
      .select("response_mode, transcriber, language_model, voice, phone_number, deposit_per_person, hold_time_minutes, call_forward_number, system_prompt")
      .eq("restaurant_id", restaurantId)
      .maybeSingle(),
  ]);

  const reservations: ReservationData[] = (todayReservationRows ?? []).map((r) => ({
    id: r.id,
    time: formatTime(r.reservation_time),
    name: r.guest_name,
    phone: r.phone ?? "",
    party: r.party_size,
    source: r.source,
    status: r.status,
    notes: r.notes ?? undefined,
  }));

  const calls: CallData[] = (todayCallRows ?? []).map((c) => ({
    id: c.id,
    time: formatCallTime(c.call_time),
    duration: formatDuration(c.duration_seconds),
    phone: c.phone ?? "",
    outcome: c.outcome,
    confidence: c.confidence,
    cost: Number(c.cost),
    transcript: (c.call_transcript_lines ?? [])
      .slice()
      .sort((a, b) => a.seq - b.seq)
      .map((t) => ({ time: t.offset_label, speaker: t.speaker, text: t.message })),
  }));

  const guests: GuestData[] = (guestRows ?? []).map((g) => ({
    name: g.name,
    phone: g.phone ?? "",
    visits: g.visits,
    last: g.last_visit ?? "",
    total: g.deposit_count,
    tags: g.tags ?? [],
  }));

  const integrations: IntegrationData[] = (integrationRows ?? []).map((i) => ({
    name: i.name,
    desc: i.description ?? "",
    status: i.status,
  }));

  const aiConfig: AIConfigData | null = aiConfigRow
    ? {
        mode: aiConfigRow.response_mode,
        transcriber: aiConfigRow.transcriber,
        languageModel: aiConfigRow.language_model,
        voice: aiConfigRow.voice,
        phoneNumber: aiConfigRow.phone_number ?? "",
        depositPerPerson: Number(aiConfigRow.deposit_per_person),
        holdTimeMinutes: aiConfigRow.hold_time_minutes,
        callForwardNumber: aiConfigRow.call_forward_number ?? "",
        systemPrompt: aiConfigRow.system_prompt,
      }
    : null;

  // ── Metrics, all derived from the same reservation/call rows ──
  const windowRows = windowReservationRows ?? [];
  const todayRows = windowRows.filter((r) => new Date(r.reservation_time) >= startOfToday);
  const yesterdayRows = windowRows.filter((r) => {
    const t = new Date(r.reservation_time);
    return t >= startOfYesterday && t < startOfToday;
  });
  const lastWeekSameDayRows = windowRows.filter((r) => {
    const t = new Date(r.reservation_time);
    return t >= startOfLastWeekSameDay && t < startOfLastWeekNextDay;
  });
  const thisWeekRows = windowRows.filter((r) => new Date(r.reservation_time) >= sevenDaysAgo);
  const lastWeekWindowRows = windowRows.filter((r) => {
    const t = new Date(r.reservation_time);
    return t >= fourteenDaysAgo && t < sevenDaysAgo;
  });

  const coversTonight = sumCovers(todayRows);
  const coversLastWeek = sumCovers(lastWeekSameDayRows);
  const coversDelta = coversTonight - coversLastWeek;

  const reservationsToday = todayRows.length;
  const confirmedToday = todayRows.filter((r) => r.status === "confirmed").length;
  const seatedToday = todayRows.filter((r) => r.status === "seated").length;
  const otherToday = reservationsToday - confirmedToday - seatedToday;
  const reservationsDelta = reservationsToday - yesterdayRows.length;

  const noShowsThisWeek = thisWeekRows.filter((r) => r.status === "no-show").length;
  const noShowsLastWeek = lastWeekWindowRows.filter((r) => r.status === "no-show").length;
  const noShowsDelta = noShowsThisWeek - noShowsLastWeek;
  const noShowRate = thisWeekRows.length > 0 ? (noShowsThisWeek / thisWeekRows.length) * 100 : 0;

  const windowCalls = windowCallRows ?? [];
  const todayLatencies = windowCalls
    .filter((c) => new Date(c.call_time) >= startOfToday)
    .map((c) => c.latency_ms);
  const yesterdayLatencies = windowCalls
    .filter((c) => {
      const t = new Date(c.call_time);
      return t >= startOfYesterday && t < startOfToday;
    })
    .map((c) => c.latency_ms);

  const avg = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);
  const avgResponseSeconds = avg(todayLatencies) / 1000;
  const responseDeltaSeconds = (avg(todayLatencies) - avg(yesterdayLatencies)) / 1000;

  const sourceCovers = { "phone-ai": 0, widget: 0, "walk-in": 0 } as Record<ReservationSource, number>;
  for (const r of todayReservationRows ?? []) {
    if (COUNTS_AS_COVER.includes(r.status)) {
      const source = r.source as ReservationSource;
      sourceCovers[source] += r.party_size;
    }
  }

  const metrics: DashboardMetrics = {
    coversTonight,
    seatCapacity: restaurant.seat_capacity,
    coversTrend: {
      label: `${coversDelta >= 0 ? "+" : ""}${coversDelta} vs last week`,
      up: coversDelta >= 0,
    },
    coversSegments: [
      { pct: sourceCovers["phone-ai"], color: "#a855f7" },
      { pct: sourceCovers.widget, color: "#3b82f6" },
      { pct: sourceCovers["walk-in"], color: "#f97316" },
    ],
    reservationsToday,
    confirmedToday,
    seatedToday,
    reservationsTrend: {
      label: `${reservationsDelta >= 0 ? "+" : ""}${reservationsDelta} vs yesterday`,
      up: reservationsDelta >= 0,
    },
    reservationsSegments: [
      { pct: confirmedToday, color: "#3b82f6" },
      { pct: seatedToday, color: "#22c55e" },
      { pct: Math.max(otherToday, 0), color: "#1e1e1e" },
    ],
    noShowsThisWeek,
    noShowRate,
    noShowsTrend: {
      label: `${noShowsDelta >= 0 ? "+" : ""}${noShowsDelta} vs last week`,
      up: noShowsDelta <= 0,
    },
    avgResponseSeconds,
    responseTrend: {
      label: `${responseDeltaSeconds >= 0 ? "+" : ""}${responseDeltaSeconds.toFixed(1)}s vs yesterday`,
      up: responseDeltaSeconds <= 0,
    },
  };

  return {
    restaurantId,
    restaurantName: restaurant.name,
    cityState: restaurant.city_state,
    reservations,
    calls,
    guests,
    integrations,
    aiConfig,
    metrics,
  };
}
