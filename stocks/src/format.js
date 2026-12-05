// Numbers and names as text.

import { smallWidth, textWidth } from "./draw.js";

// ---------- settings ----------
export function parseSymbols(s) {
  const out = [];
  const parts = String(s).toUpperCase().split(/[\s,;]+/);
  for (let i = 0; i < parts.length && out.length < 8; i++) {
    const sym = parts[i].replace(/[^A-Z0-9.=^-]/g, "").slice(0, 12);
    if (sym && out.indexOf(sym) === -1) out.push(sym);
  }
  return out;
}

/** What is written on screen for a symbol: BTC-USD -> BTC, ^GSPC -> GSPC, EURUSD=X -> EURUSD; cut to fit `width`
 *  columns (the left side: 31, or 27 when it stands right of the bars of "staying"). */
export function labelOf(sym, width) {
  let s = sym.replace(/^\^/, "").replace(/-USD$|=X$|=F$/, "");
  if (!s) s = sym;
  // too wide with its market's ending (005930.KS, RELIANCE.NS): the ending goes first, not the symbol's last letter
  if (smallWidth(s) > (width || 31) && /^[^.]+\.[A-Z]{1,3}$/.test(s)) s = s.slice(0, s.indexOf("."));
  while (s.length > 1 && smallWidth(s) > (width || 31)) s = s.slice(0, -1);
  return s;
}

// ---------- numbers as text ----------
/** v (not negative) with d decimals, as [whole, decimals]. */
function fixed(v, d) {
  const m = Math.pow(10, d);
  const n = Math.round(v * m);
  let frac = d ? String(n % m) : "";
  while (frac.length < d) frac = "0" + frac;
  return [String(Math.floor(n / m)), frac];
}

export function normalWidth(s) {
  return textWidth(s, "normal");
}

/** The price as [whole, decimals]: with the decimals its market quotes it in (`hint`: 2 for shares, 4 for currencies;
 *  4 below one dollar), fewer when they do not fit the left side (31 columns): 355.58, 1234.5, 98848, 1.0987,
 *  0.1234, 123.4K. The decimal point is drawn by us, one pixel wide (the font's own takes three columns). */
export function priceParts(p, hint) {
  if (p > 0 && p < 0.00095) {
    // Under a tenth of a cent (meme coins): four decimals would read 0.0000. As price sites write it, the zeros
    // after the point are written once, their count in a small figure low beside it, then two digits:
    // ["0", "0", "4", "12"] = 0.0(4)12 = 0.00001234.
    let zeros = 0;
    while (p * Math.pow(10, zeros + 1) < 1) zeros++;
    let digits = Math.round(p * Math.pow(10, zeros + 2));
    if (digits >= 100) {
      zeros--;
      digits = Math.round(digits / 10);
    }
    return ["0", "0", String(zeros), String(digits)];
  }
  let unit = "", v = p;
  if (p >= 999999.5) {
    unit = "M";
    v = p / 1000000;
  } else if (p >= 99999.5) {
    unit = "K";
    v = p / 1000;
  }
  for (let d = unit ? 2 : p < 0.99995 ? 4 : hint >= 0 && hint <= 4 ? hint : 2; ; d--) {
    const parts = fixed(v, d);
    if (d === 0) return [parts[0] + unit, ""];
    parts[1] += unit;
    if (normalWidth(parts[0]) + 3 + normalWidth(parts[1]) <= 31) return parts;
  }
}

/** The change over span k, without its sign (the arrow and the colour say which way), or "" when it is not known. */
export function pctOf(q, k) {
  const view = q.views[k];
  if (!q.has || !view.has || !(view.prev > 0)) return "";
  const parts = fixed(Math.abs((q.price - view.prev) / view.prev * 100), 1);
  return parts[0] + "." + parts[1] + "%";
}
