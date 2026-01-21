import { N as B, Q as R, c as U, u as L, j as x } from "./index-rFxtWcyn.mjs";
import { b as Y, u as G } from "./posts-DxXf24XN.mjs";
import { a as l } from "./hooks-DaxGAMOJ.mjs";
const Q = "TinybirdTokenResponseType", j = {
  refetchInterval: 120 * 60 * 1e3,
  // 2 hours — tokens expire after 3 hours
  refetchIntervalInBackground: !0,
  staleTime: 110 * 60 * 1e3
  // 110 minutes - shorter than refetch interval so automatic refresh works
}, M = l({
  dataType: Q,
  path: "/tinybird/token/"
}), W = (t = {}) => M({
  ...j,
  ...t
});
let _ = !1;
const $ = (t = {}) => {
  var n, o;
  const { enabled: e = !0 } = t, s = W({ enabled: e }), a = (o = (n = s.data) == null ? void 0 : n.tinybird) == null ? void 0 : o.token, i = s.error;
  return !s.isLoading && e && s.data && !a && !_ && (console.warn("Tinybird analytics: No valid token received. Check your Tinybird configuration (workspaceId and adminToken must be non-empty strings)."), _ = !0), {
    token: a && typeof a == "string" ? a : void 0,
    isLoading: s.isLoading,
    error: i,
    refetch: s.refetch
  };
}, q = {
  TODAY: { name: "Today", value: 1 },
  LAST_7_DAYS: { name: "Last 7 days", value: 7 },
  LAST_30_DAYS: { name: "Last 30 days", value: 31 },
  LAST_3_MONTHS: { name: "Last 3 months", value: 91 },
  YEAR_TO_DATE: { name: "Year to date", value: 366 },
  LAST_12_MONTHS: { name: "Last 12 months", value: 12 * 31 },
  ALL_TIME: { name: "All time", value: 1e3 }
}, et = {
  // Countries
  US: "United States",
  TWN: "Taiwan",
  TW: "Taiwan",
  CN: "China",
  // Technical
  "mobile-ios": "iOS",
  "mobile-android": "Android",
  macos: "macOS",
  // Sources
  "google.com": "Google",
  "ghost.org": "Ghost",
  "bing.com": "Bing",
  "bsky.app": "Bluesky",
  "yahoo.com": "Yahoo",
  "duckduckgo.com": "DuckDuckGo"
}, st = ["NULL", "ᴺᵁᴸᴸ", "", "Others", "Other"], u = {
  PUBLIC: 1,
  // 1
  FREE: 2,
  // 2
  PAID: 4
  // 4
}, ot = u.PUBLIC | u.FREE | u.PAID, F = "SettingsResponseType", H = l({
  dataType: F,
  path: "/settings/",
  defaultSearchParams: {
    group: "site,theme,private,members,portal,newsletter,email,labs,slack,unsplash,views,firstpromoter,editor,comments,analytics,announcement,pintura,donations,security,social_web,explore"
  }
}), z = "SiteResponseType", K = l({
  dataType: z,
  path: "/site/"
}), h = R(void 0), V = () => {
  const t = B(h);
  if (!t)
    throw new Error("useGlobalData must be used within a PostAnalyticsProvider");
  return t;
}, J = ({ children: t }) => {
  var m, p, y, b, S, f, A;
  const { postId: n } = U();
  if (!n)
    throw new Error("Post ID is required for PostAnalyticsProvider");
  const o = Y(), e = K(), [s, a] = L(q.LAST_30_DAYS.value), i = H(), r = !!((p = (m = o.data) == null ? void 0 : m.config) != null && p.stats), c = $({ enabled: r }), [v, k] = L(7), { data: { posts: [P] } = { posts: [] }, isLoading: E } = G({
    searchParams: {
      filter: `id:${n}`,
      include: "email,authors,tags,tiers,count.clicks,count.signups,count.paid_conversions,count.positive_feedback,count.negative_feedback,newsletter"
    }
  }), g = [o, e, i], I = g.map((d) => d.error).find(Boolean), w = r ? c.error : null, T = I || w, N = g.some((d) => d.isLoading), C = r ? c.isLoading : !1, D = N || C;
  if (T)
    throw T;
  const O = (y = e.data) != null && y.site ? {
    url: e.data.site.url,
    icon: e.data.site.icon,
    title: e.data.site.title
  } : void 0;
  return /* @__PURE__ */ x.jsx(h.Provider, { value: {
    data: (b = o.data) == null ? void 0 : b.config,
    site: O,
    statsConfig: (f = (S = o.data) == null ? void 0 : S.config) == null ? void 0 : f.stats,
    tinybirdToken: c.token,
    isLoading: D,
    range: s,
    setRange: a,
    audience: v,
    setAudience: k,
    settings: ((A = i.data) == null ? void 0 : A.settings) || [],
    postId: n,
    post: P,
    isPostLoading: E
  }, children: t });
}, nt = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: J,
  useGlobalData: V
}, Symbol.toStringTag, { value: "Module" }));
export {
  ot as A,
  q as S,
  st as U,
  u as a,
  et as b,
  $ as c,
  nt as p,
  V as u
};
//# sourceMappingURL=post-analytics-context-DXsNc9V5.mjs.map
