// app/commodity/page.jsx
// Index of every commodity Voltlas tracks, grouped by category. Gives visitors and
// crawlers one hub that links to each /commodity/[slug] page.

import fs from "node:fs";
import path from "node:path";
import Link from "next/link";

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const C = { bg: "#171E2E", text: "#E8E4DA", dim: "rgba(232,228,218,0.62)", accent: "#F2A93B", up: "#5BBF8A", down: "#E8765B", line: "rgba(232,228,218,0.14)" };
const CAT_ORDER = ["energy", "base", "precious", "ag"];
const CAT_LABEL = { energy: "Energy", base: "Base metals", precious: "Precious metals", ag: "Agriculture" };

export const metadata = {
  title: "Commodity prices: energy, metals and agriculture | Voltlas",
  description: "Current prices and price history for energy, base metals, precious metals and agricultural commodities, from the U.S. EIA and the World Bank Pink Sheet.",
  alternates: { canonical: "/commodity" },
};

export default function CommodityIndex() {
  const data = JSON.parse(fs.readFileSync(path.join(process.cwd(), "public", "data", "latest.json"), "utf8"));
  const rows = data.COMMODITIES || [];
  return (
    <main style={{ minHeight: "100vh", background: C.bg, color: C.text, fontFamily: "'Archivo',system-ui,sans-serif" }}>
      <div style={{ maxWidth: 820, margin: "0 auto", padding: "40px 20px 64px" }}>
        <Link href="/" style={{ font: "600 11px 'IBM Plex Mono',monospace", color: C.accent, textDecoration: "none", letterSpacing: ".08em" }}>← VOLTLAS</Link>
        <h1 style={{ font: "800 40px/1.05 'Saira Condensed',sans-serif", textTransform: "uppercase", margin: "24px 0 10px" }}>Commodity prices</h1>
        <p style={{ color: C.dim, fontSize: 15, lineHeight: 1.7 }}>
          Energy, metals and agricultural prices, each linked to its own history page. Energy prices are daily spot prices from the U.S. Energy Information Administration. Metals and farm goods are monthly averages from the World Bank Pink Sheet.
        </p>
        {CAT_ORDER.map((cat) => {
          const list = rows.filter((r) => r.cat === cat);
          if (!list.length) return null;
          return (
            <section key={cat} style={{ marginTop: 30 }}>
              <h2 style={{ font: "800 20px 'Saira Condensed',sans-serif", textTransform: "uppercase", letterSpacing: ".04em", margin: "0 0 8px" }}>{CAT_LABEL[cat]}</h2>
              {list.map((r) => (
                <Link key={r.name} href={`/commodity/${slugify(r.name)}`} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "11px 0", borderBottom: `1px solid ${C.line}`, color: C.text, textDecoration: "none" }}>
                  <span style={{ fontSize: 15 }}>{r.name}</span>
                  <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 14, color: r.chg > 0 ? C.up : r.chg < 0 ? C.down : C.dim }}>
                    {Number(r.price).toLocaleString("en-US", { maximumFractionDigits: 2 })} {r.unit}{r.chg != null ? ` (${r.chg >= 0 ? "+" : ""}${r.chg}% m/m)` : ""}
                  </span>
                </Link>
              ))}
            </section>
          );
        })}
        <section style={{ marginTop: 36, paddingTop: 18, borderTop: `1px solid ${C.line}`, fontSize: 12, color: C.dim, lineHeight: 1.7 }}>
          <Link href="/about" style={{ color: C.accent, textDecoration: "none" }}>Sources &amp; methodology →</Link>
        </section>
      </div>
    </main>
  );
}
