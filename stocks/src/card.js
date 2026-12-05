// A ticker as a card: its elements, and how one card replaces another.

import { labelOf, normalWidth, pctOf, priceParts } from "./format.js";
import { boxOf, COLS, coverOf, LX, X0 } from "./box.js";
import { cfg, kindOf, netDown, rising, SPANS, staleOf, ui } from "./quotes.js";
import { bar, drop, live, mark, post, remember, smallWidth, SOFT, STILL, text, WHITE, wire } from "./draw.js";
import { ctl, run } from "./bar.js";
import { D } from "./tables.js";

const DRAW_MS = 800;                // how long a new card's line takes to be drawn in

// ---------- the line drawn in, the price now breathing ----------
// A new card's line is drawn in from the left, the old prices first: over it lie covers cut from the empty plate
// (its rows 8-14 are alike: the plate only changes from column to column there), one a half, and they draw back to
// the right with a bright pen at their edge. Then the pen rests on the price now and breathes - while the market
// trades and the numbers are fresh. Both are one film a colour, animations/pulse_*.anim.
export let drawIn = 0;              // when the line of the card on screen started to be drawn in (0: it is drawn)
let drawnFor = "";                  // the symbol and span whose line was drawn in last

/** How many of the line's columns are drawn in by now (COLS: all of them). Quick at first, slowing to the price now. */
function drawnTo(now) {
  if (!drawIn) return COLS;
  const t = Math.min(1, (now - drawIn) / DRAW_MS);
  return Math.round(COLS * (1 - (1 - t) * (1 - t)));
}

function still(el) {
  el.timeout = STILL;
  return el;
}

/** A 3 x 2 triangle; `nod` = 1 moves it one pixel the way it points. */
export function arrow(els, pp, x, up, colour, nod) {
  const y = 3 + (up ? -nod : nod);
  els.push(bar(pp + "u0", x + (up ? 1 : 0), y, up ? 1 : 3, 1, colour, z + 5),
    bar(pp + "u1", x + (up ? 0 : 1), y + 1, up ? 3 : 1, 1, colour, z + 5));
}

/** What stands at the top right of the box: the change in percent - or the name of the span, for a second after
 *  Start chose it and for as long as its numbers are not there yet. */
function topRight(q, now) {
  if (!q.has) return "";                         // (the empty box says why instead)
  if (ui.span !== 0 && !q.views[ui.span].has) return SPANS[ui.span].name;
  const pct = pctOf(q, ui.span);
  return pct && now < ui.nameUntil ? SPANS[ui.span].name : pct;
}

/** Where the arrow goes for this symbol, or null when it has none (market closed, or the span's name is up).
 *  `still`: numbers that are not fresh - the arrow is faint and does not nod. */
export function arrowAt(q, now) {
  const pct = pctOf(q, ui.span);
  if (!(q.open || (q.ext && ui.span === 0)) || !pct || topRight(q, now) !== pct) return null;
  const st = D.style[kindOf(q, ui.span)], stale = staleOf(q);
  return { x: 69 - smallWidth(pct) - 6, up: rising(q, ui.span), colour: stale ? st.faintLine : st.line, still: stale };
}

/** The colour of the ticker's name: the colour of its change over the span on screen - green for a rise, red for a
 *  fall, or the other way round (setting "Colours") - bright while it trades, quieter when the market is closed or
 *  the numbers are old. Grey while there is no change to go by. */
function nameColour(q, stale) {
  if (!q.has || !q.views[ui.span].has || !pctOf(q, ui.span)) return SOFT;
  if (q.ext && ui.span === 0) return D.style[kindOf(q, 0)].name;
  const st = D.style[rising(q, ui.span) !== cfg.redUp ? "up" : "down"];
  return q.open && !stale ? st.name : st.nameDim;
}

/** Everything for one ticker, in the order it is to appear (see "the card on screen" below): a black cover for the
 *  left side, the two halves of the box, then the writing. `pp` starts the ids ("a" or "b": the card on screen and
 *  the one that replaces it); the card lies in the band of z-indexes that starts at `z`. */
