// Relay health check: the same six product pages the live test reads, through r.jina.ai, once each.
import fs from "node:fs";
const urls = [
  "https://www.jbhifi.com.au/products/remington-all-in-1-titanium-grooming-system",
  "https://www.scorptec.com.au/product/hard-drives-&-ssds/solid-state-drives-(ssd)/100601-mz-v9p1t0bw",
  "https://www.thegoodguys.com.au/sony-premium-noise-cancelling-headphones-pink-wh1000xm5p",
  "https://www.umart.com.au/product/logitech-g502-lightspeed-wireless-gaming-mouse-910-005569-51898",
  "https://www.jbhifi.com.au/products/ps5-playstation-5-slim-console",
  "https://www.scorptec.com.au/product/memory/ddr5-desktop-memory/103569-cmk32gx5m2e6000c36",
];
const out = [];
for (const u of urls) {
  const t = Date.now();
  try {
    const r = await fetch("https://r.jina.ai/" + u, { signal: AbortSignal.timeout(60000) });
    const b = await r.text();
    out.push({ u, status: r.status, ms: Date.now() - t, bytes: b.length, hasPrice: /\$\s?\d/.test(b), head: b.slice(0, 120).replace(/\s+/g, " ") });
  } catch (e) { out.push({ u, error: String(e.message || e), ms: Date.now() - t }); }
}
fs.mkdirSync("reports", { recursive: true });
fs.writeFileSync("reports/probe5.json", JSON.stringify(out, null, 1));
console.log(JSON.stringify(out, null, 1));
