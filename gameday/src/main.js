// Gameday: NFL game day on the BUSY Bar. One game at a time as a score strip of 72 x 16: while a game is on, the
// app stays on it; when none is, the finished games and the ones to come take turns; when the season is over, the
// champions' banner. The numbers come straight from ESPN's public scoreboard over the bar's Wi-Fi.
//
// This file is generated from the author's working sources (one file, so that the bar has one script to read):
// D = generated data (team colours, sizes of the pictures, widths of the bar's letters, lengths of the animations),
// then the bar (its API, clock, controls, drawing, the change from one picture to the next), then the score strip
// (the week's games read one small request at a time, one game as a strip, the carousel, the controls, the
// big-play signs, the season's end), then the settings and the start.

const D = {"app":"io.github.windagh.gameday","team":{"ARI":"#D0103A","ATL":"#E0183C","BAL":"#7A4BD6","BUF":"#2460E8","CAR":"#10A0EA","CHI":"#FA5A12","CIN":"#FB4F14","CLE":"#FF5014","DAL":"#C4D0DE","DEN":"#FB4F14","DET":"#1E90E0","GB":"#FFB612","HOU":"#E21030","IND":"#2A66E8","JAX":"#1AA8A4","KC":"#E8162F","LAC":"#1C9BF0","LAR":"#3565F0","LV":"#C8CDD2","MIA":"#08B8BA","MIN":"#7A45D8","NE":"#D81432","NO":"#D3BC8D","NYG":"#3358DC","NYJ":"#20B06C","PHI":"#14907A","PIT":"#FFB612","SEA":"#69C828","SF":"#DC1C24","TB":"#DA1616","TEN":"#4B92DB","WSH":"#B82642","AFC":"#D81E2E","NFC":"#2452C4"},"tall":{"w":{"A":[2046,33,33,2046],"B":[2047,1057,1057,990],"C":[1022,1025,1025,1025],"D":[2047,1025,1025,1022],"E":[2047,1057,1057,1025],"F":[2047,33,33,1],"G":[1022,1025,1057,2017],"H":[2047,32,32,2047],"I":[1025,2047,1025],"J":[768,1024,1025,1023],"K":[2047,32,216,1799],"L":[2047,1024,1024,1024],"M":[2047,6,56,6,2047],"N":[2047,30,224,2047],"O":[1022,1025,1025,1022],"P":[2047,33,33,30],"Q":[1022,1025,769,1278],"R":[2047,33,225,1822],"S":[1054,1057,1057,961],"T":[1,2047,1],"U":[1023,1024,1024,1023],"V":[31,992,1024,992,31],"W":[2047,768,224,768,2047],"X":[1799,248,248,1799],"Y":[31,2016,31],"Z":[1793,1249,1049,1031]},"n":{"A":[2046,33,2046],"B":[2047,1057,990],"C":[1022,1025,1025],"D":[2047,1025,1022],"E":[2047,1057,1025],"F":[2047,33,1],"G":[1022,1025,2017],"H":[2047,32,2047],"I":[2047],"J":[768,1024,1023],"K":[2047,32,2015],"L":[2047,1024,1024],"M":[2047,30,2047],"N":[2047,1,2046],"O":[1022,1025,1022],"P":[2047,33,30],"Q":[1022,1793,2046],"R":[2047,33,2014],"S":[1054,1057,961],"T":[1,2047,1],"U":[2047,1024,2047],"V":[255,1792,255],"W":[2047,960,2047],"X":[1799,248,1799],"Y":[31,2016,31],"Z":[1793,1249,1055]}},"logo":{"ARI":[14,13,0,0],"ATL":[14,13,0,0],"BAL":[14,14,0,0],"BUF":[14,14,0,0],"CAR":[14,14,0,0],"CHI":[14,13,0,0],"CIN":[14,13,0,0],"CLE":[14,14,0,0],"DAL":[12,14,1,1],"DEN":[14,14,0,0],"DET":[14,13,0,0],"GB":[14,9,0,0],"HOU":[13,14,1,1],"IND":[12,13,1,1],"JAX":[14,14,0,0],"KC":[14,9,0,0],"LAC":[14,14,0,0],"LAR":[14,14,0,0],"LV":[12,10,1,1],"MIA":[14,14,0,0],"MIN":[14,14,0,0],"NE":[14,9,0,0],"NO":[13,9,0,1],"NYG":[14,13,0,0],"NYJ":[14,13,0,0],"PHI":[14,13,0,0],"PIT":[12,12,1,1],"SEA":[14,14,0,0],"SF":[14,9,0,0],"TB":[14,8,0,0],"TEN":[12,13,1,1],"WSH":[14,14,0,0],"AFC":[14,14,0,0],"NFC":[14,14,0,0],"XXX":[14,0]},"name":"Gameday","card":300,"roll":150,"nameW":44,"swap":733,"sign":{"td":1300,"fg":1300,"safety":1300,"two":1300,"int":1300,"fumble":1300,"sack":1300,"downs":1300,"nogood":1300,"block":1300,"who":2200,"kick":1400,"punt":1400,"q1":1300,"q3":1300,"half":1300,"twomin":1300,"final":1300,"ot":1300},"plate":{"ARI":"#D0103A","ATL":"#E0183C","BAL":"#7A4BD6","BUF":"#2460E8","CAR":"#0557A3","CHI":"#AE2306","CIN":"#AF1B07","CLE":"#B21B07","DAL":"#888E9B","DEN":"#AF1B07","DET":"#0F4F9C","GB":"#B26506","HOU":"#E21030","IND":"#2A66E8","JAX":"#0E6A75","KC":"#E8162F","LAC":"#0D54A7","LAR":"#3565F0","LV":"#30333A","MIA":"#006E82","MIN":"#7A45D8","NE":"#D81432","NO":"#937B60","NYG":"#3358DC","NYJ":"#127B58","PHI":"#0A6461","PIT":"#B26506","SEA":"#368C17","SF":"#DC1C24","TB":"#DA1616","TEN":"#305599","WSH":"#B82642","AFC":"#D81E2E","NFC":"#2452C4"},"shade":{"ARI":"#58002B","ATL":"#5F032C","BAL":"#281B5B","BUF":"#090C62","CAR":"#001245","CHI":"#4A0007","CIN":"#4A000B","CLE":"#4B000B","DAL":"#393942","DEN":"#4A000B","DET":"#020E42","GB":"#4B1600","HOU":"#600028","IND":"#0B1062","JAX":"#022032","KC":"#620227","LAC":"#000E47","LAR":"#111066","LV":"#141419","MIA":"#002037","MIN":"#26185C","NE":"#5C0227","NO":"#3E2D27","NYG":"#13105D","NYJ":"#043431","PHI":"#01212A","PIT":"#4B1600","SEA":"#063B06","SF":"#5D0520","TB":"#5C031A","TEN":"#111541","WSH":"#4E0B2A","AFC":"#5C0624","NFC":"#0A0C53"},"ink":{"ARI":"#EE2551","ATL":"#E82B4D","BAL":"#7A4BD6","BUF":"#2B65E9","CAR":"#23ABF0","CHI":"#FA5F19","CIN":"#FB5218","CLE":"#FF5014","DAL":"#C4D0DE","DEN":"#FB5218","DET":"#3099E3","GB":"#FFB714","HOU":"#EF2443","IND":"#2B67E8","JAX":"#34E0DB","KC":"#EB2940","LAC":"#239EF0","LAR":"#3565F0","LV":"#C8CDD2","MIA":"#1EF3F5","MIN":"#7A45D8","NE":"#EB2846","NO":"#D3BC8D","NYG":"#375BDD","NYJ":"#38DB8E","PHI":"#31E2C3","PIT":"#FFB714","SEA":"#7BD83C","SF":"#E52F36","TB":"#E92A2A","TEN":"#4B92DB","WSH":"#D73D5A","AFC":"#E23140","NFC":"#3967DB"},"small":{"A":4,"B":4,"C":4,"D":4,"E":4,"F":4,"G":4,"H":4,"I":1,"J":3,"K":4,"L":3,"M":5,"N":4,"O":4,"P":4,"Q":4,"R":4,"S":4,"T":3,"U":4,"V":3,"W":5,"X":3,"Y":3,"Z":3,"a":3,"b":3,"c":3,"d":3,"e":3,"f":2,"g":3,"h":3,"i":1,"j":2,"k":3,"l":1,"m":5,"n":3,"o":3,"p":3,"q":3,"r":2,"s":3,"t":2,"u":3,"v":3,"w":5,"x":3,"y":3,"z":3,"0":3,"1":2,"2":3,"3":3,"4":3,"5":3,"6":3,"7":3,"8":3,"9":3,",":1,":":1,".":1,"%":4,"/":2,"-":2,"+":3," ":1,"&":4,"#":5},"smallGap":1,"xl":{"0":7,"1":4,"2":7,"3":7,"4":7,"5":7,"6":7,"7":7,"8":7,"9":7},"bold":{"A":6,"B":6,"C":6,"D":6,"E":5,"F":5,"G":6,"H":6,"I":4,"J":5,"K":6,"L":5,"M":9,"N":7,"O":6,"P":6,"Q":6,"R":6,"S":6,"T":6,"U":6,"V":7,"W":10,"X":6,"Y":6,"Z":6,"0":6,"1":6,"2":6,"3":6,"4":6,"5":6,"6":6,"7":6,"8":6,"9":6,"+":6,"-":3," ":4,"'":1,".":2},"normal":{"0":5,"1":5,"2":5,"3":5,"4":5,"5":5,"6":5,"7":5,"8":5,"9":5},"sd":{"w":[5,3,5,5,5,5,5,5,5,5],"r":[[14,27,27,27,27,27,14],[3,7,3,3,3,3,7],[14,27,3,6,12,24,31],[30,3,3,14,3,3,30],[3,7,11,19,31,3,3],[31,24,30,3,3,27,14],[14,24,24,30,27,27,14],[31,3,3,6,6,12,12],[14,27,27,14,27,27,14],[14,27,27,15,3,3,14]],"t":{"w":["#FFFFFF","#FFFCF7","#FFF7ED","#FFF2E1","#FFEDD5","#FFE8C8","#FFE2BA"],"d":["#6E6E70","#6D6C6C","#6C6A67","#6B6762","#6A645C","#696156","#685E50"],"g":["#FFECA0","#FDE492","#FADA7F","#F7CE6A","#F3C254","#F0B53C","#ECA824"],"l":["#96783A","#927437","#8C6E33","#85682E","#7F6229","#775B24","#70541E"]}},"cd":{"w":[7,5,7,7,7,7,7,7,7,7],"r":[[62,127,99,99,99,99,99,99,99,127,62],[6,14,30,6,6,6,6,6,6,31,31],[62,127,99,3,7,30,56,112,96,127,127],[62,127,99,3,30,30,3,3,99,127,62],[6,14,30,54,102,102,127,127,6,6,6],[127,127,96,96,126,127,3,3,99,127,62],[62,127,99,96,126,127,99,99,99,127,62],[127,127,3,6,6,12,12,24,24,24,24],[62,127,99,99,62,127,99,99,99,127,62],[62,127,99,99,99,127,63,3,99,127,62]],"t":["#FFF4DE","#FEF1D6","#FEECCB","#FDE6BF","#FCDFB0","#FBD8A1","#F9D191","#F8C980","#F7C16E","#F5B95B","#F4B048"]},"pd":{"w":[7,4,7,7,7,7,7,7,7,7],"r":[[62,127,99,99,99,99,99,99,127,62],[6,14,14,6,6,6,6,6,15,15],[62,127,99,7,14,28,56,112,127,127],[62,127,99,3,14,15,3,99,127,62],[6,14,30,54,102,127,127,6,6,6],[127,127,96,96,126,127,3,3,127,126],[62,127,96,96,126,127,99,99,127,62],[127,127,3,6,14,12,24,24,24,24],[62,127,99,99,62,127,99,99,127,62],[62,127,99,99,127,63,3,3,127,62]],"t":["#FFFFFF","#FFFDFA","#FFFAF4","#FFF7ED","#FFF4E5","#FFF1DD","#FFEDD5","#FFEACC","#FFE6C3","#FFE2BA"]}};
// ===== core.js =====
const APP = D.app;
const API = "http://localhost/api/";
const OFF = 300;                    // where elements wait off-screen
const T = 20, STILL = 120;          // seconds an element lives without being sent again: moving parts, still parts
const WHITE = "#FFFFFFFF", SOFT = "#FFFFFFB0", FAINT = "#FFFFFF66";
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
function dayLabel(lt, today) {
const a = Date.UTC(lt.getUTCFullYear(), lt.getUTCMonth(), lt.getUTCDate());
const b = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
const ahead = Math.round((a - b) / 86400000);
if (ahead === 0) return "Today";
return ahead >= 7 ? lt.getUTCMonth() + 1 + "/" + lt.getUTCDate() : DAYS[lt.getUTCDay()];
}
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
let stopped = false;
let busy = false;                   // a change of page or of game is running: no internet request starts meanwhile
let offline = false;                // the last request to the internet failed
const sleep = (ms) => new Promise((done) => setTimeout(done, Math.max(0, ms)));
const ctl = { held: false, turn: 0, start: false, ok: false };
let onBack = null;                  // an app may take the Back key itself: a function that returns true = "taken, the app goes on"
let wake = null;
function nap(ms) {
return new Promise((done) => {
const timer = setTimeout(() => {
wake = null;
done();
}, Math.max(0, ms));
wake = () => {
clearTimeout(timer);
wake = null;
done();
};
});
}
function stay(end) {
if (ctl.ok) {
ctl.ok = false;
ctl.held = !ctl.held;
}
return !stopped && ctl.turn === 0 && (ctl.held || Date.now() < end);
}
const pad2 = (n) => (n < 10 ? "0" : "") + n;
function report(what, err) {
console.error(APP + ": " + what + ": " + (err && err.message ? err.message : String(err)));
}
let callWait = 0, netWait = 0;
let unanswered = 0;                 // requests to the bar that got no answer at all, counted
function within(p, ms) {
if (!ms) return p;
return new Promise((done, fail) => {
const timer = setTimeout(() => fail(new Error("no answer in " + ms + " ms")), ms);
p.then((v) => {
clearTimeout(timer);
done(v);
}, (err) => {
clearTimeout(timer);
fail(err);
});
});
}
async function call(method, path, body, type) {
try {
const init = body === undefined ? { method: method }
: { method: method, headers: { "Content-Type": type || "application/json" }, body: body };
const res = await within(fetch(API + path, init), callWait);
const text = await within(res.text(), callWait);
return { ok: res.ok, status: res.status, text: text };
} catch (err) {
unanswered++;
return { ok: false, status: 0, text: String(err) };
}
}
async function getJson(url) {
const res = await within(fetch(url), netWait);
const text = await within(res.text(), netWait);
if (!res.ok) {
throw new Error("HTTP " + res.status);
}
return JSON.parse(text);
}
const errs = { draw: 0, net: 0, saved: "" };
function saveErrs() {
const line = "draw " + errs.draw + " net " + errs.net;       // the file is rewritten when an error count changes,
if (line === errs.saved) return;                            // not every time a host answers: that would wear the flash
errs.saved = line;
call("POST", "storage/write?path=/ext/data/errors.txt", line + " sources " + JSON.stringify(sources), "application/octet-stream");
}
const sources = {};
async function getJsonAny(hosts, path) {
let last;
for (let i = 0; i < hosts.length; i++) {
try {
const got = await getJson(hosts[i] + path);
sources[hosts[i].slice(8)] = (sources[hosts[i].slice(8)] || 0) + 1;
if (i > 0) console.log(APP + ": " + hosts[i].slice(8) + " answered instead of " + hosts[0].slice(8));
return got;
} catch (err) {
last = err;
}
}
throw last;
}
async function loadSettings() {
const got = await call("GET", "apps/settings?app_id=" + APP);
try {
return (got.ok && JSON.parse(got.text).values) || {};
} catch (err) {
return {};
}
}
let zoneMs = 0;
async function syncTime() {
const got = await call("GET", "time");
const m = got.ok && /T\d+:\d+:\d+(?:\.\d+)?(Z|[+-]\d\d:?\d\d)?/.exec(got.text);
if (m && m[1] && m[1] !== "Z") {
const sign = m[1][0] === "-" ? -1 : 1;
const digits = m[1].replace(/[^0-9]/g, "");
zoneMs = sign * (Number(digits.slice(0, 2)) * 60 + Number(digits.slice(2, 4))) * 60000;
} else if (m) {
zoneMs = 0;
}
}
function local(ms) {
return new Date((ms === undefined ? Date.now() : ms) + zoneMs);
}
function smallWidth(s) {
let w = 0;
for (let i = 0; i < s.length; i++) {
w += D.small[s[i]] || 4;
}
return w + D.smallGap * (s.length - 1);
}
function fontWidth(s, table, other) {
let w = 0;
for (let i = 0; i < s.length; i++) {
w += s[i] === ":" ? 1 : (table[s[i]] || other);
}
return w + s.length - 1;
}
function textWidth(s, font) {
if (font === "small") return smallWidth(s);
if (font === "extra_large") return fontWidth(s, D.xl, 7);
if (font === "bold") return fontWidth(s, D.bold, 6);
return fontWidth(s, D.normal, 5);
}
function text(id, s, font, x, y, color, align, z) {
return { id: id, type: "text", text: s, font: font, x: x, y: y, align: align || "top_left", color: color,
timeout: T, z_index: z === undefined ? 4 : z };
}
function bar(id, x, y, w, h, color, z) {
return { id: id, type: "rectangle", x: x, y: y, width: w, height: h, fill: "solid", fill_colors: [color],
border_width: 0, timeout: T, z_index: z };
}
function image(id, path, x, y, z, w) {
return { id: id, type: "image", path: path, x: x, y: y, align: "top_left", timeout: STILL, z_index: z, _w: w,
_solid: w !== undefined };
}
const digitsMade = new Map();
function digitsWide(s) {
let w = s.length - 1;
for (let i = 0; i < s.length; i++) w += s[i] === ":" ? 2 : D.sd.w[s.charCodeAt(i) - 48] || 5;
return w;
}
function digitsEl(id, s, x, y, tone, z) {
const key = s + tone;
let data = digitsMade.get(key);
if (!data) {
const lines = ["", "", "", "", "", "", ""], keys = "abcdefg";
for (let i = 0; i < s.length; i++) {
const d = s.charCodeAt(i) - 48, colon = s[i] === ":";
const w = colon ? 2 : D.sd.w[d], rows = colon ? [0, 3, 3, 0, 3, 3, 0] : D.sd.r[d];
for (let r = 0; r < 7; r++) {
for (let k = w - 1; k >= 0; k--) lines[r] += rows[r] >> k & 1 ? keys[r] : ".";
if (i < s.length - 1) lines[r] += ".";
}
}
data = "! XPM2\n" + lines[0].length + " 7 8 1\n. c none\n";
for (let r = 0; r < 7; r++) data += keys[r] + " c " + D.sd.t[tone][r] + "\n";
data += lines.join("\n");
if (digitsMade.size > 16) digitsMade.clear();
digitsMade.set(key, data);
}
return { id: id, type: "xpmbitmap", x: x, y: y, align: "top_left", timeout: T, z_index: z === undefined ? 4 : z, data: data };
}
function clockEls(p, hour, ampm, y, faint) {
const hh = hour.split(":")[0], mm = hour.split(":")[1];
const hw = digitsWide(hour), x0 = 36 - ((hw + 2 + smallWidth(ampm)) >> 1);
const cx = x0 + digitsWide(hh) + 1;
return [digitsEl(p + "m2", hh, x0, y, "w"), digitsEl(p + "mc", ":", cx, y, "w"), digitsEl(p + "mm", mm, cx + 3, y, "w"),
text(p + "m3", ampm, "small", x0 + hw + 2, y, faint)];
}
function span(el) {
let w = el._w;
if (w === undefined) {
w = el.type === "text" ? textWidth(el.text, el.font) : el.type === "rectangle" ? el.width
: el.type === "xpmbitmap" ? Number(el.data.split("\n")[1].split(" ")[0]) : 16;
}
if (el.align === "top_right") return [el.x - w + 1, el.x];
if (el.align === "top_mid") return [el.x - (w >> 1), el.x - (w >> 1) + w - 1];
return [el.x, el.x + w - 1];
}
let band = 1000000000;           // pages can go above the one on screen (nextBand) or under it (roll)
const COLS = 6, COL_W = 12;
function nextBand() {
band += 20;
return band;
}
function lift(els, p, z) {
for (let i = 0; i < els.length; i++) els[i].z_index += z + 1;
for (let n = COLS - 1; n >= 0; n--) {
const a = n * COL_W, b = a + COL_W - 1;
if (n > 0 && els.some((el) => el._solid && el.x <= a && el.x + el._w - 1 >= b)) continue;
els.unshift({ id: p + "bk" + n, type: "rectangle", x: a, y: 0, width: COL_W, height: 16, fill: "solid",
fill_colors: ["#000000FF"], border_width: 0, timeout: STILL, z_index: z, _bk: true, _solid: true, _w: COL_W });
}
return els;
}
function bandOf(p) {
const rec = live.get(p + "bk0");
return rec ? rec.el.z_index : nextBand();
}
function skipOurs(key, value) {
return key.charCodeAt(0) === 95 ? undefined : value;
}
function wire(el, dx, dy) {
if (dx || dy) {
const moved = Object.assign({}, el);
moved.x = el.x + (dx || 0);
moved.y = el.y + (dy || 0);
return JSON.stringify(moved, skipOurs);
}
return JSON.stringify(el, skipOurs);
}
const live = new Map();             // id -> { s: the element as last sent, t: when, el }
async function post(parts) {
const got = await call("POST", "display/draw",
'{"application_name":"' + APP + '","priority":50,"elements":[' + parts.join(",") + "]}");
if (!got.ok) {
errs.draw++;
report("draw", got.status + " " + got.text.slice(0, 80));
if (got.status !== 400) unsure();
}
return got.ok;
}
async function postAll(parts, n) {
let ok = true;
for (let i = 0; i < parts.length; i += n || 8) {
if (!(await post(parts.slice(i, i + (n || 8))))) ok = false;
}
return ok;
}
async function drop(ids) {
for (let i = 0; i < ids.length; i++) {
live.delete(ids[i]);
}
if (ids.length === 0) return;
const got = await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: ids }));
if (got.ok || got.status !== 400 || ids.length === 1) return;
for (let i = 0; i < ids.length; i++) {     // one id that is already gone makes the bar refuse the whole list
await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: [ids[i]] }));
}
}
function remember(els) {
const at = Date.now();
live.clear();
for (let i = 0; i < els.length; i++) {
live.set(els[i].id, { s: wire(els[i]), t: at, el: els[i] });
}
}
function unsure() {
for (const rec of live.values()) rec.t = 0;
}
const MARK = ["zz_h1", "zz_h2"];
let markOn = false, markAt = 0;
async function mark() {
if (ctl.held && (!markOn || Date.now() - markAt > 40000)) {
await post(MARK.map((id, n) => '{"id":"' + id + '","type":"rectangle","x":' + (n * 2) + ',"y":0,"width":1,"height":3,' +
'"fill":"solid","fill_colors":["#FFFFFF8C"],"border_width":0,"timeout":' + STILL + ',"z_index":2147482000}'));
markOn = true;
markAt = Date.now();
} else if (!ctl.held && markOn) {
await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: MARK }));
markOn = false;
}
}
let labelEnd = 0;
async function label(one, two, ms, dir) {
const parts = (dx) => {
const out = ['{"id":"zz_l0","type":"rectangle","x":' + (8 + dx) + ',"y":' + (two ? 0 : 2) + ',"width":56,"height":' +
(two ? 16 : 12) + ',"radius":2,"fill":"solid","fill_colors":["#000000FF"],"border_width":1,' +
'"border_color":"#FFFFFF40","timeout":4,"z_index":2147482500}',
'{"id":"zz_l1","type":"text","text":"' + one + '","font":"small","x":' + (36 + dx) + ',"y":' + (two ? 0 : 3) +
',"align":"top_mid","color":"#FFFFFFB0","timeout":4,"z_index":2147482501}'];
if (two) {
out.push('{"id":"zz_l2","type":"text","text":"' + two + '","font":"small","x":' + (36 + dx) + ',"y":7,' +
'"align":"top_mid","color":"#FFFFFF66","timeout":4,"z_index":2147482501}');
}
return out;
};
if (labelEnd) await unlabel(true);             // one label at a time
if (dir) await post(parts(36 * dir));          // it comes in from the side the knob was turned to
await post(parts(0));
labelIds = two ? ["zz_l0", "zz_l1", "zz_l2"] : ["zz_l0", "zz_l1"];
labelEnd = Date.now() + (ms || 1000);
}
let labelIds = [];
async function unlabel(now) {
if (!labelEnd || (!now && Date.now() < labelEnd)) return;
labelEnd = 0;
await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: labelIds }));
}
async function show(els, partial) {
if (ctl.held !== markOn || markOn) await mark();
if (labelEnd) await unlabel();
const now = Date.now(), lost = unanswered;
let batch = [];
let refused = false;
const flush = async () => {
if (batch.length === 0) return;
const sent = batch;
batch = [];
if (await post(sent.map((b) => b.s))) {
const at = Date.now();
for (let i = 0; i < sent.length; i++) {
live.set(sent[i].el.id, { s: sent[i].s, t: at, el: sent[i].el });
}
} else {
refused = true;
}
};
for (let i = 0; i < els.length; i++) {
const el = els[i];
const s = wire(el);
const old = live.get(el.id);
if (old && old.s === s && now - old.t < 400 * el.timeout) continue;
batch.push({ el: el, s: s });
if (batch.length === 4) await flush();       // (four: the pieces of a strip's middle go in one request)
if (unanswered !== lost) return;             // the bar is not answering: this pass is over, the next one starts afresh
if (refused) return;                         // the screen is another app's: so is the rest; the next pass sends all
}
await flush();
if (partial || unanswered !== lost || refused) return;
const keep = new Set();
for (let i = 0; i < els.length; i++) keep.add(els[i].id);
const stale = [];
for (const id of live.keys()) {
if (!keep.has(id)) stale.push(id);
}
await drop(stale);
}
function inOrder(els, dir) {
const out = [];
const col = (x) => Math.floor(Math.max(0, Math.min(COLS * COL_W - 1, x)) / COL_W);
for (let k = 0; k < COLS; k++) {
const n = dir > 0 ? k : COLS - 1 - k;
for (let i = 0; i < els.length; i++) {
if (els[i]._solid && col(span(els[i])[dir > 0 ? 0 : 1]) === n) out.push(els[i]);
}
for (let i = 0; i < els.length; i++) {
if (!els[i]._solid && col(span(els[i])[dir > 0 ? 1 : 0]) === n) out.push(els[i]);
}
}
return out;
}
async function firstShow(els) {
if (await post(inOrder(els, 1).map((el) => wire(el)))) remember(els);       // (not taken as drawn when the bar refused it)
}
const SPLASH_MS = 1500;             // the film's length: 30 pictures, 20 a second
let splashUp = 0;                   // when the film was sent; 0: none is on screen
async function splash(z) {
await post(['{"id":"zz_sp","type":"animation","path":"animations/splash.anim","x":0,"y":0,"align":"top_left",' +
'"loop":false,"section":"default","timeout":60,"z_index":' + z + "}"]);
splashUp = Date.now();
}
async function splashEnd() {
const end = splashUp + SPLASH_MS + 100;
while (splashUp && !stopped && Date.now() < end) await nap(end - Date.now());
ctl.turn = 0;
ctl.ok = ctl.start = false;
}
async function splashOff() {
if (!splashUp) return;
splashUp = 0;
await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: ["zz_sp"] }));
}
const timing = [];                  // measuring builds only: how long each step of the last changes took
async function change(els, dir, light) {
busy = true;
const t0 = Date.now(), mark = [];
try {
const olds = [];
for (const id of live.keys()) olds.push(id);
const parts = inOrder(els, dir || 1).map((el) => wire(el));
if (light) {
parts.unshift('{"id":"zz_band","type":"animation","path":"animations/band.anim","x":0,"y":0,"align":"top_left",' +
'"loop":false,"section":"default","timeout":5,"z_index":2147483000}');
}
const drawn = await post(parts);
mark.push(Date.now() - t0);                   // new page drawn
await drop(olds);
mark.push(Date.now() - t0);                   // old page gone
remember(els);
if (!drawn) unsure();
if (light) {
await sleep(D.band);
await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: ["zz_band"] }));
}
} finally {
busy = false;
if (D.debug) {
timing.push((light ? "L " : "C ") + els.length + "/" + mark.join(" "));
call("POST", "storage/write?path=/ext/data/timing.txt", timing.join("\n"), "application/octet-stream");
}
}
}
async function roll(els, dir, blind) {
busy = true;
try {
const olds = [], way = blind || (dir < 0 ? "roll_dn" : "roll_up");   // (blind "flip": over the two marks only)
for (const id of live.keys()) olds.push(id);
for (let i = 0; i < els.length; i++) els[i].z_index -= 40;   // lifted one band above; it belongs one band under
band -= 40;
const whole = (await postAll(inOrder(els, 1).map((el) => wire(el, OFF, 0)))) && (await postAll(els.map((el) => wire(el))));
const t0 = Date.now();
const ms = /^side/.test(way) ? Math.round(D.roll * 11 / 6) : D.roll;    // (the curtain sideways has 11 frames, up / down 6)
await post([cardAnim("zz_c1", way + "_in", 0)]);
await sleep(ms - 30 - (Date.now() - t0));         // the request below needs about that long to take effect
await drop(olds);
if (whole) remember(els);
else await show(els, true);
await post([cardAnim("zz_c2", way + "_out", 0), cardAnim("zz_c1", way + "_in", OFF)]);
await sleep(ms + 50);
await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: ["zz_c1", "zz_c2"] }));
} finally {
busy = false;
}
}
async function notice(name, ms) {
busy = true;
try {
await post([cardAnim("zz_c1", "card_" + name + "_down", 0)]);
await sleep(D.card + (ms || 1200));
await post([cardAnim("zz_c2", "card_" + name + "_up", 0), cardAnim("zz_c1", "card_" + name + "_down", OFF)]);
await sleep(D.card + 60);
await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: ["zz_c1", "zz_c2"] }));
} finally {
busy = false;
}
}
function cardAnim(id, name, x) {
return '{"id":"' + id + '","type":"animation","path":"animations/' + name + '.anim","x":' + x + ',"y":0,"align":"top_left",' +
'"loop":false,"section":"default","timeout":20,"z_index":' + (id === "zz_c1" ? 2147481000 : 2147481001) + "}";
}
async function shutter(kind, els) {
busy = true;
try {
const olds = [], t0 = Date.now();
for (const rec of live.values()) olds.push(rec.el);
await post([cardAnim("zz_c1", "card_" + kind + "_down", 0)]);
const made = await post(inOrder(els, 1).map((el) => wire(el, 0, 32)));
await sleep(D.card + 1000 - (Date.now() - t0));
const moved = await post(olds.map((el) => wire(el, 0, -32)).concat(els.map((el) => wire(el))));
await drop(olds.map((el) => el.id));
remember(els);
if (!made || !moved) unsure();
await post([cardAnim("zz_c2", "card_" + kind + "_up", 0), cardAnim("zz_c1", "card_" + kind + "_down", OFF)]);
await sleep(D.card + 60);
await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: ["zz_c1", "zz_c2"] }));
} finally {
busy = false;
}
}
const feeds = [];                   // async (now) => true when it asked for something
let fails = 0, netPause = 0;        // after a failure the internet is left alone for 10 s, 20 s, 40 s ... up to 2 min
let wifiUp = true;                  // what the bar said about its Wi-Fi when a request last failed
async function dataLoop() {
while (!stopped) {
let did = false;
if (!busy) {
const now = Date.now();
for (let i = 0; i < feeds.length && !did; i++) {
try {
did = await feeds[i](now);
if (did) {
offline = false;
fails = 0;
}
} catch (err) {
did = true;
offline = true;
errs.net++;
fails++;
netPause = Date.now() + Math.min(120000, 10000 * Math.pow(2, fails - 1));
report("data", err);
const wifi = await call("GET", "wifi/status");     // is it the Wi-Fi, or do the hosts not answer?
wifiUp = !wifi.ok || /"state"\s*:\s*"connected"/.test(wifi.text);
}
}
}
if (Date.now() - started > 100000 || errs.saved || errs.draw || errs.net) saveErrs();
await sleep(did ? 250 : 1000);
}
}
const started = Date.now();
let zoneDue = Date.now() + 3600000;
feeds.push(async (now) => {         // the time zone again every hour (summer time)
if (now < zoneDue) return false;
zoneDue = now + 3600000;
await syncTime();
return false;
});
const unbind = listen("input", (event) => {
if (stopped) return;
if (D.debug) console.log(APP + " input " + JSON.stringify(event));
if (event.key === "back") {
if (event.action !== "short") return;
if (onBack && onBack()) {       // (Flight: a step back, or "end the flight?")
if (wake) wake();
return;
}
stopped = true;                 // every loop ends at its next step; then nothing keeps the app alive
setTimeout(unbind, 10);
} else if (event.key === "encoder") {
ctl.turn += event.delta > 0 ? 1 : event.delta < 0 ? -1 : 0;
} else if (event.action === "short" && event.key === "ok") {
ctl.ok = true;
} else if (event.action === "short" && event.key === "start") {
ctl.start = true;
} else {
return;
}
if (wake) wake();
});
// ===== scores.js =====
const LIVE = "#45E06FFF", DOWN = "#FFC61AFF";
const PER_GAME = D.quick ? 2500 : 6000;         // ms a game stays up (test builds: shorter)
const BREAK_TOUR = false;           // true: when the game on show goes into a break (end of a quarter, halftime, a
const BREAK_WAIT = 18000;
const FINAL_STAY = 20000;           // ms the final of the game on show stays before another game takes its place
const TIMEOUT_MS = 120000;          // how long a timeout usually takes on air; only used for the estimate
const HALFTIME_MS = (D.halftime || 13) * 60000;     // an NFL halftime (the title game's is about twice that); estimate only
const SOON_MS = 3600000;            // from this long before kick-off a game counts as "on"
let downStays = false;              // setting "Down & distance" = always: it keeps its row, clock and quarter take turns
let teamsAsText = !!D.lettersOnly;  // the two teams as their three letters instead of their logos
let TEAMS = ["CHI"];                // followed teams, first one first (set from the app's "My team" setting)
let gameIndex = 0;                  // which game of the playlist is next; carries on from one visit to the next
let scoresUp = false;               // the strip is on screen (live games are then refreshed faster)
let scoresWanted = true;            // false: the app does not show scores at all, so none are asked for
let onlyMine = false;               // true: only the followed team's game (when it has one this week)
let mainId = null;                  // Scores app: THE game (the one it stays on)
let onScreen = null;                // the game on screen
const LEAGUE = D.league || "nfl", COLLEGE = LEAGUE === "college-football";
const LIST_HOSTS = ["https://sports.core.api.espn.com"], LIST_PATH = "/v2/sports/football/leagues/" + LEAGUE + "/events?limit=40";
const GAME_HOSTS = ["https://site.api.espn.com", "https://site.web.api.espn.com"];
const GAME_PATH = "/apis/site/v2/sports/football/" + LEAGUE + "/scoreboard/";
function teamKey(abbr) {
return COLLEGE ? String((D.teamId || {})[abbr] || "") : abbr.toLowerCase();
}
for (let i = 0; i < (D.dead || 0); i++) GAME_HOSTS[i] = LIST_HOSTS[i] = "https://dead" + i + ".espn.invalid";     // test builds
const STALE_MS = 150000;            // a live game's numbers older than this are shown as not fresh
callWait = 7000;
netWait = 15000;
let gameIds = [];
let weekN = 0;
let mineIds = null, mineFor = "";
function mineToCome() {
if (mineIds === null) return true;
for (let i = 0; i < mineIds.length; i++) if (!games.get(mineIds[i])) return true;
return false;
}
const games = new Map();            // id -> game
const fetched = new Map();          // id -> { at: when we last have it from, hold: do not ask again before }
let listLoaded = false, listDue = 0;
let lastKnown = {}, lastRead = false, lastDirty = false, keepDue = 0;
const KEPT_SKIP = { at: 1, play: 1, playAt: 1, playClock: 1, word: 1, wordAt: 1, wordBy: 1, wordPlay: 1, cardPlay: 1,
tickFrom: 1, tickAt: 1 };
function keptOf(g) {
if (!(g.state === "post" || (g.state === "pre" && g.start - Date.now() > 2 * 3600000))) return null;
const k = {};
for (const key in g) {
const v = g[key];
if (!KEPT_SKIP[key] && (typeof v === "number" || typeof v === "string" || typeof v === "boolean")) k[key] = v;
}
return k;
}
let keptUsed = false;
function useKept() {
keptUsed = true;
const now = Date.now();
for (let i = 0; i < gameIds.length; i++) {
const id = gameIds[i], k = lastKnown[id];
if (!k || !k[2] || games.get(id) || k[2].id !== id) continue;
if (k[0] === "pre" && k[1] - now < 2 * 3600000) continue;        // (by now about to start: asked for)
const g = {};
for (const key in k[2]) g[key] = k[2][key];
g.at = now;
g.play = "";
games.set(id, g);
fetched.set(id, { at: now, hold: 0 });
}
}
function keepWeek() {
const st = {};
for (let i = 0; i < gameIds.length; i++) if (lastKnown[gameIds[i]]) st[gameIds[i]] = lastKnown[gameIds[i]];
lastDirty = false;
call("POST", "storage/write?path=/ext/data/week.json", JSON.stringify({ at: Date.now(), list: listAt, team: TEAMS[0], ids: gameIds, wk: weekN,
st: st }), "application/octet-stream");
}
let roundUntil = 0;
function allSeen() {
if (!roundUntil) return false;                 // which games there are is not known yet
if (Date.now() > roundUntil) return true;
for (let i = 0; i < weekN; i++) if (!games.get(gameIds[i])) return false;
return true;
}
function firstLooks(now) {
const n = weekN, live = [], out = [];
let lo = -1, hi = n;
for (let i = 0; i < n; i++) {
const g = games.get(gameIds[i]), k = lastKnown[gameIds[i]];
const state = g ? (isOn(g) ? "in" : g.state) : k ? (k[0] === "pre" && k[1] < now ? "in" : k[0]) : "";
if (state === "in") live.push(i);
else if (state === "post") lo = i;
else if (state === "pre" && hi === n) hi = i;
}
for (let i = 0; i < n; i++) {
const id = gameIds[i], k = lastKnown[id];
let v;
if (mineIds && mineIds.indexOf(id) !== -1) v = 9e11;
else if (k && k[0] === "in") v = 8e11;
else if (k && k[0] === "pre") v = k[1] < now + 3600000 ? 7e11 - Math.abs(now - k[1]) / 1000 : 1e11;
else if (k) v = 2e11;
else if (live.length) {
let d = n;
for (let j = 0; j < live.length; j++) d = Math.min(d, Math.abs(i - live[j]));
v = 6e11 - d * 1e9;
} else v = (i > lo && i < hi ? 5e11 : 3e11) - Math.abs(i - (lo + hi) / 2) * 1e9;
out.push(v - i);
}
return out;
}
let listAt = 0;
const ranked = {};                  // team number -> AP rank, from the last poll read
function usDay(ms) {
const d = new Date(ms - 36000000);
return "" + d.getUTCFullYear() + pad2(d.getUTCMonth() + 1) + pad2(d.getUTCDate());
}
function aheadDates() {
const now = Date.now();
return "&dates=" + usDay(now) + "-" + usDay(now + 7 * 86400000);
}
async function addIds(into, path) {
const got = await getJsonAny(LIST_HOSTS, path);
const items = got.items || [];
for (let i = 0; i < items.length; i++) {
const m = /\/events\/(\d+)/.exec(items[i].$ref || "");
if (m && into.indexOf(m[1]) === -1) into.push(m[1]);
}
}
const FBS_ALL = 30;
async function collegeIds() {
const week = [], ahead = [], fbs = [];
for (const group of ["80", "81"]) {            // FBS, FCS
await addIds(week, LIST_PATH.replace("limit=40", "limit=200&groups=" + group));
if (group === "80") for (let i = 0; i < week.length; i++) fbs.push(week[i]);
}
for (const group of ["80", "81"]) {            // and the next seven days (without them: the week alone)
try {
const got = [];
await addIds(got, LIST_PATH.replace("limit=40", "limit=200&groups=" + group) + aheadDates());
for (let i = 0; i < got.length; i++) {
if (ahead.indexOf(got[i]) === -1) ahead.push(got[i]);
if (group === "80" && fbs.indexOf(got[i]) === -1) fbs.push(got[i]);
}
} catch (err) {
report("ahead", err);
}
}
const teams = [];
const mine = teamKey(TEAMS[0]);
if (mine) teams.push(mine);
let year = new Date().getUTCFullYear() - (new Date().getUTCMonth() < 6 ? 1 : 0);
try {
const index = await getJsonAny(LIST_HOSTS, "/v2/sports/football/leagues/" + LEAGUE + "/rankings");
const items = index.items || [];
let ref = "";
for (let i = 0; i < items.length && !ref; i++) if (/\/rankings\/1\?/.test(items[i].$ref || "")) ref = items[i].$ref;
const y = /\/seasons\/(\d{4})\//.exec(ref);
if (y) year = Number(y[1]);
if (ref) {
const poll = await getJson(ref.replace(/^http:/, "https:"));
const ranks = poll.ranks || [];
for (const k in ranked) delete ranked[k];
for (let i = 0; i < ranks.length; i++) {
const m = /\/teams\/(\d+)/.exec((ranks[i].team || {}).$ref || "");
if (m) {
ranked[m[1]] = ranks[i].current;
if (teams.indexOf(m[1]) === -1) teams.push(m[1]);
}
}
}
} catch (err) {
report("poll", err);                         // without the poll: the followed team's game alone
}
const want = {};
for (let i = 0; i < teams.length; i++) {
try {
const got = await getJsonAny(LIST_HOSTS, "/v2/sports/football/leagues/" + LEAGUE + "/seasons/" + year + "/teams/" + teams[i] + "/events?limit=30");
const items = got.items || [];
for (let k = 0; k < items.length; k++) {
const m = /\/events\/(\d+)/.exec(items[k].$ref || "");
if (m) want[m[1]] = true;
}
} catch (err) {
if (i === 0) throw err;                    // not even the followed team's: tried again later
}
}
listAt = Date.now();
if (fbs.length <= FBS_ALL) for (let i = 0; i < fbs.length; i++) want[fbs[i]] = true;
const mineWeek = week.filter((id) => want[id]);
return { week: mineWeek, ahead: ahead.filter((id) => want[id] && mineWeek.indexOf(id) === -1) };
}
async function loadList() {
let ids = [], ahead = [];
try {
if (COLLEGE) {
const got = await collegeIds();
ids = got.week;
ahead = got.ahead;
} else {
await addIds(ids, LIST_PATH);
try {
const more = [];
await addIds(more, LIST_PATH + aheadDates());
ahead = more.filter((id) => ids.indexOf(id) === -1);
} catch (err) {
report("ahead", err);                    // the week alone
}
}
} catch (err) {                                // no list: the one kept from last time, if it is under a week old
const kept = await call("GET", "storage/read?path=/ext/data/week.json");
let old = null;
try {
old = JSON.parse(kept.text);
} catch (e) {
}
if (gameIds.length) throw err;
if (kept.ok && old && old.ids && old.ids.length && Date.now() - old.at < 7 * 86400000) {
gameIds = old.ids;
weekN = old.wk || old.ids.length;
lastKnown = old.st || lastKnown;
} else {                                     // nothing kept either: at least the followed team's next game
const team = await getJsonAny(GAME_HOSTS, "/apis/site/v2/sports/football/" + LEAGUE + "/teams/" + teamKey(TEAMS[0]));
const next = (team.team && team.team.nextEvent) || [];
gameIds = next.map((e) => String(e.id)).filter((id) => /^\d+$/.test(id));
weekN = gameIds.length;
}
if (gameIds.length && !roundUntil) roundUntil = Date.now() + 45000;
throw err;                                   // still a failure (it is tried again), but the games can be asked for
}
if (D.when) ids = ahead = [];                   // test builds (build.py --when): a date after the season, no games
gameIds = ids.concat(ahead);
weekN = ids.length;
listLoaded = true;
if (!roundUntil) roundUntil = Date.now() + 45000;
keepWeek();
for (const id of games.keys()) {
if (gameIds.indexOf(id) === -1) {
games.delete(id);
fetched.delete(id);
}
}
}
function utc(s) {                                // "2026-11-26T01:00Z"
const m = /(\d+)-(\d+)-(\d+)T(\d+):(\d+)/.exec(s || "");
return m ? Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4]), Number(m[5])) : 0;
}
function rankOf(c) {
const r = Number(((c || {}).curatedRank || {}).current) || 0;
return r >= 1 && r <= 25 ? r : 0;
}
function record(c) {
const r = c.records && c.records[0];
return (r && r.summary) || "";
}
const hits = { on: true,            // setting "Big play effects"
wait: null,                       // { kind, team, who, rank, id, at }: a sign that waits for the page loop
brk: null };                      // a break's sign (END OF Q1 / Q3, HALFTIME): after the one in `wait`
const RANK = { kick: 0, punt: 0, twomin: 1, big: 1, sack: 1, downs: 2, nogood: 2, block: 2, fumble: 2, int: 2, two: 3,
safety: 3, fg: 3, td: 4, q1: 5, q3: 5, half: 5, ot: 5, final: 6 };
const NOBODY = { kick: 1, punt: 1, twomin: 1, q1: 1, q3: 1, half: 1, ot: 1, final: 1 };   // whole pictures: no team
const BREAKS = { q1: 1, q3: 1, half: 1 };
const NO_WHO = { downs: 1, nogood: 1, block: 1 };   // a team's sign without a player to look up
const SIGN_GAP = D.signGap || 20000;             // ms between two signs that are not points (test builds: shorter)
function wantSign(g, kind, team, who) {
if (!hits.on || g.id !== mainId || (!team && !NOBODY[kind])) return false;
const s = { kind: kind, team: team, who: who, rank: RANK[kind], id: g.id, at: Date.now(), asked: true };
if (BREAKS[kind]) {
hits.brk = s;
return true;
}
if (hits.wait && RANK[kind] < hits.wait.rank) return false;
hits.wait = s;
if (team && !NOBODY[kind] && !NO_WHO[kind] && !(who && who.num) && !g.fakeWho) {      // who it was: from the play-by-play
s.asked = false;
lookWho(s);
}
return true;
}
function breakOf(g) {
if (!g || g.state !== "in") return null;
const d = String(g.detail || ""), last = String(g.last || "");
if (/^end of (the )?1st/i.test(d) || (/^end period/i.test(last) && g.period === 1)) return "q1";
if (/^end of (the )?3rd/i.test(d) || (/^end period/i.test(last) && g.period === 3)) return "q3";
if (/half/i.test(d) || /^end of (the )?2nd/i.test(d) || /^end of half/i.test(last)) return "half";
return null;
}
function kickPath(by, los, yards, spot) {
if ((by !== "away" && by !== "home") || typeof los !== "number" || !(yards >= 0) || typeof spot !== "number") return null;
const dir = by === "away" ? 1 : -1, cut = (v) => Math.max(-4, Math.min(104, v));
return { from: cut(los), land: cut(los + dir * yards), spot: spot };
}
async function lookWho(s) {
try {
const base = "/v2/sports/football/leagues/" + LEAGUE + "/events/" + s.id + "/competitions/" + s.id + "/plays?limit=";
const n = Number((await getJsonAny(LIST_HOSTS, base + "1")).count) || 0;
if (!n) return;
const per = 6, page = Math.ceil(n / per);
let items = (await getJsonAny(LIST_HOSTS, base + per + "&page=" + page)).items || [];
if (items.length < 4 && page > 1) {
items = ((await getJsonAny(LIST_HOSTS, base + per + "&page=" + (page - 1))).items || []).concat(items);
}
const want = { big: /reception|rush/i, td: /touchdown/i, fg: /field goal/i, safety: /safety/i, two: /two.point|2.point|touchdown/i, int: /intercept/i,
fumble: /fumble/i, sack: /sack/i }[s.kind];
let play = null;
for (let i = items.length - 1; i >= 0 && !play; i--) {
const type = String((items[i].type && items[i].type.text) || "");
if (want.test(type) && !(s.kind === "fg" && /missed|blocked/i.test(type)) &&
!(s.kind === "big" && Number(items[i].statYardage) !== s.yards)) play = items[i];
}
if (!play) return;
const order = { big: ["receiver", "rusher"], td: ["scorer", "rusher", "receiver"], fg: ["scorer", "kicker"], two: ["patScorer", "scorer"] }[s.kind] || [];
const parts = play.participants || [];
let ref = "";
for (let k = 0; k < order.length && !ref; k++) {
for (let i = 0; i < parts.length && !ref; i++) {
if (parts[i].type === order[k] && parts[i].athlete) ref = String(parts[i].athlete.$ref || "");
}
}
let who = null;
if (ref) {
const a = await getJson(ref.replace(/^http:/, "https:").split("?")[0]);
const name = String(a.lastName || a.displayName || "").toUpperCase().replace(/[^A-Z0-9 -]/g, "");
if (name) who = { num: String(a.jersey || ""), name: name, first: String(a.firstName || "").charAt(0).toUpperCase() };
}
if (!who) who = whoOf(s.kind === "big" ? "td" : s.kind, { text: play.text });   // a turnover, a sack: the name in the play's own words
if (!who) return;
if (s.who && s.who.what && !who.what) who.what = s.who.what;     // (a big play's "34 YD RUN" is already known)
const m = /(\d+)\s*Yd\.?\s*([A-Za-z]+)/.exec(String(play.shortText || ""));
if (m && (s.kind === "td" || s.kind === "fg")) {
const w = m[2].toLowerCase();
who.what = m[1] + " YD " + (w === "field" ? "FG" : w === "pass" ? "PASS" : w === "rush" || w === "run" ? "RUSH" : "RETURN");
}
s.who = who;
} catch (err) {
} finally {
s.asked = true;
}
}
function whoOf(kind, lp) {
try {
const list = (lp && lp.athletesInvolved) || [];
const text = String((lp && lp.text) || "");
const last = (m) => (m ? m[m.length - 1] : null);
let name = null;
if (kind === "int") name = last(/INTERCEPTED by\s*([A-Z]+-)?[A-Z][a-z]?[a-z]?\.\s?([A-Z][A-Za-z-]+)/.exec(text));
else if (kind === "fumble") name = last(/RECOVERED by\s*([A-Z]+-)?[A-Z][a-z]?[a-z]?\.\s?([A-Z][A-Za-z-]+)/i.exec(text));
else if (kind === "sack") name = last(/sacked[^()]*\(\s*(sack split by\s*)?[A-Z][a-z]?[a-z]?\.\s?([A-Z][A-Za-z-]+)/.exec(text));
else if (kind === "fg") name = last(/[A-Z][a-z]?[a-z]?\.\s?([A-Z][A-Za-z-]+)\s+\d+ yard field goal/.exec(text));
else {                                       // points: the receiver of a pass, else whoever carried the ball
const seg = text.split("TOUCHDOWN")[0].split("PENALTY on")[0];
name = last(/INTERCEPTED by\s*([A-Z]+-)?[A-Z][a-z]?[a-z]?\.\s?([A-Z][A-Za-z-]+)/.exec(seg)) ||
last(/RECOVERED by\s*([A-Z]+-)?[A-Z][a-z]?[a-z]?\.\s?([A-Z][A-Za-z-]+)/.exec(seg)) ||
last(/pass[^.]*? to [A-Z][a-z]?[a-z]?\.\s?([A-Z][A-Za-z-]+)/.exec(seg)) ||
last(/[A-Z][a-z]?[a-z]?\.\s?([A-Z][A-Za-z-]+)/.exec(seg));
}
const plain = (str) => String(str || "").toLowerCase().replace(/[^a-z]/g, "");
const family = (full) => {                   // "Patrick Mahomes II" -> "Mahomes"
const parts = String(full || "").split(" ").filter((w) => w && ["Jr.", "Jr", "Sr.", "Sr", "II", "III", "IV", "V"].indexOf(w) === -1);
return parts.length > 1 ? parts.slice(1).join(" ") : parts.join(" ");
};
let pick = null;
for (let i = 0; i < list.length && !pick; i++) {
const fam = plain(family(list[i].displayName || list[i].fullName || list[i].shortName));
if (name ? fam && fam === plain(name) : i === 0 && RANK[kind] >= RANK.two) pick = list[i];
}
if (!pick && !name) return null;
const shown = pick ? family(pick.displayName || pick.fullName || pick.shortName) || name : name;
let first = pick ? String(pick.displayName || pick.fullName || pick.shortName || "").charAt(0) : "";
if (!first && name) {
const at = text.indexOf("." + name) !== -1 ? text.indexOf("." + name) : text.indexOf(". " + name);
const head = at > 0 ? /([A-Z])[a-z]?[a-z]?$/.exec(text.slice(0, at)) : null;
if (head) first = head[1];
}
return { num: pick ? String(pick.jersey || "") : "", name: String(shown || "").toUpperCase().replace(/[^A-Z0-9 -]/g, ""),
first: /[A-Za-z]/.test(first) ? first.toUpperCase() : "" };
} catch (err) {
return null;                                 // a name is a bonus: never in the way of the scores
}
}
const BIG_YARDS = 20;                // a gain this long by pass or run gets the player's card
function playYards(lp) {
const n = Number(lp && lp.statYardage);
if (lp && lp.statYardage !== undefined && lp.statYardage !== null && !isNaN(n)) return n;
const text = String((lp && lp.text) || "");
if (/for no gain/i.test(text)) return 0;
const m = /for (-?\d+) yards?/i.exec(text);
return m ? Number(m[1]) : null;
}
const WORD_MS = 3000;
function playWord(g, before, lp) {
const type = String(g.last || "").toLowerCase(), text = String((lp && lp.text) || "");
if (!type || /touchdown|field goal good|safety|interception|opponent|kickoff|timeout|end |end of|two-minute|extra point|two-point|coin toss/.test(type)) return null;
const off = before.poss || g.poss, def = off === "away" ? "home" : off === "home" ? "away" : null;
const y = playYards(lp);
const ys = (n) => (n > 0 ? "+" + n : String(n));
const first = (n) => n !== null && before.distance > 0 && n >= before.distance && /^1st/.test(g.down_text) && g.poss === off;
if (/penalty/.test(type)) {
const m = /PENALTY on ([A-Z]{2,3})-[^,]*, [^,]*, (\d+) yards?/.exec(text);
const by = m ? sideOf(m[1], g) || off : off;
return by ? { a: "Flag", b: m ? "-" + m[2] : "", by: by } : null;
}
if (/sack/.test(type)) return def ? { a: "Sack", b: y !== null ? ys(y) : "", by: def } : null;
if (!off) return null;
if (/incompletion/.test(type)) return { a: "Pass", b: "Inc", by: off };
if (/pass reception|^pass$/.test(type)) return { a: "Pass", b: y !== null ? ys(y) : "", by: off, first: first(y) };
if (/rush/.test(type)) {
if (/ kneels/i.test(text)) return { a: "Kneel", b: "", by: off };
return { a: "Run", b: y !== null ? ys(y) : "", by: off, first: first(y) };
}
if (/punt/.test(type)) {
if (/blocked/i.test(type + text)) return { a: "Punt", b: "Block", by: off };
const m = /punts? (\d+) yards?/.exec(text);
return { a: "Punt", b: m ? m[1] : "", by: off };
}
if (/field goal missed|missed field goal/.test(type)) return { a: "FG", b: "Miss", by: off };
if (/blocked field goal/.test(type)) return { a: "FG", b: "Block", by: off };
if (/fumble/.test(type)) return { a: "Fumb", b: y !== null ? ys(y) : "", by: off };
if (/spike/i.test(type + text)) return { a: "Spike", b: "", by: off };
return null;
}
function spot(before, g, lp) {
if (!before || before.state !== "in") return;
if (g.state === "post" && !off(g)) return wantSign(g, "final", null, null);        // the final whistle
if (g.state !== "in") return;
const brk = breakOf(g);
if (brk && brk !== breakOf(before)) wantSign(g, brk, null, null);                // END OF Q1 / Q3, HALFTIME
if (before.period === 4 && g.period > 4) return wantSign(g, "ot", null, null);      // into overtime
const play = (g.last + " " + String((lp && lp.text) || "")).toLowerCase();
const sides = [["away", "as"], ["home", "hs"]];
for (let i = 0; i < 2; i++) {
const gain = g[sides[i][1]] - before[sides[i][1]], team = g[sides[i][0]];
const kind = gain >= 6 ? "td" : gain === 3 ? "fg" : gain === 2 ? (/safety/.test(play) ? "safety" : "two") : null;
if (kind) return wantSign(g, kind, team, g.fakeWho || whoOf(kind, lp));
}
if (!g.play || g.play === before.play) return;
if (/kickoff/.test(g.last.toLowerCase())) {    // a kick-off: the film, the ball's way over the field, and after it
const has = g.poss ? g[g.poss] : null;       // who has the ball and where
const who = has && g.ball ? { name: has + " BALL", what: "AT " + g.ball, team: has } : null;
const kt = String(g.fakeKick || (lp && lp.text) || "");
const m = /kicks (\d+) yards from ([A-Z]+) (\d+)/.exec(kt);
if (who && m && typeof g.spot === "number") {
const right = sideOf(m[2], g) !== "home";  // kicked by the away side: towards the right
const from = right ? Number(m[3]) : 100 - Number(m[3]);
who.kick = { from: from, land: Math.max(-4, Math.min(104, from + (right ? 1 : -1) * Number(m[1]))), spot: g.spot };
} else if (who) {
const c = /kick(?:s|off|ed)?\s+(\d+)\s+yards?/i.exec(kt), by = g.poss === "away" ? "home" : g.poss === "home" ? "away" : null;
if (c && by) who.kick = kickPath(by, by === "away" ? 35 : 65, Number(c[1]), g.spot);
}
return wantSign(g, "kick", null, who);
}
const lpText = String((lp && lp.text) || ""), kindNow = String(g.last || "").toLowerCase();
const sideAcross = (side) => (side === "away" ? "home" : side === "home" ? "away" : null);
if (/two.?minute/.test(kindNow)) return wantSign(g, "twomin", null, null);        // the two-minute warning
const puntText = /\bpunts?\s+\d+\s+yards?/i.test(lpText) && !/touchdown/i.test(lpText);
const unexplained = before.poss && g.poss && before.poss !== g.poss && before.period === g.period &&
/^4th/i.test(String(before.down_text || "")) && !/punt|kick|intercept|fumble|field goal|touchdown|safety|downs|rush|sack|pass/.test(play);
if ((/punt/.test(kindNow) && !/touchdown/.test(kindNow)) || puntText || unexplained) {
if (/block/.test(kindNow + " " + lpText.toLowerCase())) {
const by = sideAcross(before.poss);
if (by && wantSign(g, "block", g[by], null)) g.word = null;
return;
}
const has = g.poss ? g[g.poss] : null;
const who = has && g.ball ? { name: has + " BALL", what: "AT " + g.ball, team: has } : null;
const y = /punts?\s+(\d+)\s+yards?/i.exec(lpText);
if (who && y) who.kick = kickPath(before.poss, before.spot, Number(y[1]), g.spot);
else if (who && /punts?\s+\d*\s*yards?\s+to\s+(the\s+)?end zone|touchback/i.test(lpText)) {
const by = before.poss;                    // into the end zone: from the line of scrimmage to the goal line
if (typeof before.spot === "number" && by) who.kick = kickPath(by, before.spot, Math.abs((by === "away" ? 100 : 0) - before.spot), g.spot);
}
if (wantSign(g, "punt", null, who)) g.word = null;
return;
}
if (/field goal/.test(kindNow) && /block/.test(kindNow + " " + lpText.toLowerCase())) {
const by = sideAcross(before.poss);
if (by && wantSign(g, "block", g[by], null)) g.word = null;
return;
}
if (/field goal missed|missed field goal/.test(kindNow)) {
const by = g.poss && g.poss !== before.poss ? g.poss : sideAcross(before.poss);      // the side that gets the ball
if (by && wantSign(g, "nogood", g[by], null)) g.word = null;
return;
}
if (/^4th/i.test(String(before.down_text || "")) && before.poss && g.poss && g.poss !== before.poss &&
(/^(rush|sack|pass|pass reception|pass incompletion|turnover on downs)$/.test(kindNow) || /downs/.test(kindNow)) &&
!/intercept|fumble|punt|field goal|kick|touchdown/.test(play)) {
return wantSign(g, "downs", g[g.poss], null);  // a stop on fourth down: the ball goes over
}
const has = g.poss ? g[g.poss] : null, other = g.poss === "away" ? g.home : g.poss === "home" ? g.away : null;
const yards = playYards(lp), kindOf = String(g.last || "").toLowerCase();
if ((/pass reception/.test(kindOf) || kindOf === "rush") && yards >= BIG_YARDS && !/penalty|fumble|intercept/.test(play)) {
const by = before.poss ? before[before.poss] : has;           // (who had the ball when the play began)
const who = g.fakeWho || whoOf("td", lp);
if (by && who) {
who.what = yards + " YD " + (kindOf === "rush" ? "RUSH" : "PASS");
wantSign(g, "big", by, who);
if (hits.wait && hits.wait.kind === "big") hits.wait.yards = yards;
}
return;
}
if (/intercept/.test(play)) wantSign(g, "int", has, g.fakeWho || whoOf("int", lp));
else if (/fumble/.test(play) && g.poss !== before.poss) wantSign(g, "fumble", has, g.fakeWho || whoOf("fumble", lp));
else if (/sack/.test(play)) wantSign(g, "sack", other, g.fakeWho || whoOf("sack", lp));
}
function abbrOf(c) {
const team = (c && c.team) || {};
const a = String(team.abbreviation || "");
if (D.team[a]) return a;
const names = [a, team.shortDisplayName, team.location, team.displayName];
for (let i = 0; i < names.length; i++) {
const m = /^\s*([AN]FC)(?![A-Za-z])/i.exec(String(names[i] || ""));
if (m && D.team[m[1].toUpperCase()]) return m[1].toUpperCase();
}
return a;
}
function spotOf(str, g) {
const where = str.split(/\s+/).filter((part) => part);
if (where.length === 2 && /^\d+$/.test(where[1])) {
if (sideOf(where[0], g) === "away") return Number(where[1]);
if (sideOf(where[0], g) === "home") return 100 - Number(where[1]);
} else if (where.length === 1 && /^\d+$/.test(where[0])) {
return Number(where[0]);
}
return null;
}
async function loadGame(id) {
const e = await getJsonAny(GAME_HOSTS, GAME_PATH + id);
const comp = e.competitions[0];
const t = {};
for (let i = 0; i < comp.competitors.length; i++) {
t[comp.competitors[i].homeAway] = comp.competitors[i];
}
if (!t.away) t.away = {};                      // (a game whose sides the feed does not name yet)
if (!t.home) t.home = {};
const st = e.status || comp.status;
const sit = comp.situation || {};
const g = {
id: id, away: abbrOf(t.away), home: abbrOf(t.home),
as: parseInt(t.away.score, 10) || 0, hs: parseInt(t.home.score, 10) || 0,
state: st.type.state, period: st.period || 0, clock: st.displayClock || "", detail: st.type.shortDetail || "",
start: utc(e.date), rec_a: record(t.away), rec_h: record(t.home), rank_a: rankOf(t.away), rank_h: rankOf(t.home),
down_text: sit.shortDownDistanceText || "", distance: sit.distance, redzone: !!sit.isRedZone,
poss: null, spot: null,
status: st.type.name || "", last: (sit.lastPlay && sit.lastPlay.type && sit.lastPlay.type.text) || "",
to_a: sit.awayTimeouts, to_h: sit.homeTimeouts,          // timeouts each side has left (3 at the start of a half)
ball: String(sit.possessionText || ""),                  // where the ball is, as the feed writes it: "DET 25"
play: String((sit.lastPlay && sit.lastPlay.id) || ""), timeout_by: null, timeout_since: 0, at: Date.now(),
};
if (/timeout/i.test(g.last)) g.timeout_by = timeoutBy((sit.lastPlay && sit.lastPlay.text) || "", g.last, t);
const has = String(sit.possession || "");     // who has the ball, and where it is (scores.situation)
if (has && has === String(t.away.id || (t.away.team || {}).id)) g.poss = "away";
if (has && has === String(t.home.id || (t.home.team || {}).id)) g.poss = "home";
const where = (sit.possessionText || "").split(/\s+/).filter((part) => part);   // "DET 35": 35 yards from DET's goal line
if (where.length === 2 && /^\d+$/.test(where[1])) {
if (sideOf(where[0], g) === "away") g.spot = Number(where[1]);
else if (sideOf(where[0], g) === "home") g.spot = 100 - Number(where[1]);
} else if (where.length === 1 && /^\d+$/.test(where[0])) {                    // midfield is written as just "50"
g.spot = Number(where[0]);
}
if (typeof fakeGame === "function") fakeGame(g, gameIds.indexOf(id));        // test builds only (test/fake.js)
const before = games.get(id);
const drive = ((sit.lastPlay || {}).drive || {}).start || {};
const from = spotOf(String(drive.text || ""), g);
if (g.fakeDriveFrom !== undefined) g.driveFrom = g.fakeDriveFrom;
else if (from !== null && g.poss) g.driveFrom = from;
else if (before && g.poss && before.poss === g.poss && before.period === g.period) g.driveFrom = before.driveFrom;
else if (before && g.poss && before.state === "in" && before.poss !== g.poss && typeof g.spot === "number") g.driveFrom = g.spot;
else g.driveFrom = null;
if (g.timeout_by && g.state === "in") {
g.timeout_since = before && before.play === g.play && before.timeout_since ? before.timeout_since : Date.now();
}
if (inBreak(g)) g.breakSince = (before && before.breakSince) || Date.now();
setTick(g, before);                            // from where the shown clock counts down to this look's value
const lp = g.fakeLp || sit.lastPlay || {};
if (before && before.state === "in" && g.state === "in" && g.play && g.play !== before.play) {
let w = null;
try {
w = playWord(g, before, lp);
} catch (err) {
w = null;                                  // a word is a bonus: never in the way of the scores
}
if (w) { g.word = w; g.wordAt = g.at; }
} else if (before && before.play === g.play) {
g.word = before.word; g.wordAt = before.wordAt;
}
if (isHalf(g)) g.half_since = g.half_since || (before && before.half_since) || Date.now();
if (!before && followed(g)) gameIndex = 0;     // the followed team's game has just arrived: it is next
if (!lastKnown[id] || lastKnown[id][0] !== g.state) {       // (kept for the next start, when it changes)
lastKnown[id] = [g.state, g.start, keptOf(g)];
lastDirty = true;
}
try {
spot(before, g, lp);
} catch (err) {
report("sign", err);                         // a sign is a bonus: never in the way of the scores
}
games.set(id, g);
}
function otName(period) {
return period > 5 ? (period - 4) + "OT" : "OT";
}
function isHalf(g) {
return g.state === "in" && /half/i.test(g.detail);
}
function off(g) {
return /POSTPON|CANCEL|FORFEIT/.test(g.status);
}
function soon(g) {
return g.state === "pre" && !off(g) && g.start - Date.now() <= SOON_MS;
}
function isOn(g) {
return g.state === "in" || soon(g);
}
function playing(g) {
return g.state === "in" && !inBreak(g);
}
function inBreak(g) {
if (g.state === "post" || g.state === "pre") return /DELAY|SUSPEND/.test(g.status) && g.state !== "post";
return g.status !== "STATUS_IN_PROGRESS" || /^end /i.test(g.last) || /half/i.test(g.detail);
}
function followed(g) {
return TEAMS.indexOf(g.away) !== -1 || TEAMS.indexOf(g.home) !== -1;
}
function goodFor(g) {
if (g.state === "in") {
if (!scoresUp) return 30000;
if (g.id === mainId || g.id === onScreen) return 2000;       // the game on show: every two seconds
const main = games.get(mainId);
return main && main.state === "in" ? 60000 : 8000;
}
if (g.state === "pre" && scoresUp && !off(g) && g.start - Date.now() < 120000 && Date.now() - g.start < 1800000) return 10000;
if (g.state !== "post" && Math.abs(g.start - Date.now()) < 4 * 3600000) return 60000;
return g.state === "post" ? 1800000 : 600000;
}
function staleGame(now) {
let pick = null, worst = -1, first = null;
const round = allSeen();
for (let i = 0; i < gameIds.length; i++) {
const id = gameIds[i];
const f = fetched.get(id);
if (f && now < f.hold) continue;
const g = games.get(id);
let late;
if (!g && i >= weekN) late = 0;              // the next seven days, never seen: when nothing else needs a look
else if (!g) {                               // never seen: before the games that are only due again, the ones
if (!first) first = firstLooks(now);       // most likely being played first (firstLooks)
late = 1e12 + first[i];
} else {
late = now - f.at - goodFor(g);
if (late < 0) continue;
if (followed(g)) late += 1e9;
if ((id === mainId || id === onScreen) && round) late += 3e12;
}
if (late > worst) {
worst = late;
pick = id;
}
}
return pick;
}
feeds.push(async (now) => {
if (!scoresWanted || now < netPause) return false;
if (!lastRead) {                               // what the last run knew of the week's games (the bar's own storage: quick)
lastRead = true;
const kept = await call("GET", "storage/read?path=/ext/data/week.json");
try {
const old = JSON.parse(kept.text);
if (kept.ok && old && old.st && Date.now() - old.at < 7 * 86400000) lastKnown = old.st;
if (COLLEGE && kept.ok && old && old.ids && old.list && old.team === TEAMS[0] && Date.now() - old.list < 6 * 3600000) {
gameIds = old.ids;                       // (college: the thirty requests of the list are not made again)
weekN = old.wk || old.ids.length;
listAt = old.list;
listLoaded = true;
listDue = old.list + 6 * 3600000;
if (!roundUntil) roundUntil = Date.now() + 45000;
}
} catch (e) {
}
try {
if (listLoaded && !keptUsed) useKept();
} catch (e) {
}
}
if (lastDirty && now >= keepDue && allSeen()) {
keepDue = now + 60000;
keepWeek();
}
if (now >= listDue) {
listDue = now + (gameIds.length ? 600000 : 0);                  // if it fails: again after the pause
await loadList();
if (listLoaded && !keptUsed) useKept();
listDue = Date.now() + 6 * 3600000;
return true;
}
if (listLoaded && gameIds.length && teamKey(TEAMS[0]) && mineFor !== TEAMS[0] + gameIds[0]) {       // which of the week's games is the followed team's (not asked for a team the league does not know)
mineFor = TEAMS[0] + gameIds[0];
mineIds = null;
let ids = [];
try {
const got = await getJsonAny(LIST_HOSTS, "/v2/sports/football/leagues/" + LEAGUE + "/teams/" + teamKey(TEAMS[0]) + "/events?limit=" + (COLLEGE ? 25 : 5));
const items = got.items || [];
for (let i = 0; i < items.length; i++) {
const m = /\/events\/(\d+)/.exec(items[i].$ref || "");
if (m && gameIds.indexOf(m[1]) !== -1) ids.push(m[1]);
}
} catch (err) {
ids = [];                                  // not to be had: the first game that is on, as it comes
}
mineIds = ids;
return true;
}
const id = staleGame(now);
if (!id) return seasonFeed(now);               // no game needs a look: is the season over?
fetched.set(id, { at: (fetched.get(id) || { at: 0 }).at, hold: 0 });
await loadGame(id);
fetched.set(id, { at: id === mainId || id === onScreen ? Math.max(now, Date.now() - 1000) : Date.now(), hold: 0 });
return true;
});
const CHAMP_MS = 30 * 86400000;
let season = null;                  // { win, names, year, game: { away, home, as, hs }, at: when the title game was played, kick: next season's start or 0 }
let seasonDue = 0, seasonAsked = false;
function seasonNow() {
return D.when || Date.now();                   // test builds can pretend a date
}
function quiet() {
if (!listLoaded) return false;
const all = allGames();
if (all.length < gameIds.length) return false; // not every game of the list has been read yet
for (let i = 0; i < all.length; i++) {
if (all[i].state !== "post" || Date.now() - all[i].start < 2 * 86400000) return false;
}
return true;
}
async function loadSeason() {
const now = new Date(seasonNow());
const year = now.getUTCFullYear() - (now.getUTCMonth() < 8 ? 1 : 0);          // the season whose title game is in February
const base = "/v2/sports/football/leagues/nfl/seasons/";
const list = await getJsonAny(LIST_HOSTS, base + year + "/types/3/weeks/5/events");
const m = /\/events\/(\d+)/.exec((((list.items || [])[0]) || {}).$ref || "");
if (!m) return null;
const e = await getJsonAny(GAME_HOSTS, GAME_PATH + m[1]);
const comp = e.competitions[0], st = e.status || comp.status, c = comp.competitors;
if (st.type.state !== "post" || c.length !== 2) return null;
const s0 = parseInt(c[0].score, 10) || 0, s1 = parseInt(c[1].score, 10) || 0, w = s0 >= s1 ? 0 : 1;
const side = (which) => c[c[0].homeAway === which ? 0 : 1];
const clean = (name) => String(name || "").toUpperCase().replace(/[^A-Z0-9 ]/g, "");
const got = { win: c[w].team.abbreviation, year: year, at: utc(e.date), kick: 0,
names: [clean(c[w].team.name), clean(c[w].team.location), c[w].team.abbreviation],     // as the feed writes them
game: { away: side("away").team.abbreviation, home: side("home").team.abbreviation,
as: parseInt(side("away").score, 10) || 0, hs: parseInt(side("home").score, 10) || 0 } };
try {
got.kick = utc((await getJsonAny(LIST_HOSTS, base + (year + 1) + "/types/2")).startDate);
} catch (err) {
}
return got;
}
async function loadCollegeSeason() {
const now = seasonNow(), y = new Date(now).getUTCFullYear();
const base = "/v2/sports/football/leagues/college-football/seasons/";
const at = async (year, type, key) => {
try {
return utc((await getJsonAny(LIST_HOSTS, base + year + "/types/" + type))[key]) || 0;
} catch (err) {
if (/404/.test(String(err))) return 0;     // not in the feed (yet)
throw err;                                 // no answer: asked again later, nothing decided on a guess
}
};
let kick = await at(y, 2, "startDate");
if (kick && now >= kick) return null;          // this year's season has started: on, or its bowls
const over = await at(y - 1, 3, "endDate");
if (!over || now < over) return null;
if (!kick) {
let d = 1;
while (new Date(Date.UTC(y, 7, d)).getUTCDay() !== 6) d++;
kick = Date.UTC(y, 7, d + 21 - (y >= 2027 ? 2 : 0), 7);
}
return { win: "", names: ["", "", ""], year: y - 1, at: 0, kick: kick, game: null };
}
async function seasonFeed(now) {
if (now < seasonDue || !quiet()) return false;
seasonDue = now + 600000;                      // if it fails: again in ten minutes, without the whole app backing off
try {
season = COLLEGE ? await loadCollegeSeason() : await loadSeason();
seasonDue = Date.now() + 6 * 3600000;
} catch (err) {
report("season", err);
}
seasonAsked = true;
return true;
}
function seasonItems() {
if (!season || !quiet()) return null;
const now = seasonNow(), page = (kind) => ({ id: kind, kind: kind, state: "post", away: "", home: "", start: 0 });
if (now - season.at < CHAMP_MS) return [page("champ"), page("title")];
return season.kick > now ? [page("off"), page("kick")] : [page("off")];
}
let champFirst = 0;                 // when the champions' banner was first shown
function daysTo(at) {
return Math.floor(at / 86400000) - Math.floor((seasonNow() + zoneMs) / 86400000);
}
function seasonEls(g, p) {
if (g.kind === "champ") {
const els = [], now = Date.now();
if (!champFirst) champFirst = now;
const first = now - champFirst < 7000;
cap(els, p + "ta", season.win, "a", false, true);
els.push({ id: p + "ch", type: "animation", path: "animations/champ.anim", x: 0, y: 0, align: "top_left", loop: !first,
section: first ? "first" : "again", timeout: STILL, z_index: 6, _w: 72 });
let name = season.names[2];
for (let i = 1; i >= 0; i--) if (season.names[i] && smallWidth(season.names[i]) <= 42) name = season.names[i];
els.push(text(p + "m1", name, "small", 36, 7, "#FFE9A8FF", "top_mid", 5));         // (under the plate)
return els;
}
if (g.kind === "title") {
const t = season.game, awayWon = t.as >= t.hs, els = [];
cap(els, p + "ta", t.away, "a", awayWon, true);
cap(els, p + "th", t.home, "h", !awayWon, true);
els.push({ id: p + "ch", type: "animation", path: "animations/champ2.anim", x: 0, y: 0, align: "top_left", loop: true,
section: awayWon ? "away" : "home", timeout: STILL, z_index: 6, _w: 72 });
const room = rooms(t);
els.push(scoreEl(p + "sa", String(t.as), centred(digitsWidth(String(t.as)), room[0], true), 7, awayWon ? "g" : "l", 5),
scoreEl(p + "sh", String(t.hs), centred(digitsWidth(String(t.hs)), room[1], false), 7, awayWon ? "l" : "g", 5));
return els;
}
if (g.kind === "kick") return countdownEls(p, daysTo(season.kick), "KICKOFF");
return [image(p + "cd", "images/card_off.png", 0, 0, 0, 72)];
}
function countdownEls(p, days, what) {
days = Math.max(1, days);
const num = String(days), one = days === 1 ? "DAY TO" : "DAYS TO", keys = "abcdefghijk";
const lines = ["", "", "", "", "", "", "", "", "", "", ""];
for (let i = 0; i < num.length; i++) {
const d = num.charCodeAt(i) - 48, w = D.cd.w[d], glyph = D.cd.r[d];
for (let y = 0; y < 11; y++) {
for (let x = w - 1; x >= 0; x--) lines[y] += glyph[y] >> x & 1 ? keys[y] : ".";
if (i < num.length - 1) lines[y] += ".";
}
}
const nw = lines[0].length, tw = Math.max(smallWidth(one), smallWidth(what));
const x0 = 36 - ((nw + 4 + tw) >> 1), x1 = x0 + nw + 4;
let data = "! XPM2\n" + nw + " 11 12 1\n. c none\n";
for (let y = 0; y < 11; y++) data += keys[y] + " c " + D.cd.t[y] + "\n";
return [{ id: p + "bg", type: "animation", path: "animations/season.anim", x: 0, y: 0, align: "top_left", loop: true,
section: "default", timeout: STILL, z_index: 0, _w: 72, _solid: true },
{ id: p + "m1", type: "xpmbitmap", x: x0, y: 2, align: "top_left", timeout: STILL, z_index: 3, data: data + lines.join("\n") },
text(p + "m2", one, "small", x1, 0, "#C9D4E4FF", "top_left", 3),
text(p + "m3", what, "small", x1, 6, WHITE, "top_left", 3)];
}
function allGames() {
const all = [];
for (let i = 0; i < gameIds.length; i++) {
const g = games.get(gameIds[i]);
if (g) all.push(g);
}
return all;
}
const byStart = (a, b) => a.start - b.start || (a.id < b.id ? -1 : 1);
function playlist() {
const out = seasonItems();                     // the season is out: the banner / the offseason card, not last games
if (out) return out;
let all = allGames();
const rank = (g) => TEAMS.findIndex((t) => t === g.away || t === g.home);
const mine = all.filter(followed).sort((a, b) => rank(a) - rank(b) || byStart(a, b));
const mineOn = mine.filter(isOn).sort((a, b) => (b.state === "in") - (a.state === "in"));
if (mineOn.length) return [mineOn[0]];
if (onlyMine && mine.length) all = mine;
const on = all.filter(isOn).sort(byStart);
if (on.length) return on;
return mine.concat(carousel(null).filter((g) => mine.indexOf(g) === -1));
}
function carousel(home) {
const out = seasonItems();
if (out) return out;
const all = allGames().filter((g) => !home || g.id !== home.id);
return all.filter(isOn).sort(byStart)
.concat(all.filter((g) => g.state === "post").sort(byStart))
.concat(all.filter((g) => g.state === "pre" && !soon(g)).sort(byStart));
}
const NAME_MS = 1000;               // how long the name stands before LOADING takes its place
const LOADPAGE = { id: "load", kind: "load", state: "pre", away: "", home: "", start: 0 };
let nameSince = 0, startDone = false;
function bandOpen() {
const n = weekN, now = Date.now();
let lo = -1, hi = n;
for (let i = 0; i < n; i++) {
const g = games.get(gameIds[i]), k = lastKnown[gameIds[i]];
const st = g ? (g.state === "post" ? "post" : g.state === "pre" && !isOn(g) ? "pre" : "")
: k ? (k[0] === "post" ? "post" : k[0] === "pre" && k[1] - now > SOON_MS ? "pre" : "") : "";
if (st === "post") lo = i;
else if (st === "pre" && hi === n) hi = i;
}
for (let i = lo + 1; i < hi; i++) if (!games.get(gameIds[i])) return true;
return false;
}
function startReady() {
if (startDone) return true;
if (!roundUntil) return false;                 // which games there are is not known yet
if (allSeen()) startDone = true;
else if (!mineToCome() && (firstOn() || !bandOpen())) startDone = true;
return startDone;
}
function loadEls(p) {
const els = [{ id: p + "e", type: "animation", path: "animations/name.anim", x: 36 - (D.nameW >> 1), y: 0, align: "top_left",
loop: true, section: "default", timeout: STILL, z_index: 3, _w: D.nameW }];
if (roundUntil && weekN) {
let n = 0;
for (let i = 0; i < weekN; i++) if (games.get(gameIds[i])) n++;
els.push(text(p + "m2", n + " OF " + weekN, "small", 36, 8, FAINT, "top_mid"));
}
els.push(bar(p + "hb0", 4, 15, 64, 1, "#FFFFFF1C", 1),
{ id: p + "hfg", type: "animation", path: "animations/flow_g.anim", x: 4, y: 15, align: "top_left", loop: true,
section: "n32", timeout: STILL, z_index: 2, _w: 64 });
return els;
}
function firstOn() {
const on = allGames().filter(isOn).sort(byStart);
const rank = (g) => TEAMS.findIndex((t) => t === g.away || t === g.home);
const mine = on.filter(followed).sort((a, b) => rank(a) - rank(b) || (b.state === "in") - (a.state === "in"));
if (mine[0]) return mine[0];
if (on.length && listLoaded && gameIds.length && mineToCome()) return null;      // not before the followed team's game has been seen
return on[0] || null;
}
const TICK_LAG = 150, TICK_LAG_LAST = 80;         // tenths of a second
function clockTenths(str) {
const parts = String(str || "").split(":");
const v = parts.length > 1 ? parseInt(parts[0], 10) * 60 + parseFloat(parts[1]) : parseFloat(parts[0]);
return v !== v ? null : Math.round(v * 10);   // (NaN: not a number)
}
function setTick(g, before) {
const f = clockTenths(g.clock), now = g.at;
g.tick = null;
if (f === null) return;
g.tick = { v: f, t0: now, feed: f };
const k = before && before.tick && before.state === "in" && before.period === g.period ? before.tick : null;
if (g.state !== "in" || inBreak(g) || timeoutLeft(g) > 0 || !k) return;
const was = clockShown(before, now);                         // what stands on screen at this moment
if (was <= f) return;                                        // there already (or time was put back): the feed's value
const lag = f < 600 ? TICK_LAG_LAST : TICK_LAG;
if (was - f >= lag + 10) g.tick.v = f + lag;                 // a second and more too far behind: from that distance, from now
else if (was > k.feed) { g.tick.v = k.v; g.tick.t0 = k.t0; } // counting: on, in step
else g.tick.v = was;                                         // it stood: from here, from now
}
function clockShown(g, at) {
const k = g.tick;
if (!k) return clockTenths(g.clock);
const t = (at === undefined ? Date.now() : at) - k.t0;
return Math.max(k.feed, k.v - 10 * Math.max(0, Math.floor(t / 1000)));
}
function clockText(g) {
const v = clockShown(g);
if (!g.tick || v === g.tick.feed) return g.clock;
const sec = Math.floor(v / 10);
return Math.floor(sec / 60) + ":" + pad2(sec % 60);
}
function mod(a, n) {
return ((a % n) + n) % n;
}
const GREY = "#C8CDD2";
const tallMade = {};
function teamColour(abbr) {
return (D.team[abbr] || GREY) + "FF";
}
function tallWord(abbr) {
const s = String(abbr || "").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 4);
if (tallMade[s]) return tallMade[s];
const made = tallMade[s] = { s: s, w: 0, data: "" };
if (!s || !D.tall) return made;
let glyphs = [], gaps = 0, w = 0;
for (let narrow = 0; narrow < 2; narrow++) {
const set = narrow ? D.tall.n : D.tall.w;
glyphs = [];
w = 0;
for (let i = 0; i < s.length; i++) {
glyphs.push(set[s.charAt(i)]);
w += glyphs[i].length;
}
gaps = s.length - 1;                         // one dark column between two letters; too wide: the last one goes
while (w + gaps > 14 && gaps > (narrow ? 0 : s.length - 2) && gaps > 0) gaps--;
if (w + gaps <= 14) break;
}
const lines = [];
for (let y = 0; y < 11; y++) {
let line = "";
for (let i = 0; i < glyphs.length; i++) {
for (let x = 0; x < glyphs[i].length; x++) line += glyphs[i][x] >> y & 1 ? "a" : ".";
if (i < gaps) line += ".";
}
lines.push(line);
}
made.w = w + gaps;
made.data = "! XPM2\n" + made.w + " 11 2 1\n. c none\na c " + GREY + "\n" + lines.join("\n");
return made;
}
function fileOf(abbr) {
return abbr.replace(/&/g, "and").replace(/-/g, "_");
}
function cap(els, id, abbr, side, strong, low) {
const known = !!D.team[abbr], word = known ? null : tallWord(abbr);
const letters = teamsAsText && (known || word.w > 0 || !!D.lettersOnly);   // (no name at all: the helmet stays)
if (COLLEGE && known) {
els.push(image(id, "images/team_" + fileOf(abbr) + "_" + side + (letters ? "t" : "") + ".png", side === "a" ? 0 : 42, 0, 0, 30),
bar(id + "d", strong ? OFF : side === "a" ? 0 : 42, 0, 30, 16, "#00000090", 0));
return;
}
const el = image(id, "images/team_" + (known ? fileOf(abbr) : "XXX") + "_" + side + (strong ? 1 : 0) + "_" +
(letters ? "t" : "") + (low ? "l" : "u") + ".png", side === "a" ? 0 : 42, 0, 0, 30);
els.push(el);
if (known || !word.w) return;
if (D.lettersOnly) {                           // (the build without pictures: under its helmet, in the small letters)
els.push(text(id + "n", word.s.slice(0, 3), "small", side === "a" ? 7 : 65, 10, GREY + "FF", "top_mid", 1));
return;
}
els.push({ id: id + "n", type: "xpmbitmap", x: letters ? (side === "a" ? 0 : 58) + ((14 - word.w) >> 1) : OFF, y: 2,
align: "top_left", timeout: T, z_index: 1, data: word.data });
}
const MID = [28, 43];
function logoSpan(abbr, x0) {
if (!D.team[abbr] && !D.lettersOnly) {         // the plain helmet fills its square; its letters are as wide as they are
const word = tallWord(abbr);
if (!teamsAsText || !word.w) return [x0, x0 + 13];
const at = x0 + ((14 - word.w) >> 1);
return [at, at + word.w - 1];
}
const d = D.logo[abbr] || D.logo.XXX, w = d[teamsAsText ? 1 : 0];
const left = x0 + (!teamsAsText && d.length > 2 ? d[x0 === 0 ? 2 : 3] : (14 - w) >> 1);
return [left, left + w - 1];
}
function centred(w, room, oddToTheRight) {
const spare = room[1] - room[0] + 1 - w;
if (spare < 0) return oddToTheRight ? room[0] : room[1] - w + 1;    // wider than its room: it keeps to its mark's side
return room[0] + (spare >> 1) + (oddToTheRight ? spare % 2 : 0);
}
function rooms(g) {
return [[logoSpan(g.away, 0)[1] + 2, MID[0] - 3], [MID[1] + 3, logoSpan(g.home, 58)[0] - 2]];
}
const scoreMade = new Map();
function digitsWidth(s) {
let w = s.length - 1;
for (let i = 0; i < s.length; i++) w += D.sd.w[s.charCodeAt(i) - 48] || 5;
return w;
}
function scoreEl(id, s, x, y, tone, z) {
const key = s + tone;
let data = scoreMade.get(key);
if (!data) {
const lines = ["", "", "", "", "", "", ""], keys = "abcdefg";
for (let i = 0; i < s.length; i++) {
const d = s.charCodeAt(i) - 48, w = D.sd.w[d], rows = D.sd.r[d];
for (let r = 0; r < 7; r++) {
for (let k = w - 1; k >= 0; k--) lines[r] += rows[r] >> k & 1 ? keys[r] : ".";
if (i < s.length - 1) lines[r] += ".";
}
}
data = "! XPM2\n" + lines[0].length + " 7 8 1\n. c none\n";
for (let r = 0; r < 7; r++) data += keys[r] + " c " + D.sd.t[tone][r] + "\n";
data += lines.join("\n");
if (scoreMade.size > 12) scoreMade.clear();
scoreMade.set(key, data);
}
return { id: id, type: "xpmbitmap", x: x, y: y, align: "top_left", timeout: T, z_index: z === undefined ? 4 : z, data: data };
}
function shortDown(s) {                          // "2nd & 7" -> "2&7", "1st & Goal" -> "1&G"
const m = /^\s*(\d)\w*\s*&\s*(\w+)/.exec(s || "");
if (!m) return "";
return m[1] + "&" + (m[2][0].toLowerCase() === "g" ? "G" : m[2]);
}
function flowHead(width, team) {
const k = 0.5 + 0.5 * Math.sin(Date.now() / 1800 * 2 * Math.PI);
const hex = (v) => ("0" + Math.round(v).toString(16).toUpperCase()).slice(-2);
let tones = "a c #1F6B36\nb c #2E8F4C\nc c #49C473\nd c #8CF0AE";
const col = team && D.team[team];
if (col) {
const v = [parseInt(col.slice(1, 3), 16), parseInt(col.slice(3, 5), 16), parseInt(col.slice(5, 7), 16)];
const tone = (dark, light) => "#" + hex(v[0] * dark + 255 * light) + hex(v[1] * dark + 255 * light) + hex(v[2] * dark + 255 * light);
tones = "a c " + tone(0.38, 0) + "\nb c " + tone(0.6, 0) + "\nc c " + tone(0.85, 0.05) + "\nd c " + tone(0.6, 0.4);
}
return "! XPM2\n" + width + " 1 8 1\n" + tones + "\ne c #" + hex(96 + 159 * k) +
hex(10 + 34 * k) + hex(14 + 30 * k) + "\nf c #C85A5A\ng c #F08C8C\nh c #FFD0D0\n";
}
const chains = new Map();
function chainTarget(g, step) {
const want = g.spot + g.distance * step;
const c = chains.get(g.id);
if (!c || c.poss !== g.poss) {
if (chains.size > 80) chains.clear();      // (games long gone)
chains.set(g.id, { poss: g.poss, target: want, pend: null, at: g.at });
return want;
}
if (c.at === g.at) return c.target;          // (drawn many times a second: one look counts once)
c.at = g.at;
if (Math.abs(want - c.target) >= 1) {
if (c.pend !== null && Math.abs(want - c.pend) < 1) {
c.target = want;
c.pend = null;
} else {
c.pend = want;
}
} else {
c.pend = null;
}
return c.target;
}
function field(els, p, g, phase, at) {
const spot = at === undefined || at === null ? g.spot : at;
const step = g.poss === "away" ? 1 : g.poss === "home" ? -1 : 0;
const bx = spot === null || spot === undefined ? null : 4 + Math.round(spot * 63 / 100);
const red = bx !== null && step !== 0 && (step > 0 ? spot >= 65 : spot <= 35);
const dx = bx !== null && step !== 0 && typeof g.driveFrom === "number" && (bx - (4 + Math.round(g.driveFrom * 63 / 100))) * step >= 2
? 4 + Math.round(g.driveFrom * 63 / 100) : null;
const r0 = 4 + Math.round((step > 0 ? 80 : 0) * 63 / 100), r1 = 4 + Math.round((step > 0 ? 100 : 20) * 63 / 100);
let cells = "";
for (let i = 0; i < 64; i++) {
const x = 4 + i;
const inRed = red && (step > 0 ? x > r0 && x <= r1 : x >= r0 && x < r1);   // 20 yards = 13 of the 64 columns (not 14)
const behind = bx !== null && step !== 0 && (x - bx) * step < 0 && (dx === null || (x - dx) * step >= 0);   // the ground this drive has covered
const k = phase === undefined || phase === null || !behind ? 9 : mod(phase - i * step, 9);   // a bright head every
cells += k < 3 ? (inRed ? "hgf" : "dcb")[k] : inRed ? "e" : "a";                           // 9 pixels, its tail behind
}
els.push({ id: p + "f", type: "xpmbitmap", x: 4, y: 15, align: "top_left", timeout: T, data: flowHead(64, null) + cells,              // (the grass stays green: Dennis, 26 Nov)
z_index: 1 });
els.push(bar(p + "za", 1, 15, 3, 1, teamColour(g.away), 1), bar(p + "zh", 68, 15, 3, 1, teamColour(g.home), 1));
if (bx === null) return;
if (dx !== null) els.push(bar(p + "fs", dx, 15, 1, 1, "#FFFFFFFF", 4));
if (g.distance && step !== 0 && g.spot !== null) {
const target = chainTarget(g, step), from = target - 10 * step;
const px = (yd) => Math.min(Math.max(4 + Math.round(yd * 63 / 100), 4), 67);
if (target > 0 && target < 100) {
els.push(bar(p + "fd", px(target), 14, 1, 2, "#FFD21AFF", 5));
if (from >= 0 && from <= 100 && (from - g.spot) * step <= 0) els.push(bar(p + "fc", px(from), 14, 1, 2, "#FFD21AFF", 5));
}
}
els.push(bar(p + "b", Math.min(Math.max(bx, 4), 67), 14, 1, 1, "#FF7A1AFF", 6));    // the ball: one orange dot, just above the grass
}
const PLATE_MS = 90;                // from the request that brings the plate down to the one that makes the change
let plateN = 0;
function plateFilm(part, z) {
plateN = 1 - plateN;
return '{"id":"zz_p' + plateN + '","type":"animation","path":"animations/plate.anim","x":0,"y":0,"align":"top_left","loop":false,' +
'"section":"p' + part + '","timeout":2,"z_index":' + (z + 11) + "}";
}
function gameEls(g, p, phase, at) {
if (g && g.kind === "load") return loadEls(p); // the place of the games still to come
if (g && g.kind) return seasonEls(g, p);       // a page of the season's end, not a game
if (!g) {                                      // nothing to show: say why
if (listLoaded && gameIds.length === 0 && seasonAsked && !seasonItems()) {   // (not before we know whether the season
return [image(p + "cd", "images/card_noweek.png", 0, 0, 0, 72)];        // "NO GAMES / THIS WEEK"
}
if (offline && fails > 0 && games.size === 0) {
return [image(p + "cd", "images/card_" + (wifiUp ? "nodata" : "nowifi") + ".png", 0, 0, 0, 72)];
}
return loadEls(p);                           // nothing to show yet: the name, its light passing, the line
}
const on = isOn(g), over = g.state === "post";
const loseA = over && g.as < g.hs, loseH = over && g.hs < g.as;
const els = [];
cap(els, p + "ta", g.away, "a", !loseA, !on);
cap(els, p + "th", g.home, "h", !loseH, !on);
if (off(g)) {                                  // postponed, cancelled: the two teams and the word, no score
els.push(text(p + "m1", /CANCEL/.test(g.status) ? "Cancelled" : "Postponed", "small", 36, 4, SOFT, "top_mid"));   // rows 6-10
return els;
}
if (soon(g)) {
const left = Math.max(0, Math.floor((g.start - Date.now()) / 1000));
const hot = left <= 60 ? "#FF4A3AFF" : left <= 300 ? "#FF9A1AFF" : null;
const part = Math.min(1, left * 1000 / SOON_MS);          // one scale for the whole hour
if (left > 0) {
els.push(text(p + "m1", "Kick", "small", 36, -1, LIVE, "top_mid"),
text(p + "m2", Math.floor(left / 60) + ":" + pad2(left % 60), "small", 36, 6, hot || WHITE, "top_mid"));
} else {
els.push(text(p + "m2", "-", "small", OFF, 6, LIVE), text(p + "m1", "Soon", "small", 36, 4, LIVE, "top_mid"));     // due, and the feed has not started it yet
}
const room = rooms(g);
els.push(scoreEl(p + "sa", "0", centred(5, room[0], true), 5, "d"),
scoreEl(p + "sh", "0", centred(5, room[1], false), 5, "d"),
bar(p + "za", 1, 15, 3, 1, teamColour(g.away), 1), bar(p + "zh", 68, 15, 3, 1, teamColour(g.home), 1),
bar(p + "hb0", 4, 15, 64, 1, "#FFFFFF1C", 1));
if (left > 0) {
const c = left <= 60 ? "r" : left <= 300 ? "o" : "g";
els.push({ id: p + "hf" + c, type: "animation", path: "animations/flow_" + c + ".anim", x: 4, y: 15, align: "top_left",
loop: true, section: "n" + Math.max(1, Math.min(32, Math.ceil(32 * part))), timeout: STILL, z_index: 2, _w: 64 });
}
return els;
}
if (g.state === "pre") {                       // records . day / kick-off time
const lt = local(g.start), today = local();
const same = lt.getUTCFullYear() === today.getUTCFullYear() && lt.getUTCMonth() === today.getUTCMonth() &&
lt.getUTCDate() === today.getUTCDate();
const day = same ? "Today" : dayLabel(lt, today);
const hour = (lt.getUTCHours() % 12 || 12) + ":" + pad2(lt.getUTCMinutes());
const ampm = lt.getUTCHours() < 12 ? "AM" : "PM";
const ra_ = g.rank_a ? "#" + g.rank_a : g.rec_a || "", rh_ = g.rank_h ? "#" + g.rank_h : g.rec_h || "";   // (college: the rank)
const dw = smallWidth(day), d0 = 36 - (dw >> 1), wa = smallWidth(ra_), wh = smallWidth(rh_);
const ra = [logoSpan(g.away, 0)[1] + 2, d0 - 2], rh = [d0 + dw + 1, logoSpan(g.home, 58)[0] - 2];
if (wa < ra[1] - ra[0] + 1) ra[1]--;
if (wh < rh[1] - rh[0] + 1) rh[0]++;
if (ra_ && rh_ && wa <= ra[1] - ra[0] + 1 && wh <= rh[1] - rh[0] + 1) {
els.push(text(p + "ra", ra_, "small", centred(wa, ra, true), -1, g.rank_a ? SOFT : FAINT),
text(p + "rh", rh_, "small", centred(wh, rh, false), -1, g.rank_h ? SOFT : FAINT));
}
return els.concat([text(p + "m1", day, "small", 36, -1, SOFT, "top_mid")], clockEls(p, hour, ampm, 8, FAINT));
}
const y = 3;                                   // rows 5-11, so that the timeout marks (row 3) and the digits together
const room = rooms(g);
els.push(scoreEl(p + "sa", String(g.as), centred(digitsWidth(String(g.as)), room[0], true), y + 2, loseA ? "d" : "w"),
scoreEl(p + "sh", String(g.hs), centred(digitsWidth(String(g.hs)), room[1], false), y + 2, loseH ? "d" : "w"));
if (over) {
els.push(text(p + "m1", "Final", "small", 36, -1, SOFT, "top_mid"));
if (g.period > 4) els.push(text(p + "m2", otName(g.period), "small", 36, 6, FAINT, "top_mid"));
return els;
}
if (isHalf(g)) {
const left = g.half_since ? HALFTIME_MS - (Date.now() - g.half_since) : 0;
if (left > 0) {
const sec = Math.floor(left / 1000);
els.push(text(p + "m1", "Half", "small", 36, -1, LIVE, "top_mid"),
text(p + "m2", Math.floor(sec / 60) + ":" + pad2(sec % 60), "small", 36, 6, SOFT, "top_mid"));
} else {
els.push(text(p + "m2", "-", "small", OFF, 6, LIVE), text(p + "m1", "Half", "small", 36, 4, LIVE, "top_mid"));
}
els.push(bar(p + "za", 1, 15, 3, 1, teamColour(g.away), 1), bar(p + "zh", 68, 15, 3, 1, teamColour(g.home), 1),
bar(p + "hb0", 4, 15, 64, 1, "#FFFFFF1C", 1));
if (left > 0) {
els.push({ id: p + "hfg", type: "animation", path: "animations/flow_g.anim", x: 4, y: 15, align: "top_left", loop: true,
section: "n" + Math.max(1, Math.min(32, Math.ceil(32 * left / HALFTIME_MS))), timeout: STILL, z_index: 2, _w: 64 });
}
return els;
}
const down = shortDown(g.down_text);
const showDown = down !== "" && Math.floor(Date.now() / 1000) % 8 >= 5;     // the clock mostly, the down for a moment
const left = timeoutLeft(g);
if (g.word && Date.now() - g.wordAt < WORD_MS && left <= 0 && !/DELAY|SUSPEND/.test(g.status)) {
const team = g.word.by === "away" ? g.away : g.home;
els.push(text(p + "m1", g.word.a, "small", 36, -1, ((D.ink || {})[team] || GREY) + "FF", "top_mid"),
text(p + "m2", g.word.b || clockText(g), "small", 36, 6, g.word.first ? LIVE : g.word.b || !inBreak(g) ? WHITE : SOFT, "top_mid"));
} else if (left > 0) {                         // a timeout is on: the clock and the quarter take turns on top, and
const own = g.timeout_by === "away" || g.timeout_by === "home";
const showQ = Math.floor(Date.now() / 1000) % 4 >= 2;
els.push(text(p + "m1", showQ ? (g.period > 4 ? otName(g.period) : "Q" + Math.max(1, g.period)) : clockText(g), "small", 36, -1, showQ ? LIVE : SOFT, "top_mid"),   // (the clock stands: soft)
text(p + "m2", own ? "T/O" : "TV", "small", 36, 6, own ? DOWN : SOFT, "top_mid"));
} else if (/DELAY|SUSPEND/.test(g.status)) {   // stopped by the weather or the like: "Delay" over the quarter
els.push(text(p + "m1", "Delay", "small", 36, -1, DOWN, "top_mid"),
text(p + "m2", g.period > 4 ? otName(g.period) : "Q" + Math.max(1, g.period), "small", 36, 6, SOFT, "top_mid"));
} else {
const old = Date.now() - g.at > STALE_MS;    // no fresh numbers for a while: the quarter goes grey, the clock blank
const quarter = g.period > 4 ? otName(g.period) : "Q" + Math.max(1, g.period);
if (!old && (g.status === "STATUS_END_PERIOD" || /^end /i.test(g.last) && (g.clock === "0:00" || g.clock === "00:00"))) {
els.push(text(p + "m1", "End", "small", 36, -1, LIVE, "top_mid"), text(p + "m2", quarter, "small", 36, 6, SOFT, "top_mid"));
} else if (downStays && down !== "" && !old) {      // the down keeps the lower row; above it the clock, and for two
const showQ = Math.floor(Date.now() / 1000) % 8 >= 6;                    // seconds in eight the quarter
els.push(text(p + "m1", showQ ? quarter : clockText(g), "small", 36, -1, showQ ? LIVE : inBreak(g) ? SOFT : WHITE, "top_mid"),
text(p + "m2", down, "small", 36, 6, DOWN, "top_mid"));
} else {
els.push(text(p + "m1", quarter, "small", 36, -1, old ? FAINT : LIVE, "top_mid"),
text(p + "m2", old ? "--:--" : showDown ? down : clockText(g), "small", 36, 6, showDown && !old ? DOWN : old || inBreak(g) ? SOFT : WHITE, "top_mid"));
}
}
timeouts(els, p, g);
field(els, p, g, phase, at);
return els;
}
const PLAY_ABBR = { LA: "LAR", LAR: "LA", WAS: "WSH", WSH: "WAS", JAC: "JAX", JAX: "JAC", ARZ: "ARI", BLT: "BAL", CLV: "CLE", HST: "HOU" };
function sideOf(abbr, g) {
const a = String(abbr || "").toUpperCase();
if (!a) return null;
if (a === g.away || PLAY_ABBR[a] === g.away) return "away";
if (a === g.home || PLAY_ABBR[a] === g.home) return "home";
const inA = String(g.away || "").indexOf(a) === 0, inH = String(g.home || "").indexOf(a) === 0;
return a.length >= 2 && inA !== inH ? (inA ? "away" : "home") : null;
}
function timeoutBy(text, type, t) {
if (/official|tv|media|injury/i.test(type + " " + text) && !/ by [A-Z]/.test(text)) return "tv";
const m = /timeout(?:\s*#\d+)?\s+(?:by\s+)?(.+?)(?:,|\s+at\s+\d|\.\s|\.$|$)/i.exec(String(text).trim());
if (!m) return "tv";
const said = m[1].trim().toUpperCase();
const sides = [["away", t.away], ["home", t.home]];
for (let i = 0; i < 2; i++) {
const team = (sides[i][1] && sides[i][1].team) || {};
const names = [team.abbreviation, team.location, team.shortDisplayName, team.displayName, team.name, team.nickname]
.filter((n) => n).map((n) => String(n).toUpperCase());
if (names.indexOf(said) !== -1 || names.indexOf(PLAY_ABBR[said]) !== -1) return sides[i][0];
}
return "tv";
}
function timeoutLeft(g) {
return g.timeout_since ? TIMEOUT_MS - (Date.now() - g.timeout_since) : 0;
}
function timeouts(els, p, g) {
const blink = timeoutLeft(g) > 0 && Math.floor(Date.now() / 500) % 2 === 0;
const room = rooms(g);
const sides = [["a", "away", centred(8, room[0], true), g.to_a, g.away], ["h", "home", centred(8, room[1], false), g.to_h, g.home]];
for (let n = 0; n < 2; n++) {
const have = sides[n][3];
if (typeof have !== "number") continue;
const colour = D.team[sides[n][4]] || GREY;
for (let k = 0; k < 3; k++) {                // k = 0 is the mark nearest the logo
const lit = k < have || (blink && g.timeout_by === sides[n][1] && k === have);
els.push(bar(p + "o" + sides[n][0] + k, sides[n][2] + (n === 0 ? k : 2 - k) * 3, 3, 2, 1, colour + (lit ? "FF" : "40"), 4));
}
}
}
const spots = new Map();            // game id -> where we last drew the ball
function slide(els, dir) {
return change(els, dir >= 0 ? -1 : 1, false);  // coming from the right = drawn from right to left
}
function sameGame(a, b) {
return (a ? a.id : null) === (b ? b.id : null);
}
const SIGN_Z = 2147480000;
const run1 = (id, name) => '{"id":"' + id + '","type":"animation","path":"animations/' + name + '.anim","x":0,"y":0,' +
'"align":"top_left","loop":false,"section":"default","timeout":20,"z_index":' + (SIGN_Z + 3) + "}";
const SIGN_WORD = { td: "TOUCHDOWN", fg: "FIELD GOAL", safety: "SAFETY", two: "2 POINTS", int: "PICKED OFF", fumble: "FUMBLE", sack: "SACK" };
const FILM_HOME = { td: 1, fg: 1, two: 1, safety: 1, who: 1 };      // films with a second cut for the team on the right
const numbersMade = new Map();
function numberWide(num, small) {
const F = small ? D.sd : D.pd;
let w = num.length - 1;
for (let i = 0; i < num.length; i++) w += F.w[num.charCodeAt(i) - 48] || 5;
return w;
}
function numberEl(id, num, x, y, plate, shade, z, small) {
const key = [num, x, y, plate, shade, small ? 1 : 0].join(",");
let made = numbersMade.get(key);
if (!made) {
const F = small ? D.sd : D.pd, tone = small ? F.t.w : F.t, tall = F.r[0].length, lit = {};
let cx = x;
for (let i = 0; i < num.length; i++) {
const d = num.charCodeAt(i) - 48, w = F.w[d];
for (let r = 0; r < tall; r++) {
for (let k = 0; k < w; k++) if (F.r[d][r] >> (w - 1 - k) & 1) lit[(y + r) * 100 + cx + k] = 1;
}
cx += w + 1;
}
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const hex = (c) => "#" + c.map((v) => (256 + Math.round(v)).toString(16).slice(1)).join("").toUpperCase();
const toward = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const lum = (c) => c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11;
const p = rgb(plate), sh = rgb(shade), dark = lum(sh) < lum(p) ? sh : toward(p, [0, 0, 0], 0.6);   // (a black plate's shade is lighter than it)
const keys = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ", pal = {}, list = [];
const keyOf = (c) => {
if (!pal[c]) {
pal[c] = keys[list.length];
list.push(pal[c] + " c " + c);
}
return pal[c];
};
const x0 = Math.max(2, x - 1), x1 = Math.min(69, cx - 1), y0 = Math.max(1, y - 1), y1 = Math.min(14, y + tall);
const lines = [];
for (let yy = y0; yy <= y1; yy++) {
const under = toward(p, [0, 0, 24], Math.round(6 * Math.pow(yy / 15, 1.6)) / 20);     // (the film's shading)
let line = "";
for (let xx = x0; xx <= x1; xx++) {
if (lit[yy * 100 + xx]) {
line += keyOf(tone[yy - y]);
continue;
}
const on = (dx, dy) => lit[(yy + dy) * 100 + xx + dx];
line += on(-1, -1) ? keyOf(hex(sh))                                                 // the shadow
: on(-1, 0) || on(1, 0) || on(0, -1) || on(0, 1) ? keyOf(hex(toward(under, dark, 0.45)))   // the rim
: on(-1, 1) || on(1, -1) || on(1, 1) ? keyOf(hex(toward(under, dark, 0.2))) : ".";        // its corners
}
lines.push(line);
}
made = { x: x0, y: y0, data: "! XPM2\n" + (x1 - x0 + 1) + " " + lines.length + " " + (list.length + 1) + " 1\n. c none\n" +
list.join("\n") + "\n" + lines.join("\n") };
if (numbersMade.size > 16) numbersMade.clear();
numbersMade.set(key, made);
}
return { id: id, type: "xpmbitmap", x: made.x, y: made.y, align: "top_left", timeout: T, z_index: z, data: made.data };
}
function plateEls(team, up) {
const z = SIGN_Z + up, colour = (D.plate[team] || "#4A5060") + "FF";
const box = (id, x, y, w, h, c, zi) => ({ id: id, type: "rectangle", x: x, y: y, width: w, height: h, fill: "solid",
fill_colors: [c], border_width: 0, timeout: T, z_index: zi });
const els = [box("zz_s0", 2, 0, 68, 16, colour, z), box("zz_sp", 1, 1, 70, 14, colour, z)];
const g = (D.gilt || {})[team];
if (g) els.push(box("zz_e0", 2, 0, 68, 1, g[1] + "FF", z + 1), box("zz_e1", 2, 15, 68, 1, g[2] + "FF", z + 1));
return els;
}
function whoWords(who, kind, right, shade, up, team) {
const ink = ((D.gilt || {})[team] || [])[0];   // (a gilded plate: the name in gold)
const nameInk = ink ? ink + "FF" : WHITE;
const words = [], put = (id, str, font, x, y, colour, align) => {
words.push({ id: id + "s", type: "text", text: str, font: font, x: x + 1, y: y + 1, align: align || "top_left", color: shade,
timeout: T, z_index: SIGN_Z + up + 6 }, { id: id, type: "text", text: str, font: font, x: x, y: y, align: align || "top_left",
color: colour, timeout: T, z_index: SIGN_Z + up + 7 });
};
const full = who.first ? who.first + ". " + who.name : who.name;
const tight = who.first ? who.first + "." + who.name : who.name;   // (in bold without the space: "D.  MOORE")
const fit = (room) => {
let what = who.what || SIGN_WORD[kind];
if (smallWidth(what) > room) what = what.replace(/ RETURN$/, " RET");
while (what.indexOf(" ") > 0 && smallWidth(what) > room) what = what.slice(0, what.lastIndexOf(" "));
while (what.length > 1 && smallWidth(what) > room) what = what.slice(0, -1);
if (textWidth(tight, "bold") <= room && smallWidth(what) <= room) return ["bold", tight, what];
let name = full;
if (smallWidth(name) > room && who.first) name = who.first + "." + who.name;
if (smallWidth(name) > room) name = who.name;
while (name.length > 1 && smallWidth(name) > room) name = name.slice(0, -1);
if (name.length > 1 && name !== who.name) name = name.replace(/[- .]+$/, "");   // (not "WASHINGTON-")
return ["small", name, what];
};
const letters = (a) => (a[1] + a[2]).replace(/ /g, "").length;
let edge = 36, lay = fit(64);
if (!who.num) {
if (letters(fit(66)) > letters(lay)) lay = fit(66);
} else {
const at = (small) => {
const w = numberWide(who.num, small), x0 = right ? 68 - w : 4;
return { small: small, x0: x0, edge: right ? x0 - 6 : x0 + w + 4, room: right ? x0 - 9 : 64 - w - 4 };
};
let n = at(false);
lay = fit(n.room);
const less = at(true), before = fit((right ? 59 : 58) - numberWide(who.num, true));
if (letters(lay) < letters(before)) {
n = less;
lay = fit(less.room);
}
words.push(numberEl("zz_s1", who.num, n.x0, n.small ? 4 : 3, D.plate[team] || "#4A5060", shade, SIGN_Z + up + 5, n.small));
edge = n.edge;
}
const align = !who.num ? "top_mid" : right ? "top_right" : "top_left";
if (lay[0] === "bold") {
put("zz_s3", lay[1], "bold", edge, -1, nameInk, align);           // rows 1-7, and under it rows 10-14
put("zz_s4", lay[2], "small", edge, 8, "#E4F1FFFF", align);
} else {
put("zz_s3", lay[1], "small", edge, 0, nameInk, align);           // rows 2-6, and under it rows 9-13
put("zz_s4", lay[2], "small", edge, 7, "#E4F1FFFF", align);
}
return words;
}
const BIG_STAY = 2000;
async function playCard(s) {
const gm = games.get(s.id) || {};
const team = s.team, right = team === gm.home;
for (let i = 0; i < 25 && !s.asked; i++) await sleep(100);        // (his number is being looked up)
const who = s.who && s.who.name ? s.who : null;
if (!who) return;
const shade = (D.shade[team] || "#101018") + "FF";
const plate = plateEls(team, 0);
let words;
try {
words = whoWords(who, s.kind, right, shade, 0, team);
} catch (err) {
return;                                      // no card rather than a wrong one
}
const all = plate.concat(words);
busy = true;
try {
await post(all.map((el) => wire(el, OFF, 0)));
await post(['{"id":"zz_s8","type":"animation","path":"animations/sign_who' + (right ? "_h" : "") + '.anim","x":0,"y":0,' +
'"align":"top_left","loop":false,"section":"default","timeout":20,"z_index":' + (SIGN_Z + 3) + "}"]);
await post(plate.map((el) => wire(el)));
await post(words.map((el) => wire(el)));
await sleep(BIG_STAY);
await post([cardAnim("zz_c1", "roll_up_in", 0)]);
await sleep(D.roll - 30);
await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: all.map((el) => el.id).concat(["zz_s8"]) }));
await post([cardAnim("zz_c2", "roll_up_out", 0), cardAnim("zz_c1", "roll_up_in", OFF)]);
await sleep(D.roll + 50);
await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: ["zz_c1", "zz_c2"] }));
} finally {
busy = false;
}
}
async function playSign(s) {
if (s.kind === "big") return playCard(s);
const film = (id, name) => '{"id":"' + id + '","type":"animation","path":"animations/sign_' + name + '.anim","x":0,"y":0,' +
'"align":"top_left","loop":false,"section":"default","timeout":20,"z_index":' + (SIGN_Z + 3) + "}";
let ids = [];                                  // what of the sign is on screen
const del = async (list) => {                  // (asking the bar to delete an element that is gone fails the whole request)
const there = list.filter((id) => ids.indexOf(id) !== -1);
ids = ids.filter((id) => there.indexOf(id) === -1);
if (there.length) await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: there }));
};
const gm = games.get(s.id) || {};
busy = true;
try {
let team = s.team, rounds = 2;               // a team's sign runs twice: the word, who it was, and both again
const kicked = s.kind === "kick" || s.kind === "punt";
if (!team) {                                 // FINAL, OVERTIME, KICKOFF, PUNT, the breaks: nobody's - a whole picture
await post([run1("zz_s9", "sign_" + s.kind)]);
ids.push("zz_s9");
await sleep(D.sign[s.kind] + (kicked ? 300 : 1300));
team = kicked && s.who ? s.who.team : null;      // after a kick-off or a punt: who has the ball, and where
rounds = 1;
if (team && s.who.kick) {
const k = s.who.kick, px = (yd) => Math.max(1, Math.min(69, 4 + Math.round(yd * 63 / 100)));
const dot = (id, x, y, w, h, colour, zi) => '{"id":"' + id + '","type":"rectangle","x":' + x + ',"y":' + y + ',"width":' + w +
',"height":' + h + ',"fill":"solid","fill_colors":["' + colour + '"],"border_width":0,"timeout":' + T + ',"z_index":' + (SIGN_Z + zi) + "}";
const x0 = px(k.from), x1 = px(k.land), x2 = px(k.spot);
await post(['{"id":"zz_k0","type":"image","path":"images/turf.png","x":0,"y":0,"align":"top_left","timeout":' + T +
',"z_index":' + (SIGN_Z + 4) + "}", dot("zz_k1", 0, 0, 4, 16, teamColour(gm.away), 5), dot("zz_k2", 68, 0, 4, 16, teamColour(gm.home), 5),
dot("zz_k4", x0, 13, 2, 1, "#00000090", 6), dot("zz_k3", x0, 11, 2, 2, "#FFFFFFFF", 7)]);
ids.push("zz_k0", "zz_k1", "zz_k2", "zz_k3", "zz_k4");
await del(["zz_s9"]);
await sleep(350);
const hops = 14;                         // the flight: up to the top rows and down again
for (let i = 1; i <= hops; i++) {
const t = i / hops, x = Math.round(x0 + (x1 - x0) * t), y = Math.round(11 - 9 * Math.sin(Math.PI * t));
await post([dot("zz_k4", x, 13, 2, 1, "#00000090", 6), dot("zz_k3", x, y, 2, 2, "#FFFFFFFF", 7)]);
await sleep(25);
}
await sleep(250);
const carried = teamColour(team), steps = Math.max(1, Math.min(12, Math.abs(x2 - x1)));
for (let i = 1; i <= steps; i++) {       // carried back, in the colour of the team that caught it
const x = Math.round(x1 + (x2 - x1) * i / steps);
await post([dot("zz_k4", x, 13, 2, 1, "#00000090", 6), dot("zz_k3", x, 11, 2, 2, carried, 7)]);
await sleep(45);
}
for (let i = 0; i < 4; i++) {            // down: the ball blinks where the next play starts
await post([dot("zz_k3", x2, 11, 2, 2, i % 2 ? carried : "#FFFFFFFF", 7), dot("zz_k5", x2, 1, 1, 14, i % 2 ? "#FFD21A60" : "#FFD21AE0", 6)]);
if (i === 0) ids.push("zz_k5");
await sleep(200);
}
}
}
if (team) {
const right = team === gm.home;            // the team on the right: everything the other way round
const flip = (name) => name + (right && FILM_HOME[name] ? "_h" : "");
const shade = (D.shade[team] || "#101018") + "FF";
const up = s.team ? 0 : 8;                 // (after a kick-off the card lies above the field)
const plate = plateEls(team, up);
let names = [], card = "";                 // the writing of the last "who it was", and its film
await post(plate.map((el) => wire(el, OFF, 0)));
for (let i = 0; i < plate.length; i++) ids.push(plate[i].id);
for (let r = 0; r < rounds; r++) {
let word = "";
if (s.team) {                            // the word comes down
const t0 = Date.now();
word = "zz_s7" + r;
await del(names);                      // (the writing lies above the films)
await post([film(word, flip(s.kind))]);
ids.push(word);
if (r === 0) await post(plate.map((el) => wire(el)));
if (card) await del([card]);
await sleep(D.sign[s.kind] + 600 - (Date.now() - t0));        // the word has landed and holds
for (let i = 0; i < 25 && !s.asked; i++) await sleep(100);     // ... a little longer while he is looked up
}
const who = s.who && s.who.name ? s.who : null;
if (!who) {
if (s.team) await sleep(700);
break;
}
const words = whoWords(who, s.kind, right, shade, up, team);
const t1 = Date.now();
card = "zz_s8" + r;
if (s.team) {
await post([film(card, flip("who"))]); // its first frames are white: the change underneath is not seen
} else {                                 // after the kick-off: above the field
await post(['{"id":"' + card + '","type":"animation","path":"animations/sign_' + flip("who") + '.anim","x":0,"y":0,' +
'"align":"top_left","loop":false,"section":"default","timeout":20,"z_index":' + (SIGN_Z + up + 3) + "}"].concat(plate.map((el) => wire(el))));
}
ids.push(card);
if (word) await del([word]);
await post(words.map((el) => wire(el)));
names = words.map((el) => el.id);
for (let i = 0; i < names.length; i++) ids.push(names[i]);
await sleep(D.sign.who - 100 - (Date.now() - t1));
}
}
await post([cardAnim("zz_c1", "roll_up_in", 0)]);
await sleep(D.roll - 30);
await del(ids.slice());
await post([cardAnim("zz_c2", "roll_up_out", 0), cardAnim("zz_c1", "roll_up_in", OFF)]);
await sleep(D.roll + 50);
await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: ["zz_c1", "zz_c2"] }));
} finally {
busy = false;
}
}
async function scoresPage(ms, p, enter, solo) {
let end = Date.now() + ms;
let shown, flip = 0, first = true, z = 0, redo = false, dir = 1;
let how = "roll";                              // the next change: "roll" up / down, "side" ways, "open" / "close" = a title card
for (const rec of live.values()) {             // called again while its strip is still up (it is the only page):
const id = rec.el.id;                        // carry on with the next game instead of entering anew
if (rec.el._bk && rec.el.x === 0 && id[0] === p && (id[1] === "a" || id[1] === "b")) {
flip = id[1] === "a" ? 0 : 1;
z = rec.el.z_index;
first = false;
shown = games.get(onScreen) || undefined;
}
}
let tour = null, jump = null, finalSince = 0, signAt = 0, kickId = null;
let onLoad = false, loadSeen = [];             // the knob stands on LOADING; the games that were on when it got there
let drawn = null;                              // the game as the strip on screen shows it (the look it was drawn from)
const seen = { id: null, poss: null, period: 0, to: false };     // the game on show as it was a moment ago
scoresUp = true;
if (solo && !nameSince) nameSince = Date.now();
try {
while (!stopped && (solo || stay(end))) {
let game = null, until = Date.now() + PER_GAME, main = null;
if (solo) {
main = games.get(mainId) || null;
if (main && main.state === "post" && !finalSince) finalSince = Date.now();
if (!main || (!isOn(main) && !(main.state === "post" && Date.now() - finalSince < FINAL_STAY))) {
main = firstOn();                      // at the start, and when the game on show is over
mainId = main ? main.id : null;
finalSince = 0;
}
if (!main && startReady() && (!tour || tour.why !== "auto")) tour = { list: carousel(null), k: 0, why: "auto" };
if (main && tour && tour.why === "auto") tour = null;                   // a game has come on
if (tour && tour.why === "break" && !inBreak(main)) tour = null;        // it is being played again
if (onLoad && allSeen()) onLoad = false; // the whole week is in: the page is gone
if (onLoad) {
game = LOADPAGE;
until = Infinity;
jump = null;
} else if (jump) {
game = jump;
jump = null;
} else if (tour) {
if (tour.k >= tour.list.length) {
if (tour.why === "start") {          // one round by hand, and back to the game behind the closing card
tour = null;
how = main && isOn(main) ? "close" : "roll";
} else {                             // round again, with what there is now
tour.list = carousel(main);
tour.k = 0;
}
}
game = tour && tour.list.length ? tour.list[tour.k++] : null;
}
if (!game && main) {
game = main;
until = main.state === "post" ? finalSince + FINAL_STAY : Infinity;   // it stays; the controls decide
}
} else {
const list = playlist();
if (list.length) {
gameIndex %= list.length;
game = list[gameIndex];
gameIndex++;
}
}
const same = !first && !redo && sameGame(shown, game);
redo = false;
if (!same) {
flip = 1 - flip;
z = nextBand();
}
const pp = p + "ab"[flip];
if (first) {
await enter(lift(gameEls(game, pp), pp, z));
} else if (!same) {
const next = lift(gameEls(game, pp), pp, z);
if (how === "open" || how === "close") await shutter(how, next);
else if (how === "roll") await roll(next, dir);
else if (how === "flip") await roll(next, 1, "flip");           // OK: only the two marks turn over
else if (how === "mid") await roll(next, 1, "mid");             // a new quarter, a timeout: only the middle
else if (how === "side" && !onLoad && game !== LOADPAGE) await roll(next, 1, dir >= 0 ? "side_l" : "side_r");   // 12/07: the light curtain, sideways
else await slide(next, dir);
z = bandOf(pp);                          // a roll puts the strip under the old one: its band is not the asked one
}
how = "roll";                              // by itself the strip moves on upwards
dir = 1;
first = false;
shown = game;
drawn = game;
const plate = async (part, to, change) => {
await post([plateFilm(part, z)]);
await sleep(PLATE_MS);
if (change) change();
await show(lift(to.state === "in" && !isHalf(to) ? gameEls(to, pp, Math.floor(Date.now() * 0.011), spots.has(to.id) ? spots.get(to.id) : to.spot)
: gameEls(to, pp), pp, z));
drawn = to;
};
onScreen = game ? game.id : null;
if (!solo && !ctl.held && end - until < 3000) until = end;   // no new game for under 3 seconds: this one stays
let full = 0, clockWas = "";
while (!stopped) {
const t0 = Date.now();
if (game) game = shown = games.get(game.id) || game;
const starting = solo && !game && !startReady();     // the start (the name, LOADING): no control but Back does anything
if (starting) {
ctl.ok = ctl.start = false;
ctl.turn = 0;
}
if (solo && onLoad) {
hits.wait = hits.brk = null;
ctl.ok = ctl.start = false;
const on = allGames().filter(isOn).sort(byStart);
let come = null;
for (let i = 0; i < on.length && !come; i++) if (loadSeen.indexOf(on[i].id) === -1) come = on[i];
if (come || allSeen() || ctl.turn) {
if (come) mainId = come.id;
else if (ctl.turn) {
dir = ctl.turn > 0 ? 1 : -1;
if (on.length) mainId = on[dir > 0 ? 0 : on.length - 1].id;
}
ctl.turn = 0;
finalSince = 0;
onLoad = false;
how = "side";
break;
}
await show(lift(gameEls(game, pp), pp, z));
await nap(500);
continue;
}
if (solo) {
main = games.get(mainId) || null;
if (game && soon(game)) {              // the game on show is counting down to its start ...
kickId = game.id;
} else {                               // ... and has started: a card comes down and says so
const go = game && kickId === game.id && game.state === "in" && !tour;
kickId = null;
if (go) {
await show(lift(gameEls(game, pp), pp, z));    // the game is there when the film has gone
signAt = t0;
await playSign({ kind: "kick", team: null, who: null, asked: true });
ctl.turn = 0;
ctl.ok = ctl.start = false;
continue;
}
}
if (game && game.state === "in" && !tour) {
const to = timeoutLeft(game) > 0, was = seen.id === game.id;
const swapped = was && game.poss && seen.poss && game.poss !== seen.poss;
const turned = was && (game.period !== seen.period || (to && !seen.to));
seen.id = game.id;
seen.poss = game.poss || seen.poss;
seen.period = game.period;
seen.to = to;
if (turned && drawn && drawn.id === game.id) {       // (under the plate: the middle as it was, then as it is)
await plate("m", game);
continue;
}
if (swapped && !hits.wait && hits.on) {
await show(lift(gameEls(game, pp), pp, z));
await post(['{"id":"zz_w","type":"animation","path":"animations/swap_' + (game.poss === "away" ? "r" : "l") +
'.anim","x":0,"y":0,"align":"top_left","loop":false,"section":"default","timeout":5,"z_index":' + (SIGN_Z + 2) + "}"]);
await sleep(D.swap + 60);
await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: ["zz_w"] }));
continue;
}
} else {
seen.id = null;
}
if (game && game.state === "in" && drawn && drawn.id === game.id && !hits.wait && (game.as !== drawn.as || game.hs !== drawn.hs)) {
await plate(game.as !== drawn.as && game.hs !== drawn.hs ? "b" : game.as !== drawn.as ? "a" : "h", game);
continue;
}
if (hits.wait) {                       // a sign: only over the game the app stays on, and not too often
const s = hits.wait;
hits.wait = null;
const due = s.rank >= RANK.two || t0 - signAt >= SIGN_GAP;
if (due && game && s.id === game.id && (!tour || s.rank >= RANK.ot) && t0 - s.at < 30000) {
signAt = t0;
await show(lift(gameEls(game, pp), pp, z));    // the new score is there when the sign has gone
drawn = game;
await playSign(s);
ctl.turn = 0;
ctl.ok = ctl.start = false;
continue;
}
}
if (hits.brk) {                        // a break: whenever nothing else waits, while the game is in it
const s = hits.brk;
hits.brk = null;
if (game && s.id === game.id && (inBreak(game) || t0 - s.at < 30000)) {
signAt = t0;
await show(lift(gameEls(game, pp), pp, z));
drawn = game;
await playSign(s);
ctl.turn = 0;
ctl.ok = ctl.start = false;
continue;
}
}
if (ctl.ok) {                          // OK: logos <-> letters, the two sides only, under the plate
ctl.ok = false;
if (game && !game.kind && !D.lettersOnly) {
await plate("s", game, () => {
teamsAsText = !teamsAsText;
});
continue;
}
teamsAsText = D.lettersOnly ? true : !teamsAsText;
}
if (tour && tour.why !== "auto" && (ctl.start || ctl.turn)) {
ctl.start = false;
ctl.turn = 0;
tour = null;
how = (main && isOn(main)) || firstOn() ? "close" : "roll";
dir = -1;
break;
}
if (ctl.start) {                       // Start: the carousel
ctl.start = false;
if (tour) break;                     // nothing is on, the carousel runs anyway: its next item now
const list = carousel(main);
if (list.length) {
tour = { list: list, k: 0, why: "start" };
how = "open";
break;
}
if (allSeen()) await notice("alone");
else {                               // nothing to go round yet: the LOADING page, where the games will come
onLoad = true;
loadSeen = allGames().filter(isOn).map((g) => g.id);
how = "side";
break;
}
ctl.turn = 0;
}
if (ctl.turn) {                        // encoder
const turns = ctl.turn;
ctl.turn = 0;
dir = turns > 0 ? 1 : -1;
const on = allGames().filter(isOn).sort(byStart), here = on.findIndex((g) => g.id === mainId);
if (!allSeen() && (!on.length || (here !== -1 && (here + turns >= on.length || here + turns < 0)))) {
onLoad = true;
loadSeen = on.map((g) => g.id);
how = "side";
break;
}
if (!on.length) {                    // nothing is on: say so, the carousel carries on
await notice("none");
ctl.turn = 0;                      // turns made meanwhile do not queue more cards
dir = 1;
} else if (tour) {                   // while the carousel runs: through its items, up or down
const k = mod(tour.k - 1 + turns, tour.list.length);
jump = tour.list[k];
tour.k = k + 1;
break;
} else {                             // the next / previous game that is on
const at = Math.max(0, on.findIndex((g) => g.id === mainId));
const next = on[mod(at + turns, on.length)];
if (next.id !== mainId) {
mainId = next.id;
finalSince = 0;
how = "side";                    // between the games that are on: sideways, the way the knob turned
break;
}
await notice("only");
ctl.turn = 0;
dir = 1;
}
}
if (BREAK_TOUR && main && !tour && sameGame(main, game) && inBreak(main) && t0 - main.breakSince >= BREAK_WAIT) {
const list = carousel(main);
if (list.length) {
tour = { list: list, k: 0, why: "break" };
break;
}
}
if (tour && tour.why === "break" && main && !inBreak(main)) {
dir = -1;
break;
}
if (!starting && !tour && (!main || !sameGame(main, game) || (!isOn(main) && main.state !== "post"))) break;
if (tour && tour.why === "auto" && firstOn()) break;                  // a game has come on
if (!tour && main && main.state === "post" && sameGame(main, game)) {
if (!finalSince) finalSince = t0;
if (t0 - finalSince >= FINAL_STAY) break;
}
if (t0 >= until) break;
} else {
if (!stay(ctl.held ? Infinity : end)) break;       // Rotation: time is up, or the encoder changes page
if (ctl.start) {                       // Rotation: Start = the next game now
ctl.start = false;
end = t0 + ms;
break;
}
if (t0 >= until) break;
}
if (!game && games.size && (!solo || startReady())) break;       // the game to stay on is there: show it now
if (!game && seasonItems()) break;       // the season's end is known now: its pages
const wait = Math.min(until - t0, 500);
if (!game || game.state !== "in" || isHalf(game)) {      // nothing runs along the field: a few times a second
await show(lift(gameEls(game, pp), pp, z));
drawn = game;
await nap(wait);
continue;
}
const real = game.spot;                  // the ball slides to where the new data puts it
let at = spots.has(game.id) ? spots.get(game.id) : real;
if (real === null || real === undefined || at === null || at === undefined) at = real;
else if (Math.abs(real - at) > 0.4) at += (real - at) * 0.25;
else at = real;
spots.set(game.id, at);
const phase = Math.floor(Date.now() * 0.011), clock = clockText(game);
if (t0 - full >= 1000 || clock !== clockWas) {       // once a second everything - and right when the clock's next
full = t0;                             // second is due: only its text is sent then; in between only what moves
clockWas = clock;
await show(lift(gameEls(game, pp, phase, at), pp, z));
drawn = game;
} else {
const strip = [];
field(strip, pp, game, phase, at);
if (timeoutLeft(game) > 0) timeouts(strip, pp, game);
for (let i = 0; i < strip.length; i++) strip[i].z_index += z + 1;
await show(strip, true);
}
await nap(Math.max(10, Math.min(wait, 90 - (Date.now() - t0))));
}
}
} finally {
scoresUp = false;
}
}
// ===== main.js =====
async function readSettings() {
const values = await loadSettings();
if (typeof values.team === "string" && D.team[values.team] && TEAMS[0] !== values.team) {
TEAMS = [values.team];
gameIndex = 0;                               // the new team's game comes up next
}
onlyMine = values.games === "mine";
hits.on = values.effects !== false;            // "Big play effects": the signs for touchdowns and the like
downStays = values.down === "always";          // "Down & distance": it stays, clock and quarter take turns
if (seenTeams !== values.teams) {              // the setting is the starting state; the knob overrides it until
seenTeams = values.teams;                    // the app is closed or the setting is changed
teamsAsText = values.teams === "text" || !!D.lettersOnly;
}
}
let seenTeams;
let settingsDue = 0;
feeds.unshift(async (now) => {
if (now >= settingsDue) {
settingsDue = now + 10000;
await readSettings();
}
return false;
});
async function firstStrip(els) {
await firstShow(els);
await splashOff();
}
async function main() {
await splash(1);                               // the author's mark: while it plays the clock and the settings are
await syncTime();                              // read and the first games asked for
await readSettings();
settingsDue = Date.now() + 10000;
dataLoop();
await splashEnd();
while (!stopped) {
try {
await scoresPage(Infinity, "p", firstStrip, true);
} catch (err) {
report("scores", err);
await sleep(500);
}
}
}
main();