export function cardEls(q, pp, nod, now) {
  const kind = kindOf(q, ui.span), stale = staleOf(q), box = boxOf(q, ui.span, kind, stale), halves = D.plate[kind];
  const els = [still(bar(pp + "k", 0, 0, X0, 16, "#000000FF", z))];
  els[0]._plate = "L";                           // what lies on it: the name and the price
  const rows = q.views[ui.span].has ? q.views[ui.span].rows : null, v = rows ? drawnTo(now) : COLS;
  let x = X0;
  for (let n = 0; n < box.length; n++) {
    els.push({ id: pp + "g" + n, type: "xpmbitmap", x: x, y: 0, align: "top_left", timeout: STILL, data: box[n],
      z_index: z + 1, _plate: "R", _box: true });          // what lies on it: the percentage and the arrow
    // the part of the line not drawn in yet, covered right after its half (the bar shows each element of a request
    // as it comes: the line must not flash up in between)
    const a = Math.max(LX + v, x - X0), b = Math.min(LX + COLS, x - X0 + halves[n].w);
    if (a < b) {
      els.push({ id: pp + "m" + n, type: "xpmbitmap", x: X0 + a, y: 8, align: "top_left", timeout: STILL,
        data: coverOf(kind, n, a - (x - X0), b - (x - X0)), z_index: z + 2, _on: "R", _box: true });
    }
    x += halves[n].w;
  }
  const left = els.length;
  // While OK holds the ticker, the two bars of mark() stand in columns 0 and 2: the name moves right, clear of them.
  els.push(still(text(pp + "s", labelOf(q.sym, ctl.held ? 27 : 31), "small", ctl.held ? 6 : 2, 0, nameColour(q, stale), "top_left", z + 5)));
  const parts = q.has ? priceParts(q.price, q.hint) : ["--", ""];
  els.push(still(text(pp + "p", parts[0], "normal", 2, 6, WHITE, "top_left", z + 5)));
  if (parts[1]) {
    const w = normalWidth(parts[0]);
    els.push(still(bar(pp + "d", 2 + w + 1, 14, 1, 1, WHITE, z + 5)),
      still(text(pp + "q", parts[1], "normal", 2 + w + 3, 6, WHITE, "top_left", z + 5)));
    if (parts[2]) {                              // a price under a tenth of a cent: the count of zeros, small and low
      const x = 2 + w + 3 + normalWidth(parts[1]) + 1;
      els.push(still(text(pp + "z", parts[2], "small", x, 8, SOFT, "top_left", z + 5)),
        still(text(pp + "r", parts[3], "normal", x + smallWidth(parts[2]) + 1, 6, WHITE, "top_left", z + 5)));
    }
  }
  if (tick && tick.sym === q.sym && tickStep(now) >= 0) {     // a live tick: the changed digits glow
    const t = tickEls(pp, tickStep(now));
    for (let i = 0; i < t.length; i++) els.push(t[i]);
  }
  const top = topRight(q, now);
  const right = els.length;
  if (!q.has && (q.views[0].fails || netDown)) {      // nothing to show and the sources were asked (for this one, or
    const lost = q.views[0].fails && q.views[0].unknown;      // the last ask failed): say why, quietly, in the empty box
    // Two short lines in the middle of the box, clear of its rim. The box is columns X0 - 71 and rows 0 - 15 with a
    // rim one pixel wide; the upper line stands on rows 2-6, the lower one on rows 8-12 (a "p" or a "y" reaches down
    // to row 13), and the widest of them, "see Setup" (33 columns), keeps a dark column either side: 37 - 69.
    const one = lost ? "not found" : "no data", two = lost ? "see Setup" : "retrying";
    const mid = (str) => X0 + 1 + ((70 - X0 - smallWidth(str)) >> 1);
    els.push(still(text(pp + "e", one, "small", mid(one), 0, D.style.shut.ink, "top_left", z + 5)),
      still(text(pp + "f", two, "small", mid(two), 6, D.style.shut.faintInk, "top_left", z + 5)));
  }
  if (top) {
    els.push(still(text(pp + "c", top, "small", 69 - smallWidth(top), 0, stale ? D.style[kind].faintInk : D.style[kind].ink,
      "top_left", z + 5)));
  }
  const ar = arrowAt(q, now);
  if (ar) arrow(els, pp, ar.x, ar.up, ar.colour, nod);
  if (q.has && q.ext && ui.span === 0 && top) {  // which session: a sun coming up (before the opening), a moon (after the close)
    els.push({ id: pp + "x", type: "xpmbitmap", x: X0 + 3, y: 1, align: "top_left", timeout: STILL, z_index: z + 5,
      data: "! XPM2\n5 5 2 1\n. c none\na c #7FA2FF\n" + (q.ext === "pre" ? "a.a.a\n.aaa.\naaaaa\n.....\naaaaa" : ".aaa.\naaa..\naa...\naaa..\n.aaa.") });
  }
  for (let i = left; i < els.length; i++) els[i]._on = i < right ? "L" : "R";
  // the pen at the edge of what is drawn in, then the price now, breathing (not for a closed market or old numbers)
  const drawing = v < COLS, trades = q.has && !stale && (q.open || (q.ext && ui.span === 0));
  if (rows && (drawing ? !stale : trades)) {
    const i = drawing ? Math.max(0, v - 1) : COLS - 1;
    const film = "pulse_" + (kind.charAt(0) === "e" ? kind + (q.ext === "pre" ? "0" : "3") : kind);
    els.push({ id: pp + "h", type: "animation", path: "animations/" + film + ".anim", x: X0 + LX + i - 3, y: rows[i] - 3,
      align: "top_left", loop: !drawing, section: drawing ? "pen" : "pulse", timeout: STILL, z_index: z + 3, _on: "R" });
  }
  return els;
}

