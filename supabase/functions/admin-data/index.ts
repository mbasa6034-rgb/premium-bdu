import { sb, serve, json, who, needAdmin, logEvent, HttpErr } from "../_shared/lib.ts";

const AUTH = ["login", "logout"];
const day = (t: string) => String(t).slice(0, 10);
const count = (rows: any[], f: (r: any) => string | null | undefined) => {
  const m: Record<string, number> = {};
  rows.forEach((r) => { const k = f(r); if (k) m[k] = (m[k] || 0) + 1 });
  return m;
};
const series = (m: Record<string, number>) => Object.keys(m).sort().map((d) => ({ d, n: m[d] }));

serve(async (req) => {
  const b = await req.json().catch(() => ({}));
  if (b.a === "log") {
    const w = await who(req);
    if (!w || !AUTH.includes(String(b.action))) return json({ ok: false });
    await logEvent(String(b.action), w.u.id, { city: b.city || null, lat: b.lat ?? null, lng: b.lng ?? null, ip: req.headers.get("x-forwarded-for") || null });
    return json({ ok: true });
  }
  await needAdmin(req);

  if (b.a === "users") {
    const q = String(b.q || "").replace(/[%,()*]/g, "").trim();
    if (q.length < 2) return json([]);
    const { data: us } = await sb.from("profiles").select("id,full_name,phone,campus,is_admin,is_premium").or(`phone.ilike.%${q}%,full_name.ilike.%${q}%`).limit(20);
    const ids = (us || []).map((u: any) => u.id);
    const { data: ev } = ids.length
      ? await sb.from("events").select("type,user_id,data,created_at").in("user_id", ids).in("type", AUTH).order("created_at", { ascending: false }).limit(5000)
      : { data: [] as any[] };
    const last: Record<string, Record<string, any>> = {};
    (ev || []).forEach((e: any) => { const m = (last[e.user_id] ||= {}); if (!m[e.type]) m[e.type] = e });
    const fmt = (e: any) => (e ? { created_at: e.created_at, city: e.data?.city, lat: e.data?.lat, lng: e.data?.lng } : null);
    return json((us || []).map((u: any) => ({ ...u, last_login: fmt(last[u.id]?.login), last_logout: fmt(last[u.id]?.logout) })));
  }

  if (b.a === "activity") {
    const tab = b.tab === "aud" ? "aud" : "act";
    let qb = sb.from("events").select("type,user_id,data,created_at").order("created_at", { ascending: false }).limit(200);
    qb = tab === "act" ? qb.in("type", AUTH) : qb.not("type", "in", "(login,logout)");
    const { data: ev } = await qb;
    const ids = [...new Set((ev || []).map((e: any) => e.user_id).filter(Boolean))] as string[];
    const names: Record<string, any> = {};
    if (ids.length) {
      const { data: ps } = await sb.from("profiles").select("id,full_name,phone").in("id", ids);
      (ps || []).forEach((p: any) => (names[p.id] = p));
    }
    const rows = (ev || []).map((e: any) => {
      const p = names[e.user_id] || {};
      return { created_at: e.created_at, action: e.type, who: p.full_name || p.phone || "", city: e.data?.city || "", ip: e.data?.ip || "", detail: tab === "aud" ? JSON.stringify(e.data || {}) : "" };
    });
    return json({ rows });
  }

  if (b.a === "stats") {
    const since = new Date(Date.now() - (Number(b.days) || 30) * 864e5).toISOString();
    const [{ data: ev }, { data: pay }] = await Promise.all([
      sb.from("events").select("type,data,created_at").in("type", AUTH).gte("created_at", since).limit(50000),
      sb.from("payments").select("status,total,created_at").gte("created_at", since).limit(50000),
    ]);
    const logins = (ev || []).filter((e: any) => e.type === "login");
    const revenue: Record<string, number> = {};
    (pay || []).filter((p: any) => p.status === "approved").forEach((p: any) => {
      const k = day(p.created_at);
      revenue[k] = (revenue[k] || 0) + (Number(p.total) || 0);
    });
    const cities = Object.entries(count(logins, (e: any) => e.data?.city))
      .sort((a, c) => c[1] - a[1]).slice(0, 10).map(([d, n]) => ({ d, n }));
    return json({
      logins: series(count(logins, (e: any) => day(e.created_at))),
      revenue: Object.keys(revenue).sort().map((d) => ({ d, n: revenue[d] })),
      status: count(pay || [], (p: any) => p.status),
      cities,
    });
  }

  throw new HttpErr(400, "action");
});
