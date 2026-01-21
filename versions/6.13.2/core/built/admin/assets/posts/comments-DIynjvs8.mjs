import { j as e, n as q, D as ae, u as E, q as R, a as F, p as v, b as I, Y as oe, o as le, H as ie, e as B, v as ce } from "./index-rFxtWcyn.mjs";
import { B as k, C as ue } from "./heading-CLsbJ_iJ.mjs";
import { F as de, T as H, a as O, b as U, d as V, c as me } from "./filters-C6_4aJRm.mjs";
import { a as he, d as pe, b as Y } from "./hooks-DaxGAMOJ.mjs";
import { u as fe, b as xe } from "./posts-DxXf24XN.mjs";
import { U as W, i as ge, b as ve, d as be, E as je, e as we, g as Q, j as G, m as ye, n as Ne, o as Ce, p as ke, q as Se, r as Te, s as _e, t as Pe } from "./dropdown-menu-Wb2ao_GZ.mjs";
import { f as Fe, h as De, c as se, a as $e, F as Me, g as ze, b as Ee, D as Re, e as Ie, E as Le, R as Ae, H as He, C as Oe, M as Ue } from "./search-CT8LI7Al.mjs";
import { H as J, g as Ve, u as qe } from "./use-infinite-virtual-scroll-Vesq9v5E.mjs";
import { M as Be } from "./main-layout-D9SVmLt5.mjs";
import { E as Qe } from "./empty-indicator-PjnR5ZkO.mjs";
import { L as We } from "./loading-indicator-C4I5zG9W.mjs";
const Ye = ae(
  "inline-flex items-center rounded-sm border px-1.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-transparent bg-secondary text-secondary-foreground/70",
        destructive: "border-transparent bg-destructive/20 text-destructive",
        success: "border-transparent bg-green/20 text-green",
        outline: "text-foreground"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function Ke({ className: r, variant: t, ...s }) {
  return /* @__PURE__ */ e.jsx("div", { className: q(Ye({ variant: t }), r), ...s });
}
const Xe = ({ children: r, className: t, ...s }) => /* @__PURE__ */ e.jsx("section", { className: q("flex gap-6 flex-col p-4 lg:p-8 size-full grow", t), ...s, children: r });
function Z({
  knownItems: r,
  useSearch: t,
  filters: s,
  filterFieldName: a,
  searchFieldName: n,
  toOption: i
}) {
  const [c, u] = E(""), { data: o, isLoading: h } = t(c), m = (o == null ? void 0 : o[n]) ?? [], f = R((x) => i(x), [i]);
  return {
    options: F(() => {
      const x = {};
      for (const d of r)
        x[d.id] = f(d);
      for (const d of m ?? [])
        x[d.id] = f(d);
      const b = s.find((d) => d.field === a);
      if (b && b.values[0]) {
        const d = String(b.values[0]);
        d in x || (x[d] = { value: d, label: `ID: ${d}` });
      }
      return Object.values(x);
    }, [r, m, s, a, f]),
    isLoading: h,
    searchValue: c,
    onSearchChange: u
  };
}
const Ge = "MembersResponseType", Je = he({
  dataType: Ge,
  path: "/members/"
});
function Ze(r, t, s, a) {
  var n = this, i = v(null), c = v(0), u = v(0), o = v(null), h = v([]), m = v(), f = v(), y = v(r), x = v(!0);
  y.current = r;
  var b = typeof window < "u", d = !t && t !== 0 && b;
  if (typeof r != "function") throw new TypeError("Expected a function");
  t = +t || 0;
  var w = !!(s = s || {}).leading, N = !("trailing" in s) || !!s.trailing, j = "maxWait" in s, S = "debounceOnServer" in s && !!s.debounceOnServer, l = j ? Math.max(+s.maxWait || 0, t) : null;
  I(function() {
    return x.current = !0, function() {
      x.current = !1;
    };
  }, []);
  var D = F(function() {
    var $ = function(p) {
      var g = h.current, P = m.current;
      return h.current = m.current = null, c.current = p, u.current = u.current || p, f.current = y.current.apply(P, g);
    }, C = function(p, g) {
      d && cancelAnimationFrame(o.current), o.current = d ? requestAnimationFrame(p) : setTimeout(p, g);
    }, M = function(p) {
      if (!x.current) return !1;
      var g = p - i.current;
      return !i.current || g >= t || g < 0 || j && p - c.current >= l;
    }, T = function(p) {
      return o.current = null, N && h.current ? $(p) : (h.current = m.current = null, f.current);
    }, z = function p() {
      var g = Date.now();
      if (w && u.current === c.current && L(), M(g)) return T(g);
      if (x.current) {
        var P = t - (g - i.current), A = j ? Math.min(P, l - (g - c.current)) : P;
        C(p, A);
      }
    }, L = function() {
      a && a({});
    }, _ = function() {
      if (b || S) {
        var p = Date.now(), g = M(p);
        if (h.current = [].slice.call(arguments), m.current = n, i.current = p, g) {
          if (!o.current && x.current) return c.current = i.current, C(z, t), w ? $(i.current) : f.current;
          if (j) return C(z, t), $(i.current);
        }
        return o.current || C(z, t), f.current;
      }
    };
    return _.cancel = function() {
      var p = o.current;
      p && (d ? cancelAnimationFrame(o.current) : clearTimeout(o.current)), c.current = 0, h.current = i.current = m.current = o.current = null, p && a && a({});
    }, _.isPending = function() {
      return !!o.current;
    }, _.flush = function() {
      return o.current ? T(Date.now()) : f.current;
    }, _;
  }, [w, j, t, l, N, d, b, S, a]);
  return D;
}
function et(r, t) {
  return r === t;
}
function re(r, t, s) {
  var a = et, n = v(r), i = E({})[1], c = Ze(R(function(o) {
    n.current = o, i({});
  }, [i]), t, s, i), u = v(r);
  return a(u.current, r) || (c(r), u.current = r), [n.current, c];
}
function tt(r) {
  const [t] = re(r, 200);
  return Je({
    searchParams: {
      ...t && { search: t },
      limit: "100",
      order: "created_at DESC"
    }
  });
}
function st(r) {
  const [t] = re(r, 200), s = t ? `title:~'${t.replace(/'/g, "\\'")}'` : "";
  return fe({
    searchParams: {
      ...s && { filter: s },
      limit: "100",
      fields: "id,title",
      order: "published_at DESC"
    }
  });
}
const rt = ({
  knownPosts: r,
  knownMembers: t,
  filters: s,
  onFiltersChange: a
}) => {
  const n = Z({
    knownItems: r,
    useSearch: st,
    searchFieldName: "posts",
    filters: s,
    filterFieldName: "post",
    toOption: (m) => ({
      value: m.id,
      label: m.title || "(Untitled)"
    })
  }), i = Z({
    knownItems: t,
    useSearch: tt,
    searchFieldName: "members",
    filters: s,
    filterFieldName: "author",
    toOption: (m) => ({
      value: m.id,
      label: m.name || "Unknown name",
      detail: m.email ?? "(Unknown email)"
    })
  }), c = F(
    () => [
      {
        key: "author",
        label: "Author",
        type: "select",
        icon: /* @__PURE__ */ e.jsx(W, { className: "size-4" }),
        options: i.options,
        isLoading: i.options.length === 0 && i.isLoading,
        onSearchChange: i.onSearchChange,
        searchValue: i.searchValue,
        searchable: !0,
        className: "w-80",
        popoverContentClassName: "w-80",
        operators: [
          { value: "is", label: "is" },
          { value: "is_not", label: "is not" }
        ]
      },
      {
        key: "post",
        label: "Post",
        type: "select",
        icon: /* @__PURE__ */ e.jsx(Fe, { className: "size-4" }),
        options: n.options,
        isLoading: n.options.length === 0 && n.isLoading,
        onSearchChange: n.onSearchChange,
        searchValue: n.searchValue,
        searchable: !0,
        className: "w-80",
        popoverContentClassName: "w-80",
        operators: [
          { value: "is", label: "is" },
          { value: "is_not", label: "is not" }
        ]
      },
      {
        key: "body",
        label: "Text",
        type: "text",
        icon: /* @__PURE__ */ e.jsx(De, { className: "size-4" }),
        placeholder: "Search comment text...",
        operators: [
          { value: "contains", label: "contains" },
          { value: "not_contains", label: "does not contain" }
        ],
        defaultOperator: "contains",
        className: "w-48",
        popoverContentClassName: "w-48"
      },
      {
        key: "status",
        label: "Status",
        type: "select",
        icon: /* @__PURE__ */ e.jsx(ge, { className: "size-4" }),
        options: [
          { value: "published", label: "Published" },
          { value: "hidden", label: "Hidden" }
        ]
      },
      {
        key: "reported",
        label: "Reported",
        type: "select",
        icon: /* @__PURE__ */ e.jsx(se, { className: "size-4" }),
        options: [
          { value: "true", label: "Yes" },
          { value: "false", label: "No" }
        ]
      },
      {
        key: "created_at",
        label: "Date",
        type: "date",
        className: "w-32",
        icon: /* @__PURE__ */ e.jsx($e, { className: "size-4" }),
        operators: [
          { value: "is", label: "is" },
          { value: "before", label: "before" },
          { value: "after", label: "after" }
        ]
      }
    ],
    [n, i]
  ), u = s.length > 0, o = R(() => {
    a([]);
  }, [a]), h = q(
    "flex flex-row justify-between",
    !u && "[grid-area:actions] ",
    u && "col-start-1 col-end-4 row-start-3 pt-7 "
  );
  return /* @__PURE__ */ e.jsxs("div", { className: h, children: [
    /* @__PURE__ */ e.jsx(
      de,
      {
        addButtonIcon: u ? /* @__PURE__ */ e.jsx(Me, {}) : /* @__PURE__ */ e.jsx(ze, {}),
        addButtonText: u ? "Add filter" : "Filter",
        className: `[&>button]:order-last ${u && "[&>button]:border-none"}`,
        fields: c,
        filters: s,
        keyboardShortcut: "f",
        popoverAlign: u ? "start" : "end",
        onChange: a
      }
    ),
    u && /* @__PURE__ */ e.jsxs(
      k,
      {
        className: "font-normal text-muted-foreground",
        variant: "ghost",
        onClick: o,
        children: [
          /* @__PURE__ */ e.jsx(Ee, {}),
          "Clear"
        ]
      }
    )
  ] });
}, nt = ({ children: r }) => /* @__PURE__ */ e.jsxs(J, { className: "!pb-6", variant: "inline-nav", children: [
  /* @__PURE__ */ e.jsx(J.Title, { children: "Comments" }),
  r
] }), at = ({ children: r }) => /* @__PURE__ */ e.jsx(Be, { children: /* @__PURE__ */ e.jsx("div", { className: "grid w-full grow", children: /* @__PURE__ */ e.jsx("div", { className: "flex h-full flex-col", "data-testid": "comments-page", children: r }) }) }), ot = "CommentsResponseType", lt = pe({
  dataType: ot,
  path: "/comments/",
  defaultNextPageParams: (r, t) => {
    var s, a;
    return (s = r.meta) != null && s.pagination.next ? {
      ...t,
      page: (((a = r.meta) == null ? void 0 : a.pagination.next) || 1).toString()
    } : void 0;
  },
  returnData: (r) => {
    const { pages: t } = r, s = t.flatMap((n) => n.comments), a = t[t.length - 1].meta;
    return {
      comments: s,
      meta: a,
      isEnd: a ? a.pagination.pages === a.pagination.page : !0
    };
  }
}), it = (r) => lt({
  ...r,
  searchParams: {
    limit: "100",
    order: "created_at desc",
    include: "member,post",
    ...r == null ? void 0 : r.searchParams
  }
}), ct = Y({
  method: "PUT",
  path: ({ id: r }) => `/comments/${r}/`,
  body: ({ id: r }) => ({
    comments: [{
      id: r,
      status: "hidden"
    }]
  }),
  invalidateQueries: {
    dataType: "CommentsResponseType"
  }
}), ut = Y({
  method: "PUT",
  path: ({ id: r }) => `/comments/${r}/`,
  body: ({ id: r }) => ({
    comments: [{
      id: r,
      status: "published"
    }]
  }),
  invalidateQueries: {
    dataType: "CommentsResponseType"
  }
}), dt = Y({
  method: "PUT",
  path: ({ id: r }) => `/comments/${r}/`,
  body: ({ id: r }) => ({
    comments: [{
      id: r,
      status: "deleted"
    }]
  }),
  invalidateQueries: {
    dataType: "CommentsResponseType"
  }
}), ee = /* @__PURE__ */ new Map();
function mt({ parentRef: r, enabled: t = !0, isLoading: s = !1 }) {
  const a = oe(), [n, i] = E(null), c = v(null);
  I(() => {
    if (!t || !r.current)
      return;
    const u = Ve(r.current);
    i(u);
  }, [t, r]), I(() => {
    if (!t || !n)
      return;
    const u = a.pathname + a.search, o = () => {
      const h = n.scrollTop;
      ee.set(u, h);
    };
    return n.addEventListener("scroll", o), () => n.removeEventListener("scroll", o);
  }, [t, a.pathname, a.search, n]), I(() => {
    const u = a.pathname + a.search, o = ee.get(u);
    if (!(!t || !n || s)) {
      if (o !== void 0 && c.current !== u) {
        let h = 0;
        const m = 3, f = () => {
          if (h += 1, !n)
            return;
          const x = n.scrollTop, b = n.scrollHeight, d = n.clientHeight, w = b - d;
          if (o > w && h < m) {
            setTimeout(f, 100);
            return;
          }
          if (Math.abs(o - x) > 5) {
            const N = Math.min(o, w);
            n.scrollTop = N;
          }
        }, y = setTimeout(f, 150);
        return () => clearTimeout(y);
      }
      c.current = u;
    }
  }, [t, a.pathname, a.search, n, s]);
}
const te = ({ height: r }) => /* @__PURE__ */ e.jsx("div", { "aria-hidden": "true", className: "flex", children: /* @__PURE__ */ e.jsx("div", { className: "flex", style: { height: r } }) }), ht = le(function(t, s) {
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      ref: s,
      ...t,
      "aria-hidden": "true",
      className: "relative flex flex-col",
      children: /* @__PURE__ */ e.jsx("div", { className: "relative z-10 h-24 animate-pulse", children: /* @__PURE__ */ e.jsx("div", { className: "h-full rounded-md bg-muted", "data-testid": "loading-placeholder" }) })
    }
  );
});
function pt(r) {
  const t = new Date(r);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "numeric"
  }).format(t).replace(/(\d+),(\s+\d{4})/, "$1$2");
}
function ft({ onClick: r, expanded: t }) {
  return /* @__PURE__ */ e.jsxs(
    k,
    {
      className: "shrink-0 gap-0.5 self-start p-0 text-base hover:bg-transparent",
      variant: "ghost",
      onClick: r,
      children: [
        t ? "Show less" : "Show more",
        t ? /* @__PURE__ */ e.jsx(Oe, {}) : /* @__PURE__ */ e.jsx(ue, {})
      ]
    }
  );
}
function xt({ item: r }) {
  const t = v(null), [s, a] = E(!1), [n, i] = E(!1);
  return I(() => {
    const c = () => {
      t.current && a(t.current.scrollHeight > t.current.clientHeight);
    };
    return c(), window.addEventListener("resize", c), () => window.removeEventListener("resize", c);
  }, [r.html]), /* @__PURE__ */ e.jsx("div", { className: "mt-1 flex flex-col gap-2", children: /* @__PURE__ */ e.jsxs("div", { className: `flex max-w-[720px] flex-col items-start ${r.status === "hidden" && "opacity-50"}`, children: [
    /* @__PURE__ */ e.jsx(
      "div",
      {
        dangerouslySetInnerHTML: { __html: r.html || "" },
        ref: t,
        className: q(
          "prose flex-1 text-base leading-[1.5em] [&_*]:leading-[1.5em] [&_*]:text-base [&_*]:font-normal [&_blockquote]:border-l-[3px] [&_blockquote]:border-foreground [&_blockquote]:p-0 [&_blockquote]:pl-3 [&_blockquote_p]:mt-0 [&_a]:underline",
          n ? "-mb-1 [&_p]:mb-[0.85em]" : "line-clamp-2 [&_p]:m-0 [&_blockquote+p]:mt-1 mb-1"
        )
      }
    ),
    s && /* @__PURE__ */ e.jsx(ft, { expanded: n, onClick: () => i(!n) })
  ] }) });
}
function gt({
  items: r,
  totalItems: t,
  hasNextPage: s,
  isFetchingNextPage: a,
  fetchNextPage: n,
  onAddFilter: i,
  isLoading: c,
  commentPermalinksEnabled: u
}) {
  const o = v(null);
  mt({ parentRef: o, isLoading: c });
  const { visibleItems: h, spaceBefore: m, spaceAfter: f } = qe({
    items: r,
    totalItems: t,
    hasNextPage: s,
    isFetchingNextPage: a,
    fetchNextPage: n,
    parentRef: o
  }), { mutate: y } = ct(), { mutate: x } = ut(), { mutate: b } = dt(), [d, w] = E(null), N = () => {
    d && (b({ id: d.id }), w(null));
  };
  return /* @__PURE__ */ e.jsxs("div", { ref: o, className: "overflow-hidden", children: [
    /* @__PURE__ */ e.jsx(
      "div",
      {
        className: "flex flex-col",
        "data-testid": "comments-list",
        children: /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col", children: [
          /* @__PURE__ */ e.jsx(te, { height: m }),
          h.map(({ key: j, virtualItem: S, item: l, props: D }) => {
            var C, M, T, z, L, _, p, g, P, A, K, X;
            return S.index > r.length - 1 ? /* @__PURE__ */ e.jsx(ht, { ...D }, j) : /* @__PURE__ */ e.jsxs(
              "div",
              {
                ...D,
                className: "grid w-full grid-cols-1 items-start justify-between gap-4 border-b p-3 hover:bg-muted/50 md:p-5 lg:grid-cols-[minmax(0,1fr)_144px]",
                "data-testid": "comment-list-row",
                children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "flex items-start gap-3", children: [
                    /* @__PURE__ */ e.jsxs("div", { className: `relative flex size-6 min-w-6 items-center justify-center overflow-hidden rounded-full bg-accent md:size-8 md:min-w-8 ${l.status === "hidden" && "opacity-50"}`, children: [
                      ((C = l.member) == null ? void 0 : C.id) && l.member.avatar_image && /* @__PURE__ */ e.jsx("div", { className: "absolute inset-0", children: /* @__PURE__ */ e.jsx("img", { alt: "Member avatar", src: l.member.avatar_image }) }),
                      /* @__PURE__ */ e.jsx("div", { children: /* @__PURE__ */ e.jsx(W, { className: "!size-3 text-muted-foreground md:!size-4", size: 12 }) })
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { className: "flex min-w-0 flex-col", children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "flex items-baseline gap-4", children: [
                        /* @__PURE__ */ e.jsxs("div", { className: `mb-1 flex min-w-0 items-center gap-x-1 text-sm ${l.status === "hidden" && "opacity-50"}`, children: [
                          /* @__PURE__ */ e.jsx("div", { className: "whitespace-nowrap", children: (M = l.member) != null && M.id ? /* @__PURE__ */ e.jsx(e.Fragment, { children: /* @__PURE__ */ e.jsx(
                            k,
                            {
                              className: "flex h-auto items-center gap-1.5 truncate p-0 font-semibold text-primary hover:opacity-70",
                              variant: "link",
                              onClick: () => {
                                i("author", l.member.id);
                              },
                              children: l.member.name || "Unknown"
                            }
                          ) }) : /* @__PURE__ */ e.jsx("span", { className: "block truncate font-semibold", children: ((T = l.member) == null ? void 0 : T.name) || "Unknown" }) }),
                          /* @__PURE__ */ e.jsx(Re, { className: "shrink-0 text-muted-foreground/50", size: 16 }),
                          /* @__PURE__ */ e.jsx("div", { className: "shrink-0 whitespace-nowrap", children: l.created_at && /* @__PURE__ */ e.jsx(H, { children: /* @__PURE__ */ e.jsxs(O, { children: [
                            /* @__PURE__ */ e.jsx(U, { asChild: !0, children: /* @__PURE__ */ e.jsx("span", { className: "cursor-default text-sm text-muted-foreground", children: ie(l.created_at) }) }),
                            /* @__PURE__ */ e.jsx(V, { children: pt(l.created_at) })
                          ] }) }) }),
                          /* @__PURE__ */ e.jsx("div", { className: "shrink-0 text-muted-foreground", children: "on" }),
                          /* @__PURE__ */ e.jsx("div", { className: "min-w-0 truncate", children: (z = l.post) != null && z.id && ((L = l.post) != null && L.title) && i ? /* @__PURE__ */ e.jsx(
                            k,
                            {
                              className: "block h-auto w-full cursor-pointer truncate p-0 text-left font-medium text-gray-800 hover:opacity-70 dark:text-gray-400",
                              variant: "link",
                              onClick: () => i("post", l.post.id),
                              children: l.post.title
                            }
                          ) : /* @__PURE__ */ e.jsx("span", { className: "text-muted-foreground", children: "Unknown post" }) })
                        ] }),
                        l.status === "hidden" && /* @__PURE__ */ e.jsx(Ke, { variant: "secondary", children: "Hidden" })
                      ] }),
                      /* @__PURE__ */ e.jsx(xt, { item: l }),
                      /* @__PURE__ */ e.jsxs("div", { className: "mt-4 flex flex-row flex-nowrap items-center gap-3", children: [
                        l.status === "published" && /* @__PURE__ */ e.jsxs(k, { className: "text-gray-800", size: "sm", variant: "outline", onClick: () => y({ id: l.id }), children: [
                          /* @__PURE__ */ e.jsx(Ie, {}),
                          "Hide"
                        ] }),
                        l.status === "hidden" && /* @__PURE__ */ e.jsxs(k, { className: "text-gray-800", size: "sm", variant: "outline", onClick: () => x({ id: l.id }), children: [
                          /* @__PURE__ */ e.jsx(Le, {}),
                          "Show"
                        ] }),
                        /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-4", children: [
                          /* @__PURE__ */ e.jsx(H, { children: /* @__PURE__ */ e.jsxs(O, { children: [
                            /* @__PURE__ */ e.jsx(U, { asChild: !0, children: /* @__PURE__ */ e.jsxs("div", { className: "ml-2 flex items-center gap-1 text-xs text-gray-800", children: [
                              /* @__PURE__ */ e.jsx(Ae, { size: 16, strokeWidth: 1.5 }),
                              /* @__PURE__ */ e.jsx("span", { children: B((_ = l.count) == null ? void 0 : _.replies) })
                            ] }) }),
                            /* @__PURE__ */ e.jsx(V, { children: "Replies" })
                          ] }) }),
                          /* @__PURE__ */ e.jsx(H, { children: /* @__PURE__ */ e.jsxs(O, { children: [
                            /* @__PURE__ */ e.jsx(U, { asChild: !0, children: /* @__PURE__ */ e.jsxs("div", { className: "ml-2 flex items-center gap-1 text-xs text-gray-800", children: [
                              /* @__PURE__ */ e.jsx(He, { size: 16, strokeWidth: 1.5 }),
                              /* @__PURE__ */ e.jsx("span", { children: B((p = l.count) == null ? void 0 : p.likes) })
                            ] }) }),
                            /* @__PURE__ */ e.jsx(V, { children: "Likes" })
                          ] }) }),
                          /* @__PURE__ */ e.jsx(H, { children: /* @__PURE__ */ e.jsxs(O, { children: [
                            /* @__PURE__ */ e.jsx(U, { asChild: !0, children: /* @__PURE__ */ e.jsxs("div", { className: `ml-2 flex items-center gap-1 text-xs ${(g = l.count) != null && g.reports ? "font-semibold text-red" : "text-gray-800"}`, children: [
                              /* @__PURE__ */ e.jsx(se, { size: 16, strokeWidth: (P = l.count) != null && P.reports ? 1.75 : 1.5 }),
                              /* @__PURE__ */ e.jsx("span", { children: B((A = l.count) == null ? void 0 : A.reports) })
                            ] }) }),
                            /* @__PURE__ */ e.jsx(V, { children: "Reports" })
                          ] }) })
                        ] }),
                        /* @__PURE__ */ e.jsxs(ve, { children: [
                          /* @__PURE__ */ e.jsx(be, { asChild: !0, children: /* @__PURE__ */ e.jsx(
                            k,
                            {
                              className: "relative z-10 ml-1 text-gray-800 hover:bg-secondary [&_svg]:size-4",
                              size: "sm",
                              variant: "ghost",
                              children: /* @__PURE__ */ e.jsx(je, {})
                            }
                          ) }),
                          /* @__PURE__ */ e.jsxs(we, { align: "start", children: [
                            u ? /* @__PURE__ */ e.jsx(Q, { asChild: !0, children: /* @__PURE__ */ e.jsxs("a", { href: `${l.post.url}#ghost-comments-${l.id}`, rel: "noopener noreferrer", target: "_blank", children: [
                              /* @__PURE__ */ e.jsx(G, { className: "mr-2 size-4" }),
                              "View on post"
                            ] }) }) : /* @__PURE__ */ e.jsx(Q, { asChild: !0, children: /* @__PURE__ */ e.jsxs("a", { href: l.post.url, rel: "noopener noreferrer", target: "_blank", children: [
                              /* @__PURE__ */ e.jsx(G, { className: "mr-2 size-4" }),
                              "View post"
                            ] }) }),
                            ((K = l.member) == null ? void 0 : K.id) && /* @__PURE__ */ e.jsx(Q, { asChild: !0, children: /* @__PURE__ */ e.jsxs("a", { href: `#/members/${l.member.id}`, children: [
                              /* @__PURE__ */ e.jsx(W, { className: "mr-2 size-4" }),
                              "View member"
                            ] }) })
                          ] })
                        ] })
                      ] })
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { children: (X = l.post) != null && X.feature_image ? /* @__PURE__ */ e.jsx(
                    "img",
                    {
                      alt: l.post.title || "Post feature image",
                      className: `hidden aspect-video w-36 rounded object-cover lg:block ${l.status === "hidden" && "opacity-50"}`,
                      src: l.post.feature_image
                    }
                  ) : null })
                ]
              },
              j
            );
          }),
          /* @__PURE__ */ e.jsx(te, { height: f })
        ] })
      }
    ),
    /* @__PURE__ */ e.jsx(ye, { open: !!d, onOpenChange: (j) => !j && w(null), children: /* @__PURE__ */ e.jsxs(Ne, { children: [
      /* @__PURE__ */ e.jsxs(Ce, { children: [
        /* @__PURE__ */ e.jsx(ke, { children: "Delete comment?" }),
        /* @__PURE__ */ e.jsx(Se, { children: "This comment will be permanently deleted and cannot be recovered." })
      ] }),
      /* @__PURE__ */ e.jsxs(Te, { children: [
        /* @__PURE__ */ e.jsx(_e, { children: "Cancel" }),
        /* @__PURE__ */ e.jsx(
          Pe,
          {
            className: "hover:bg-red-700 bg-red-600 text-white",
            onClick: N,
            children: "Delete"
          }
        )
      ] })
    ] }) })
  ] });
}
const ne = ["id", "status", "created_at", "body", "post", "author", "reported"];
function vt(r) {
  const t = [];
  for (const s of r)
    if (s.values[0])
      switch (s.field) {
        case "id":
          t.push(`id:'${s.values[0]}'`);
          break;
        case "status":
          t.push(`status:${s.values[0]}`);
          break;
        case "created_at":
          if (s.operator === "before" && s.values[0])
            t.push(`created_at:<'${s.values[0]}'`);
          else if (s.operator === "after" && s.values[0])
            t.push(`created_at:>'${s.values[0]}'`);
          else if (s.operator === "is" && s.values[0]) {
            const i = String(s.values[0]), c = (/* @__PURE__ */ new Date(i + "T00:00:00")).toISOString(), u = (/* @__PURE__ */ new Date(i + "T23:59:59.999")).toISOString();
            t.push(`created_at:>='${c}'+created_at:<='${u}'`);
          }
          break;
        case "body":
          const n = s.values[0].replace(/'/g, "\\'");
          s.operator === "contains" ? t.push(`html:~'${n}'`) : s.operator === "not_contains" && t.push(`html:-~'${n}'`);
          break;
        case "post":
          s.operator === "is_not" ? t.push(`post_id:-${s.values[0]}`) : t.push(`post_id:${s.values[0]}`);
          break;
        case "author":
          s.operator === "is_not" ? t.push(`member_id:-${s.values[0]}`) : t.push(`member_id:${s.values[0]}`);
          break;
        case "reported":
          s.values[0] === "true" ? t.push("count.reports:>0") : s.values[0] === "false" && t.push("count.reports:0");
          break;
      }
  return t.length ? t.join("+") : void 0;
}
function bt(r) {
  if (!r)
    return null;
  const t = r.indexOf(":");
  return t <= 0 ? null : {
    operator: r.substring(0, t),
    value: r.substring(t + 1)
  };
}
function jt(r) {
  const t = [];
  for (const s of ne) {
    const a = r.get(s);
    if (!a)
      continue;
    const n = bt(a);
    n && t.push({
      id: s,
      field: s,
      operator: n.operator,
      values: [n.value]
    });
  }
  return t;
}
function wt(r) {
  const t = new URLSearchParams();
  for (const s of r)
    if (ne.includes(s.field) && s.values[0] !== void 0) {
      const a = `${s.operator}:${String(s.values[0])}`;
      t.set(s.field, a);
    }
  return t;
}
function yt() {
  const [r, t] = ce(), s = F(() => jt(r), [r]), a = R((u, o = {}) => {
    const h = typeof u == "function" ? u(s) : u, m = wt(h), f = o.replace ?? !0;
    t(m, { replace: f });
  }, [s, t]), n = R(({ replace: u = !0 } = {}) => {
    t(new URLSearchParams(), { replace: u });
  }, [t]), i = F(() => vt(s), [s]), c = F(() => s.length === 1 && s[0].field === "id", [s]);
  return { filters: s, nql: i, setFilters: a, clearFilters: n, isSingleIdFilter: c };
}
function Nt({ comments: r }) {
  return F(() => {
    var a, n, i;
    const t = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
    for (const c of r)
      (a = c.post) != null && a.id && ((n = c.post) != null && n.title) && t.set(c.post.id, {
        id: c.post.id,
        title: c.post.title
      }), (i = c.member) != null && i.id && s.set(c.member.id, {
        id: c.member.id,
        name: c.member.name,
        email: c.member.email
      });
    return {
      knownPosts: Array.from(t.values()),
      knownMembers: Array.from(s.values())
    };
  }, [r]);
}
const Et = () => {
  var w, N, j, S;
  const { filters: r, nql: t, setFilters: s, clearFilters: a, isSingleIdFilter: n } = yt(), { data: i } = xe(), c = ((N = (w = i == null ? void 0 : i.config) == null ? void 0 : w.labs) == null ? void 0 : N.commentPermalinks) === !0, u = R((l, D, $ = "is") => {
    s((C) => [...C.filter((T) => T.field !== l), me(l, $, [D])], { replace: !1 });
  }, [s]), {
    data: o,
    isError: h,
    isFetching: m,
    isFetchingNextPage: f,
    fetchNextPage: y,
    hasNextPage: x
  } = it({
    searchParams: t ? { filter: t } : {},
    keepPreviousData: !0
  }), { knownPosts: b, knownMembers: d } = Nt({ comments: (o == null ? void 0 : o.comments) ?? [] });
  return /* @__PURE__ */ e.jsxs(at, { children: [
    /* @__PURE__ */ e.jsx(nt, { children: !n && /* @__PURE__ */ e.jsx(
      rt,
      {
        filters: r,
        knownMembers: d,
        knownPosts: b,
        onFiltersChange: s
      }
    ) }),
    /* @__PURE__ */ e.jsx(Xe, { children: m && !f ? /* @__PURE__ */ e.jsx("div", { className: "flex h-full items-center justify-center", children: /* @__PURE__ */ e.jsx(We, { size: "lg" }) }) : h ? /* @__PURE__ */ e.jsxs("div", { className: "mb-16 flex h-full flex-col items-center justify-center", children: [
      /* @__PURE__ */ e.jsx("h2", { className: "mb-2 text-xl font-medium", children: "Error loading comments" }),
      /* @__PURE__ */ e.jsx("p", { className: "mb-4 text-muted-foreground", children: "Please reload the page to try again" }),
      /* @__PURE__ */ e.jsx(k, { onClick: () => window.location.reload(), children: "Reload page" })
    ] }) : o != null && o.comments.length ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx(
        gt,
        {
          commentPermalinksEnabled: c,
          fetchNextPage: y,
          hasNextPage: x,
          isFetchingNextPage: f,
          isLoading: m && !f,
          items: (o == null ? void 0 : o.comments) ?? [],
          totalItems: ((S = (j = o == null ? void 0 : o.meta) == null ? void 0 : j.pagination) == null ? void 0 : S.total) ?? 0,
          onAddFilter: u
        }
      ),
      n && /* @__PURE__ */ e.jsx("div", { className: "flex justify-center py-8", children: /* @__PURE__ */ e.jsx(k, { variant: "outline", onClick: () => a({ replace: !1 }), children: "Show all comments" }) })
    ] }) : /* @__PURE__ */ e.jsx("div", { className: "flex h-full items-center justify-center", children: /* @__PURE__ */ e.jsx(
      Qe,
      {
        title: "No comments yet",
        children: /* @__PURE__ */ e.jsx(Ue, {})
      }
    ) }) })
  ] });
};
export {
  Et as default
};
//# sourceMappingURL=comments-DIynjvs8.mjs.map