/** What a card is as a whole: which box, of which span. When this changes the card is exchanged in one step, not
 *  piece by piece. */
export function lookOf(q) {
  return (q.has ? kindOf(q, ui.span) + q.ext : "none" + q.views[0].fails + (netDown ? "x" : "")) + ui.span + (q.views[ui.span].has ? "+" : "-") + (staleOf(q) ? "!" : "");
}

/** What a card says besides: when only this changes, the elements that differ are sent. */
export function stampOf(q, now) {
  return q.ver + (cfg.redUp ? "r" : "g") + (ctl.held ? "h" : "") + topRight(q, now) + (tick && tick.sym === q.sym ? "t" + tickStep(now) : "");
}

// ---------- the card on screen ----------
// How one card replaces another was settled by watching the real bar (recordings of its screen, 25 Nov 2026):
//  - while the bar works through a draw request, each element of it comes on screen as soon as it is drawn, in the
//    order it stands in the request and on top of everything already there; the z-indexes only take effect once
//    the whole request is done;
//  - a request to delete several elements takes them away one after another, visibly.
// So a card that is put together underneath the old one shows for a
// moment half of the NEW card on top, then the old card again, then the new one - and deleting the old card shows
// it falling apart. Here the new card is one request that lies ABOVE the old card, each card in a higher band of
// z-indexes than the one before, with its elements in an order in which every moment in between is in order:
//    a black cover takes the old name and price away  ->  the two halves of the box replace the old box (and the
//    old percentage with it)  ->  the new name, the price, the percentage, the arrow.
// Writing of two tickers is never on screen together, the screen is never empty, and nothing comes back. The old
// card is deleted afterwards, where nobody sees it: underneath. The same step is used when a ticker's own look
// changes (its first numbers arrive, another span is chosen, the market opens or closes, the price crosses the
// close before). New numbers alone are sent as they are: only the elements that changed.
export let flip = 1, z = 100;       // which id prefix and which band of z-indexes the card on screen has

export async function put(q) {
  run.busy = true;
  try {
    const olds = [];
    for (const rec of live.values()) olds.push(rec.el.id);
    flip = 1 - flip;
    z += 20;
    const t0 = Date.now();
    // A line of another ticker or span, or one that was not there, is drawn in (dwell() moves the covers and the pen
    // on) - not the same line in another look (its numbers getting old, the price crossing the close before).
    const view = q.views[ui.span], what = view.has && view.rows ? q.sym + ui.span : "";
    drawIn = what && what !== drawnFor ? t0 : 0;
    drawnFor = what;
    const els = cardEls(q, "ab"[flip], 0, t0);
    const k = els.findIndex((el, i) => i > 0 && !el._box);
    const order = olds.length ? els : els.slice(1, k).concat(els[0], els.slice(k));      // the very first card: the
    await post(order.map((el) => wire(el)));     // box before the cover, or the screen would be black for a moment
    await drop(olds);
    remember(els);
  } finally {
    run.busy = false;
  }
}

/** One step of a new card's line being drawn in (dwell() takes them until it is done): the covers and the pen as
 *  they are by now; at the end the covers go and the pen comes to rest on the price now. */
export async function drawOn(q, pp, nod, now) {
  if (now - drawIn >= DRAW_MS) drawIn = 0;
  await refresh(cardEls(q, pp, nod, now));
}

/** Brings the card on screen up to date: what changed, and what is getting old, in ONE request (the bar spends 40 ms
 *  on a request before it draws anything, and a few on each element). Because the bar draws every element of a
 *  request on top of everything until the request is done, a cover or a half of the box that is sent again would
 *  hide the writing on it for that long - so whatever lies on it is sent again right after it, in the same request.
 *  Elements the card no longer has (the arrow, when the market has closed) are deleted afterwards. */
export async function refresh(els) {
  await mark();                                  // the two bars for "staying", put up or taken away
  const now = Date.now(), wires = [], again = {};
  for (let i = 0; i < els.length; i++) {
    const old = live.get(els[i].id);
    wires.push(wire(els[i]));
    els[i]._send = !old || old.s !== wires[i] || now - old.t >= 400 * els[i].timeout;
    if (els[i]._send && els[i]._plate) again[els[i]._plate] = true;
  }
  const parts = [], sent = [];
  for (let i = 0; i < els.length; i++) {
    if (els[i]._send || (els[i]._on && again[els[i]._on])) {
      parts.push(wires[i]);
      sent.push(i);
    }
  }
  if (parts.length && (await post(parts))) {
    const at = Date.now();
    for (let k = 0; k < sent.length; k++) live.set(els[sent[k]].id, { s: wires[sent[k]], t: at, el: els[sent[k]] });
  }
  const stale = [];
  for (const id of live.keys()) {
    if (!els.some((el) => el.id === id)) stale.push(id);
  }
  await drop(stale);
}

// ---------- a live tick: the digits that changed light up and cool down ----------
// When the price on screen changes while its ticker stays (a new quote during the market's hours, fresh numbers),
// the characters that changed are written over in the colour of the move - up or down from the price shown before,
// green or red by the setting "Colours" - on a soft patch of the same colour, and cool to white in about a second, in
// a few steps (one request each: a colour and a small picture). Not for a new ticker, a new span, a closed market or
// old numbers: only a real change of what is on screen.
const TICK_AT = [0, 130, 280, 450, 650, 880], TICK_K = [1, 0.78, 0.58, 0.4, 0.24, 0.1], TICK_MS = 1050;
let tick = null;                    // { sym, at, ink: "#RRGGBB", cells: [[text, font, x, y], ...] } while it glows

/** Each character of a price as cardEls() lays it out: [text, font, x, y, part, index in part] (the small count of
 *  zeros of a tiny price is one cell). */
function priceCells(parts) {
  const out = [], w = normalWidth(parts[0]);
  const run = (s, k, x0) => {
    for (let i = 0; i < s.length; i++) out.push([s[i], "normal", x0 + (i ? normalWidth(s.slice(0, i)) + 1 : 0), 6, k, i]);
  };
  run(parts[0], 0, 2);
  if (parts[1]) {
    run(parts[1], 1, 2 + w + 3);
    if (parts[2]) {
      const x = 2 + w + 3 + normalWidth(parts[1]) + 1;
      out.push([parts[2], "small", x, 8, 2, 0]);
      run(parts[3], 3, x + smallWidth(parts[2]) + 1);
    }
  }
  return out;
}

/** The cells of `now` that differ from `was` (a part that changed its length: all of it). */
function changedCells(was, now) {
  return priceCells(now).filter((c) => {
    const a = was[c[4]] || "", b = now[c[4]] || "";
    if (a === b) return false;
    return a.length !== b.length || c[4] === 2 || a[c[5]] !== b[c[5]];
  });
}

/** The columns of the price that do not glow - its other characters and the point: the soft patch leaves them out
 *  (the bar draws each element of a request on top until the request is done, so a patch over them, even a dark one,
 *  would blink over their pixels at each step). */
function clearCols(parts, cells) {
  const out = [];
  if (parts[1]) out.push([2 + normalWidth(parts[0]) + 1, 2 + normalWidth(parts[0]) + 1]);
  const all = priceCells(parts);
  for (let i = 0; i < all.length; i++) {
    const c = all[i];
    if (cells.some((d) => d[2] === c[2] && d[3] === c[3])) continue;
    out.push([c[2], c[2] + (c[1] === "small" ? smallWidth(c[0]) : normalWidth(c[0])) - 1]);
  }
  return out;
}

let shownAs = null, shownAt = 0;    // the price on screen as text (priceParts) and as a number

/** A ticker comes on screen: its price as it is put up is the one later ticks are measured from (and does not glow). */
export function watchFrom(q) {
  const parts = q.has ? priceParts(q.price, q.hint) : null;
  // (the same ticker staying on - the only one, its time over - keeps a glow that is under way)
  if (!(tick && tick.sym === q.sym && parts && shownAs && parts.join("|") === shownAs.join("|"))) tick = null;
  shownAs = parts;
  shownAt = q.price;
}

/** Called on every step of dwell(): when the price as shown has changed - the same card (`same`: its box was not
 *  exchanged), a market that trades now, numbers that are fresh - the changed characters start to glow. */
export function watch(q, now, same) {
  const parts = q.has ? priceParts(q.price, q.hint) : null;
  if (parts && shownAs && parts.join("|") !== shownAs.join("|")) {
    // another price on screen: it glows, or - not a live tick (a new span, old numbers, the same number written
    // another way) - a glow under way ends with it, its digits being those of the price before
    if (q.price !== shownAt && same && !staleOf(q) && (q.open || (q.ext && ui.span === 0))) {
      const up = q.price > shownAt;
      const cells = changedCells(shownAs, parts);
      tick = { sym: q.sym, at: now, ink: D.style[up !== cfg.redUp ? "up" : "down"].line, cells: cells, clear: clearCols(parts, cells) };
    } else tick = null;
  }
  if (parts) {
    shownAs = parts;
    shownAt = q.price;
  }
}

/** How long dwell() may rest before the glow's next step (or its end) is due. */
export function tickWait(now) {
  if (!tick) return 200;
  const k = tickStep(now);
  if (k < 0) return 200;                         // (over: dwell() rests as it did before)
  return (k + 1 >= TICK_AT.length ? TICK_MS : TICK_AT[k + 1]) - (now - tick.at) + 5;
}

/** Which step of the glow it is now (-1: over). */
function tickStep(now) {
  const t = now - tick.at;
  if (t >= TICK_MS) return -1;
  let k = 0;
  while (k + 1 < TICK_AT.length && TICK_AT[k + 1] <= t) k++;
  return k;
}

function hexMix(a, b, f) {             // "#RRGGBB.." toward "#RRGGBB.." by f (0 ... 1) -> "#RRGGBB"
  let out = "#";
  for (let i = 1; i < 7; i += 2) {
    const v = Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - f) + parseInt(b.slice(i, i + 2), 16) * f);
    out += (v < 16 ? "0" : "") + v.toString(16);
  }
  return out;
}

/** The glow's elements for step k: the soft patch (one small picture under the writing: the cells' boxes dimly lit,
 *  a ring round them dimmer, a second ring faint, rounded at the corners - on black, so plain dark colours) and the changed
 *  characters again, on top, in the colour of the move cooling toward white. */
function tickEls(pp, k) {
  const level = TICK_K[k], cells = tick.cells;
  let x0 = 99, x1 = 0, y0 = 99, y1 = 0;
  const boxes = cells.map((c) => {
    const w = c[1] === "small" ? smallWidth(c[0]) : normalWidth(c[0]);
    const b = [c[2], c[3] + 2, c[2] + w - 1, 14];         // (its letters stand on row 14, the price's base line)
    x0 = Math.min(x0, b[0] - 2);
    x1 = Math.max(x1, b[2] + 2);
    y0 = Math.min(y0, b[1] - 2);
    y1 = Math.max(y1, b[3] + 1);
    return b;
  });
  x0 = Math.max(0, x0);
  x1 = Math.min(X0 - 2, x1);
  y0 = Math.max(7, y0);                          // (clear of the name)
  y1 = Math.min(15, y1);
  const inks = [hexMix("#000000", tick.ink, 0.26 * level), hexMix("#000000", tick.ink, 0.15 * level), hexMix("#000000", tick.ink, 0.06 * level)];
  const rows = [];
  for (let y = y0; y <= y1; y++) {
    let row = "";
    for (let x = x0; x <= x1; x++) {
      let d = 9;
      for (let i = 0; i < tick.clear.length; i++) if (x >= tick.clear[i][0] && x <= tick.clear[i][1]) d = 99;
      for (let i = 0; i < boxes.length && d < 99; i++) {
        const b = boxes[i], dx = x < b[0] ? b[0] - x : x > b[2] ? x - b[2] : 0, dy = y < b[1] ? b[1] - y : y > b[3] ? y - b[3] : 0;
        d = Math.min(d, dx * dx + dy * dy);
      }
      row += d === 0 ? "a" : d <= 2 ? "b" : d <= 5 ? "c" : ".";            // (round at the corners; 99: clear)
    }
    rows.push(row);
  }
  const els = [{ id: pp + "w", type: "xpmbitmap", x: x0, y: y0, align: "top_left", timeout: STILL, z_index: z + 4,
    data: "! XPM2\n" + (x1 - x0 + 1) + " " + rows.length + " 4 1\n. c none\na c " + inks[0] + "\nb c " + inks[1] + "\nc c " + inks[2] + "\n" + rows.join("\n") }];
  const ink = hexMix("#FFFFFF", tick.ink, Math.min(1, 1.5 * level)) + "FF";
  for (let i = 0; i < cells.length; i++) {
    els.push(still(text(pp + "v" + i, cells[i][0], cells[i][1], cells[i][2], cells[i][3], ink, "top_left", z + 6)));
  }
  return els;
}
