// Pick For Me: a reel that decides. Eight lists - what to eat, drink, wear, how to move, what to watch, where to
// go, yes or no, and a list of your own from the setting "My list". Turning the knob chooses the list, Start (or
// OK) spins: the reel blurs (a film the bar plays by itself), slows in three clicks, and the third
// word is the answer, in the largest letters that fit.
//
// This file is generated from the author's working sources (one file, so that the bar has one script to read):
// D = generated data (the lists, widths of the bar's letters, lengths of the films), then the bar (its API,
// controls, elements, drawing, the blind between two pages), then the app (the lists and "My list", what is kept,
// "Start over", the page, the reel and how it lands, the knob), then the start (the author's mark, the reel
// spinning in, the guide to the controls).

const D = {"app":"io.github.windagh.pick_for_me","cats":[{"id":"EAT","top":"WHAT TO","name":"EAT","accent":"#C4EE48FF","words":["PIZZA","SUSHI","TACOS","RAMEN","BURGER","SALAD","CURRY","PASTA","PHO","BBQ","DUMPLINGS","SANDWICH","NOODLES","STEAK"]},{"id":"DRINK","top":"WHAT TO","name":"DRINK","accent":"#78ECE4FF","words":["COFFEE","TEA","WATER","JUICE","SODA","SMOOTHIE","BOBA","BEER","WINE","COCOA","MATCHA","LEMONADE"]},{"id":"WEAR","top":"WHAT TO","name":"WEAR","accent":"#FFA07EFF","words":["BLACK","WHITE","NAVY","GREY","RED","GREEN","BEIGE","DENIM","PINK","YELLOW","PURPLE","BROWN","ORANGE"]},{"id":"MOVE","top":"HOW TO","name":"MOVE","accent":"#FFBE46FF","words":["WALK","RUN","YOGA","STRETCH","BIKE","SWIM","GYM","DANCE","HIKE","REST DAY"]},{"id":"WATCH","top":"WHAT TO","name":"WATCH","accent":"#FF6EA6FF","words":["COMEDY","DRAMA","ACTION","SCI-FI","HORROR","DOC FILM","ANIME","ROMANCE","THRILLER","MYSTERY","REWATCH"]},{"id":"GO","top":"WHERE TO","name":"GO","accent":"#7CC2FFFF","words":["PARK","CAFE","MUSEUM","BEACH","BOOKSHOP","CINEMA","MARKET","LIBRARY","GALLERY","STAY HOME"]},{"id":"YESNO","top":"ASK ME","name":"YES/NO","accent":"#FFD882FF","words":["YES","NO","ASK AGAIN"]},{"id":"MINE","top":"FROM","name":"MY LIST","accent":"#84F2BEFF","words":[]}],"room":52,"wear":["BEIGE","BLACK","BROWN","DENIM","GREEN","GREY","NAVY","ORANGE","PINK","PURPLE","RED","WHITE","YELLOW"],"hue":{"EAT":{"PIZZA":["#FF5C6AFF","#F7223447","#B91A27FF"],"SUSHI":["#FF9E86FF","#FF7C5C47","#BF5D45FF"],"TACOS":["#FFC666FF","#FFA00047","#BF7800FF"],"RAMEN":["#FFBC77FF","#F78B1C47","#B96815FF"],"BURGER":["#FFB185FF","#F7793247","#B95B26FF"],"SALAD":["#75FFBDFF","#00F78047","#00B960FF"],"CURRY":["#FFC766FF","#F79D0047","#B97600FF"],"PASTA":["#FF805BFF","#F7512047","#B93D18FF"],"PHO":["#75FFE3FF","#00F7C647","#00B994FF"],"BBQ":["#FF7557FF","#F7421B47","#B93214FF"],"DUMPLINGS":["#FFF6E2FF","#FFF6E247","#BFB8AAFF"],"SANDWICH":["#FFC48DFF","#F7973F47","#B9712FFF"],"NOODLES":["#FFD66CFF","#FFBA0A47","#BF8C08FF"],"STEAK":["#FF6565FF","#F72E2E47","#B92222FF"]},"DRINK":{"COFFEE":["#FFCB9EFF","#E6985447","#AC723FFF"],"TEA":["#FFB674FF","#F7811747","#B96111FF"],"WATER":["#70BCFFFF","#32A0FF47","#2678BFFF"],"JUICE":["#FFB570FF","#FF841047","#BF630CFF"],"SODA":["#FF5B71FF","#F7213D47","#B9192EFF"],"SMOOTHIE":["#FF75B1FF","#F7429047","#B9326CFF"],"BOBA":["#D09DFFFF","#B66FF747","#8853B9FF"],"BEER":["#FFD073FF","#F7AB1447","#B9800FFF"],"WINE":["#FF5183FF","#F7135547","#B90E40FF"],"COCOA":["#FFC9ACFF","#D2886047","#9E6648FF"],"MATCHA":["#A9FF87FF","#5DF71F47","#46B917FF"],"LEMONADE":["#FFF485FF","#FFE80047","#BFAE00FF"]},"WEAR":{"BLACK":["#CED2DEFF","#CED2DE47","#9A9EA6FF"],"WHITE":["#FFFFFFFF","#FFFFFF47","#BFBFBFFF"],"NAVY":["#6D85FFFF","#2E4EF747","#223AB9FF"],"GREY":["#B0B4C2FF","#B0B4C247","#848792FF"],"RED":["#FF5963FF","#F71E2B47","#B91620FF"],"GREEN":["#75FFBFFF","#00F78547","#00B964FF"],"BEIGE":["#FFE2B8FF","#FFE2B847","#BFAA8AFF"],"DENIM":["#88B6FFFF","#5292F747","#3E6EB9FF"],"PINK":["#FF97C5FF","#FF73B147","#BF5685FF"],"YELLOW":["#FFEB85FF","#FFD60047","#BFA000FF"],"PURPLE":["#BD79FFFF","#9C3EF747","#752EB9FF"],"BROWN":["#FFCA9FFF","#D68C5047","#A0693CFF"],"ORANGE":["#FFB066FF","#FF7C0047","#BF5D00FF"]},"MOVE":{"WALK":["#80BCFFFF","#489BF747","#3674B9FF"],"RUN":["#FF785DFF","#FF482447","#BF361BFF"],"YOGA":["#CD9DFFFF","#B16FF747","#8553B9FF"],"STRETCH":["#66FFFFFF","#00F7F747","#00B9B9FF"],"BIKE":["#6492FFFF","#2061F747","#1849B9FF"],"SWIM":["#66DFFFFF","#00C3F747","#0092B9FF"],"GYM":["#9DB6FFFF","#6F91F747","#536DB9FF"],"DANCE":["#FF5EC7FF","#F725AD47","#B91C82FF"],"HIKE":["#FFD4A4FF","#DEA05A47","#A67844FF"],"REST DAY":["#908CFFFF","#5D57F747","#4641B9FF"]},"WATCH":{"COMEDY":["#FFD466FF","#FFB80047","#BF8A00FF"],"DRAMA":["#FF5F97FF","#F7266F47","#B91C53FF"],"ACTION":["#FF9066FF","#FF460047","#BF3400FF"],"SCI-FI":["#66DCFFFF","#00C4FF47","#0093BFFF"],"HORROR":["#FF4242FF","#F7000047","#B90000FF"],"DOC FILM":["#FFDB9EFF","#F7BD5A47","#B98E44FF"],"ANIME":["#FF80D3FF","#FF54C447","#BF3F93FF"],"ROMANCE":["#FF6C96FF","#F7376D47","#B92952FF"],"THRILLER":["#87A9FFFF","#5080F747","#3C60B9FF"],"MYSTERY":["#B875FFFF","#9438F747","#6F2AB9FF"],"REWATCH":["#66FFFBFF","#00F7F047","#00B9B4FF"]},"GO":{"PARK":["#75FFBDFF","#00F78147","#00B961FF"],"CAFE":["#FFC69AFF","#F79B5347","#B9743EFF"],"MUSEUM":["#9DB6FFFF","#6F91F747","#536DB9FF"],"BEACH":["#66D7FFFF","#00B7F747","#0089B9FF"],"BOOKSHOP":["#FF7277FF","#F73E4547","#B92E34FF"],"CINEMA":["#FF5167FF","#F7133047","#B90E24FF"],"MARKET":["#FFAC74FF","#FF741847","#BF5712FF"],"LIBRARY":["#7B96FFFF","#4166F747","#314CB9FF"],"GALLERY":["#FF6CD0FF","#F736BA47","#B9288CFF"],"STAY HOME":["#FFC688FF","#FFA03847","#BF782AFF"]},"YESNO":{"YES":["#75FFD1FF","#00F7A547","#00B97CFF"],"NO":["#FF595DFF","#F71E2347","#B9161AFF"],"ASK AGAIN":["#FFC066FF","#FF960047","#BF7000FF"]}},"mine_hue":[["#FF6D79FF","#F8384847","#BA2A36FF"],["#FFB066FF","#FF7C0047","#BF5D00FF"],["#FF6CAFFF","#F8378F47","#BA296BFF"],["#BD79FFFF","#9C3EF747","#752EB9FF"],["#8CAFFFFF","#5889F747","#4267B9FF"],["#66D7FFFF","#00B7F747","#0089B9FF"],["#66FFFBFF","#00F7F047","#00B9B4FF"],["#75FFBFFF","#00F78547","#00B964FF"],["#FFB185FF","#F7793247","#B95B26FF"],["#FFC666FF","#FFA00047","#BF7800FF"]],"bloom_at":[[1,0],[-1,0],[0,1],[0,-1]],"roll":150,"lit":600,"splash":1500,"guide":5,"halo":{"ACTION":0,"ANIME":1,"ASK AGAIN":2,"BBQ":3,"BEACH":4,"BEER":5,"BEIGE":6,"BIKE":7,"BLACK":8,"BOBA":9,"BOOKSHOP":10,"BROWN":11,"BURGER":12,"CAFE":13,"CINEMA":14,"COCOA":15,"COFFEE":16,"COMEDY":17,"CURRY":18,"DANCE":19,"DENIM":20,"DOC FILM":21,"DRAMA":22,"DUMPLINGS":23,"GALLERY":24,"GREEN":25,"GREY":26,"GYM":27,"HIKE":28,"HORROR":29,"JUICE":30,"LEMONADE":31,"LIBRARY":32,"MARKET":33,"MATCHA":34,"MUSEUM":35,"MYSTERY":36,"NAVY":37,"NO":38,"NOODLES":39,"ORANGE":40,"PARK":41,"PASTA":42,"PHO":43,"PINK":44,"PIZZA":45,"PURPLE":46,"RAMEN":47,"RED":48,"REST DAY":49,"REWATCH":50,"ROMANCE":51,"RUN":52,"SALAD":53,"SANDWICH":54,"SCI-FI":55,"SMOOTHIE":56,"SODA":57,"STAY HOME":58,"STEAK":59,"STRETCH":60,"SUSHI":61,"SWIM":62,"TACOS":63,"TEA":64,"THRILLER":65,"WALK":66,"WATER":67,"WHITE":68,"WINE":69,"YELLOW":70,"YES":71,"YOGA":72},"small":{"A":4,"B":4,"C":4,"D":4,"E":4,"F":4,"G":4,"H":4,"I":1,"J":3,"K":4,"L":3,"M":5,"N":4,"O":4,"P":4,"Q":4,"R":4,"S":4,"T":3,"U":4,"V":3,"W":5,"X":3,"Y":3,"Z":3,"a":3,"b":3,"c":3,"d":3,"e":3,"f":2,"g":3,"h":3,"i":1,"j":2,"k":3,"l":1,"m":5,"n":3,"o":3,"p":3,"q":3,"r":2,"s":3,"t":2,"u":3,"v":3,"w":5,"x":3,"y":3,"z":3,"0":3,"1":2,"2":3,"3":3,"4":3,"5":3,"6":3,"7":3,"8":3,"9":3,",":1,":":1,".":1,"%":4,"/":2,"-":2,"+":3," ":1},"smallGap":1,"bold":{"A":6,"B":6,"C":6,"D":6,"E":5,"F":5,"G":6,"H":6,"I":4,"J":5,"K":6,"L":5,"M":9,"N":7,"O":6,"P":6,"Q":6,"R":6,"S":6,"T":6,"U":6,"V":7,"W":10,"X":6,"Y":6,"Z":6,"0":6,"1":6,"2":6,"3":6,"4":6,"5":6,"6":6,"7":6,"8":6,"9":6,"+":6,"-":3,"!":2},"xl":{"A":7,"B":7,"C":7,"D":7,"E":6,"F":6,"G":7,"H":7,"I":4,"J":6,"K":7,"L":6,"M":8,"N":7,"O":7,"P":7,"Q":7,"R":7,"S":7,"T":6,"U":7,"V":8,"W":8,"X":7,"Y":7,"Z":6,"0":7,"1":4,"2":7,"3":7,"4":7,"5":7,"6":7,"7":7,"8":7,"9":7,"+":6,"-":3,"!":2},"normal":{"A":5,"B":5,"C":5,"D":5,"E":5,"F":5,"G":5,"H":5,"I":3,"J":4,"K":5,"L":4,"M":7,"N":5,"O":5,"P":5,"Q":5,"R":5,"S":5,"T":5,"U":5,"V":5,"W":7,"X":5,"Y":5,"Z":5,"0":5,"1":5,"2":5,"3":5,"4":5,"5":5,"6":5,"7":5,"8":5,"9":5,"+":5,"-":3,"!":1}};
const APP = D.app;
const API = "http://localhost/api/";
const OFF = 300;                    // where elements wait off-screen
const STILL = 120;                  // seconds an element lives without being sent again
const WHITE = "#FFFFFFFF";
let stopped = false;
let busy = false;                   // a change of page or a film is running
const sleep = (ms) => new Promise((done) => setTimeout(done, Math.max(0, ms)));
const ctl = { turn: 0, start: false, ok: false, n: 0 };      // n: how many presses of OK or Start (the guide counts them)
let onBack = null;                  // a function that returns true = "taken, the app goes on"; otherwise Back ends the app
let wake = null;
function nap(ms) {
if (ctl.turn || ctl.ok || ctl.start || stopped || bookBacks) return sleep(0);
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
function report(what, err) {
console.error(APP + ": " + what + ": " + (err && err.message ? err.message : String(err)));
}
async function call(method, path, body, type) {
if (D.lag) await sleep(80 + Math.random() * 70);     // TEST builds (--lag): every request is held as long as the real bar holds it
try {
const init = body === undefined ? { method: method }
: { method: method, headers: { "Content-Type": type || "application/json" }, body: body };
const res = await fetch(API + path, init);
const text = await res.text();
return { ok: res.ok, status: res.status, text: text };
} catch (err) {
return { ok: false, status: 0, text: String(err) };
}
}
const errs = { draw: 0, saved: "" };
function saveErrs() {
const line = "draw " + errs.draw;
if (line === errs.saved) return;
errs.saved = line;
call("POST", "storage/write?path=/ext/data/errors.txt", line, "application/octet-stream");
}
async function loadSettings() {
const got = await call("GET", "apps/settings?app_id=" + APP);
try {
return (got.ok && JSON.parse(got.text).values) || {};
} catch (err) {
return {};
}
}
function smallWidth(s) {
let w = 0;
for (let i = 0; i < s.length; i++) w += D.small[s[i]] || 4;
return w + D.smallGap * (s.length - 1);
}
function fontWidth(s, table, other) {
let w = 0;
for (let i = 0; i < s.length; i++) w += s[i] === " " ? 4 : (table[s[i]] || other);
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
timeout: STILL, z_index: z === undefined ? 4 : z };
}
function rect(id, x, y, w, h, color, z) {
return { id: id, type: "rectangle", x: x, y: y, width: w, height: h, fill: "solid", fill_colors: [color],
border_width: 0, timeout: STILL, z_index: z };
}
function film(id, name, x, y, z, loop) {
return { id: id, type: "animation", path: "animations/" + name + ".anim", x: x, y: y, align: "top_left", loop: loop === true,
section: "default", timeout: STILL, z_index: z };
}
function small(id, s, x, y, colour, align) {
return text(id, s, "small", x, y, colour, align || "top_left", 4);
}
function tag(els, p) {
for (let i = 0; i < els.length; i++) els[i].id = p + "_" + els[i].id;
return els;
}
function skipOurs(key, value) {
return key.charCodeAt(0) === 95 ? undefined : value;
}
function wire(el) {
return JSON.stringify(el, skipOurs);
}
const live = new Map();             // id -> { s: the element as last sent, t: when }
async function post(parts) {
const got = await call("POST", "display/draw",
'{"application_name":"' + APP + '","priority":50,"elements":[' + parts.join(",") + "]}");
if (!got.ok) {
errs.draw++;
report("draw", got.status + " " + got.text.slice(0, 80));
saveErrs();
}
return got.ok;
}
async function put(els) {
const parts = [];
for (let i = 0; i < els.length; i++) parts.push(wire(els[i]));
if (!parts.length) return;
if (await post(parts)) {
const at = Date.now();
for (let i = 0; i < els.length; i++) live.set(els[i].id, { s: parts[i], t: at });
}
}
async function wipe(ids) {
if (!ids.length) return;
for (let i = 0; i < ids.length; i++) live.delete(ids[i]);
const got = await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: ids }));
if (got.ok || got.status !== 400 || ids.length === 1) return;
for (let i = 0; i < ids.length; i++) {       // one id that is already gone makes the bar refuse the whole list
await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: [ids[i]] }));
}
}
async function show(els, n) {
const now = Date.now(), keep = {};
let batch = [], strings = [];
const flush = async () => {
if (!batch.length) return;
const sent = batch, parts = strings;
batch = [];
strings = [];
if (await post(parts)) {
const at = Date.now();
for (let i = 0; i < sent.length; i++) live.set(sent[i].id, { s: parts[i], t: at });
}
};
for (let i = 0; i < els.length; i++) {
const el = els[i], s = wire(el), old = live.get(el.id);
keep[el.id] = 1;
if (old && old.s === s && now - old.t < 400 * el.timeout) continue;
batch.push(el);
strings.push(s);
if (batch.length === (n || 6)) await flush();
}
await flush();
const stale = [];
for (const id of live.keys()) if (!keep[id]) stale.push(id);
await wipe(stale);
}
let onPage = "", wentBack = false;
const TOP_Z = 2000000000;           // above every page
function blind(id, name, x) {
const el = film(id, name, x, 0, id === "zz_c1" ? 2147481000 : 2147481001, false);
el.timeout = 20;
return wire(el);
}
async function draw(key, els) {
if (key === onPage || onPage === "") {
onPage = key;
return show(els);
}
const way = wentBack ? "roll_dn" : "roll_up";
wentBack = false;
onPage = key;
busy = true;
try {
await post([blind("zz_c1", way + "_in", 0)]);                      // at once: the press is answered
const t0 = Date.now(), olds = [], mine = {}, parts = [];
for (let i = 0; i < els.length; i++) {
mine[els[i].id] = 1;
parts.push(wire(els[i]));
}
for (const id of live.keys()) if (!mine[id]) olds.push(id);
await sleep(D.roll + 30 - (Date.now() - t0));                      // the blind is shut: only now the new page is put
let sent = true;                                                   // together (the bar shows a new element at once)
for (let i = 0; i < parts.length; i += 8) if (!(await post(parts.slice(i, i + 8)))) sent = false;
await wipe(olds);
if (sent) {
const at = Date.now();
live.clear();
for (let i = 0; i < els.length; i++) live.set(els[i].id, { s: parts[i], t: at });
} else {
await show(els);
}
await post([blind("zz_c2", way + "_out", 0), blind("zz_c1", way + "_in", OFF)]);
await sleep(D.roll + 40);
await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: ["zz_c1", "zz_c2"] }));
} finally {
busy = false;
}
}
function over(id, name, z) {
const el = film(id, name, 0, 0, z || TOP_Z, false);
el.timeout = 30;
return wire(el);
}
let bookAt = -1, bookBacks = 0;     // the page on show (-1: no guide); Back presses the guide has taken
let bookShut = false;               // Back on the first page: the book is to be closed
const pageEl = (i, on) => film("k_p" + i, "guide_" + i, on ? 0 : OFF, 0, 20, true);
function bookEls(at) {
const els = [];
for (let i = 0; i < D.guide; i++) els.push(pageEl(i, i === at));
return els;
}
function bookBack() {               // (for onBack) true: the guide has taken the key
if (bookAt < 0) return false;
if (bookAt === 0) bookShut = true;               // on the first page Back closes the book
bookBacks++;
return true;
}
async function book(under) {
if (!live.get("k_p0")) await put(bookEls(-1));
bookAt = 0;
bookShut = false;
onPage = "book";
await put([pageEl(0, true)]);
if (under) await wipe([under]);
ctl.n = ctl.turn = bookBacks = 0;
ctl.ok = ctl.start = false;
let since = Date.now();                          // when the page on show came up
while (!stopped) {
await nap(50000);
const steps = ctl.n + ctl.turn - bookBacks, any = ctl.n || ctl.turn || bookBacks;
ctl.n = ctl.turn = bookBacks = 0;
ctl.ok = ctl.start = false;
if (stopped || bookShut) break;
if (!any) {
await put(bookEls(bookAt));                  // nothing was pressed: the pictures are only kept alive
continue;
}
if (bookAt === D.guide - 1) {                  // the last page: any key or turn, and the app begins - but not
if (Date.now() - since < 400) continue;      // one that was on its way before the page could be read
break;
}
const to = Math.max(0, Math.min(D.guide - 1, bookAt + steps));
if (to !== bookAt) {
await put([pageEl(to, true), pageEl(bookAt, false)]);
bookAt = to;
since = Date.now();
}
}
bookAt = -1;
}
const unbind = listen("input", (event) => {
if (stopped) return;
if (event.key === "back") {
if (event.action !== "short") return;
if (onBack && onBack()) {
if (wake) wake();
return;
}
stopped = true;                 // every loop ends at its next step; then nothing keeps the app alive
setTimeout(unbind, 10);
} else if (event.key === "encoder") {
ctl.turn += event.delta > 0 ? 1 : event.delta < 0 ? -1 : 0;
} else if (event.action === "short" && event.key === "ok") {
ctl.ok = true;
ctl.n++;
} else if (event.action === "short" && event.key === "start") {
ctl.start = true;
ctl.n++;
} else {
return;
}
if (wake) wake();
});
(function () {
const GREY = "#8A90A6FF", BLACK = "#000000FF";
const BLOOMS = D.bloom_at.map((d, i) => "p_b" + i);
const HALOS = ["p_hl", "p_hm"];
let hl = 0;                         // HALOS[hl]: the id of the halo on show
const DX = 16, MID = 44;            // the drum's left column; the column words are centred on
const FILE = "/ext/data/pick.json";
const UPDOWN = "! XPM2\n54 5 2 1\n. c none\na c #5E6274\n..a................................................a..\n.aa................................................aa.\naaa................................................aaa\n.aa................................................aa.\n..a................................................a..";
let cats = [], at = 0, res = null;  // the lists in use, the one on show, its answer (null: its title)
let last = {}, kept = "", mine = "", backs = 0, rigAt = 0, dirty = false;
let resetOn = null;                 // the setting "Start over" as it stands (null: not answered)
let seen = null;                    // kept: how that switch stood when last seen (null: never) - any change starts over once
let read = false;                   // kept: the guide has been read to its end
const until = (t) => sleep(t - Date.now());
const rnd = (n) => Math.floor(Math.random() * n);
function ownWords(s) {
const out = [];
const parts = String(s || "").toUpperCase().split(",");
for (let i = 0; i < parts.length && out.length < 16; i++) {
let w = parts[i].replace(/[^A-Z0-9 +!-]/g, "").replace(/\s+/g, " ").trim();
while (w.length > 1 && smallWidth(w) > D.room) w = w.slice(0, -1).trim();
if (w && out.indexOf(w) < 0) out.push(w);
}
return out;
}
function setLists(own) {
const was = cats.length ? cats[at].id : kept;
cats = [];
for (let i = 0; i < D.cats.length; i++) {
const c = D.cats[i];
if (c.id !== "MINE") cats.push(c);
else if (own.length) cats.push({ id: c.id, top: c.top, name: c.name, accent: c.accent, words: own });
}
at = 0;
for (let i = 0; i < cats.length; i++) if (cats[i].id === was) at = i;
if (cats[at].id !== was) res = null;
}
async function readSettings() {
const v = await loadSettings();
resetOn = typeof v.reset === "boolean" ? v.reset : null;
const now = typeof v.list === "string" && v.list ? v.list : (D.list || "");
if (now === mine && cats.length) return;
mine = now;
setLists(ownWords(now));
}
async function load() {
if (D.fresh) return;
const got = await call("GET", "storage/read?path=" + FILE);
try {
const k = got.ok ? JSON.parse(got.text) : null;
if (k && typeof k.cat === "string") kept = k.cat;
if (k && typeof k.rs === "boolean") seen = k.rs;
if (k && k.g === true) read = true;
if (k && k.last && typeof k.last === "object") {
for (const id in k.last) if (typeof k.last[id] === "string") last[id] = k.last[id];
}
} catch (err) {
}
}
function save() {
dirty = false;
return call("POST", "storage/write?path=" + FILE, JSON.stringify({ cat: cats[at].id, last: last, rs: seen, g: read }), "application/octet-stream");
}
function startOverAsked() {
if (resetOn === null) return false;
if (seen === null) {
seen = resetOn;
save();
return false;
}
return resetOn !== seen;
}
async function startOver() {
last = {};
at = 0;
res = null;
read = false;
seen = resetOn;
rigAt = 0;
await save();
}
async function guide(under) {
await book(under);
if (stopped || read) return;
read = true;
await save();
}
function cardEls() {                // the card that says so, for a moment: on the reel, like a title
return [rect("p_bg", 0, 0, 72, 16, BLACK, 0), drum(0), film("p_ic", "i_mine", 1, 1, 2),
small("p_t1", "START OVER", MID, -1, GREY, "top_mid"), text("p_t2", "CLEARED", "bold", MID, 6, "#FFD23CFF", "top_mid", 4)];
}
function fit(w) {
if (fontWidth(w, D.xl, 7) <= D.room) return ["extra_large", 1];     // rows 3-12
if (fontWidth(w, D.bold, 6) <= D.room) return ["bold", 3];          // rows 5-11
if (fontWidth(w, D.normal, 5) <= D.room) return ["normal", 3];
return ["small", 4];                                                // rows 6-10
}
function away(el) {
el.x = OFF;
return el;
}
const low = () => cats[at].id.toLowerCase();
const drum = (dy) => film("p_dr", "drum_" + low(), DX, dy - 1, 1);
const reel = () => film("p_f", "spin", DX, 0, 5, true);
const title1 = (dy) => small("p_t1", "GUIDE", 55, dy - 2, GREY, "top_mid");                       // rows 0-4, columns 44-64
const PRESS = "! XPM2\n5 5 3 1\n. c none\na c #969EB8\nb c #5A5F6E\naaaaa\n.aaa.\n..a..\n.....\nbbbbb";
const cues = () => [film("p_sm", "start", 32, 0, 3, true),
{ id: "p_ga", type: "xpmbitmap", x: 66, y: 0, align: "top_left", timeout: STILL, data: PRESS, z_index: 3 }];
const title2 = (dy) => text("p_t2", cats[at].name, "bold", MID, 6 + dy, cats[at].accent, "top_mid", 4);   // rows 8-14
function icon(dy, word) {           // the list's icon; for an answer of WEAR, a shirt of that colour
const name = word && cats[at].id === "WEAR" && D.wear.indexOf(word) >= 0 ? "w_" + word.toLowerCase() : "i_" + cats[at].id.toLowerCase();
return film("p_ic", name, 1, 1 + dy, 2);
}
function passing(n, w, dy) {        // a word on its way past: never the largest letters, in its own colour, dimmed
const f = fit(w);
return text("p_w" + n, w, f[0] === "extra_large" ? "bold" : f[0], MID, (f[0] === "small" ? 4 : 3) + dy, hueOf(w, 2), "top_mid", 3);
}
function hueOf(w, n) {
const own = D.hue[cats[at].id];
if (own && own[w]) return own[w][n];
for (const id in D.hue) if (D.hue[id][w]) return D.hue[id][w][n];
let k = 0;
for (let i = 0; i < w.length; i++) k += w.charCodeAt(i) * (i + 1);
return D.mine_hue[k % D.mine_hue.length][n];
}
function answer(w, dy) {
const f = fit(w);
return text("p_res", w, f[0], MID, f[1] + dy, hueOf(w, 0), "top_mid", 4);
}
function answerEls(w, dy) {
const f = fit(w), els = [];
if (D.halo[w] !== undefined) return [film(HALOS[hl], "h" + D.halo[w], DX, dy - 2, 3), answer(w, dy)];
for (let i = 0; i < BLOOMS.length; i++) {
els.push(text(BLOOMS[i], w, f[0], MID + D.bloom_at[i][0], f[1] + dy + D.bloom_at[i][1], hueOf(w, 1), "top_mid", 3));
}
els.push(answer(w, dy));
return els;
}
function pageEls() {
const els = [rect("p_bg", 0, 0, 72, 16, BLACK, 0), drum(0), icon(0, res)];
if (res === null) els.push(title1(0), title2(0), { id: "p_ud", type: "xpmbitmap", x: 17, y: 9, align: "top_left", timeout: STILL, data: UPDOWN, z_index: 3 }, ...cues());
else els.push(film("p_g", "glow_" + low(), DX, 0, 2), ...answerEls(res, 0));
for (let i = 0; i < D.guide; i++) els.push(pageEl(i, false));
return els;
}
function clear(ids) {
const out = [];
for (let i = 0; i < ids.length; i++) {
const rec = live.get(ids[i]);
if (!rec) continue;
const el = JSON.parse(rec.s);
if (el.x !== OFF) out.push(away(el));
}
return out;
}
function choose() {
const c = cats[at], pool = c.words;
if (D.rig && rigAt < D.rig.length) return D.rig[rigAt++];
if (c.id === "YESNO") {           // yes or no, and once in a while "ask again"
const r = Math.random();
return r < 0.06 ? "ASK AGAIN" : r < 0.53 ? "YES" : "NO";
}
let w = pool[rnd(pool.length)];
for (let n = 0; n < 20 && pool.length > 3 && w === last[c.id]; n++) w = pool[rnd(pool.length)];
return w;
}
function others(pick) {             // two words of the list that pass before the answer
if (cats[at].id === "YESNO") return Math.random() < 0.5 ? ["YES", "NO"] : ["NO", "YES"];
const pool = cats[at].words, out = [];
for (let n = 0; n < 40 && out.length < 2; n++) {
const w = pool[rnd(pool.length)];
if (w !== pick && w !== out[0]) out.push(w);
}
while (out.length < 2) out.push(pool[(pool.indexOf(pick) + 1 + out.length) % pool.length]);
return out;
}
const LOOSE = () => ["p_t1", "p_t2", "p_ud", "p_sm", "p_ga", "p_res", "p_g", "p_u", "p_h", "p_w0", "p_w1"].concat(HALOS, BLOOMS);
async function spin() {
const c = cats[at], pick = choose(), pass = others(pick);
last[c.id] = pick;
save();
const lift = res === null ? [title2(-2)].concat(clear(["p_t1", "p_ud", "p_sm", "p_ga"]))
: answerEls(res, -2).concat([icon(0, null)], clear(["p_u", "p_h"]));
await put(lift);
await sleep(70);
await put([reel()].concat(clear(LOOSE())));
const tr = Date.now();
if (D.halo[pick] !== undefined) await put([away(film(HALOS[1 - hl], "h" + D.halo[pick], DX, -2, 3))]);
await until(tr + 750);
if (stopped) return;
let t0 = Date.now();
await put([passing(0, pass[0], -10)].concat(clear(["p_f"])));
await until(t0 + 50);
await put([passing(0, pass[0], -3)]);
await until(t0 + 100);
await put([passing(0, pass[0], 1)]);
await until(t0 + 150);
await put([passing(0, pass[0], 0)]);
await until(t0 + 300);
t0 = Date.now();
const first = passing(0, pass[0], 0);
await put([passing(1, pass[1], -10), Object.assign({}, first, { y: first.y + 6 })]);
await until(t0 + 50);
await put([passing(1, pass[1], -3), Object.assign({}, first, { y: first.y + 13 })]);
await until(t0 + 100);
await put([passing(1, pass[1], 1), away(first)]);
await until(t0 + 150);
await put([passing(1, pass[1], 0)]);
await until(t0 + 380);
if (stopped) return;
t0 = Date.now();
res = pick;
hl = 1 - hl;                                     // (the halo made while the reel blurred)
const old = passing(1, pass[1], 0);
await put([answer(pick, -11), Object.assign({}, old, { y: old.y + 6 })]);
await until(t0 + 50);
await put([answer(pick, -4), Object.assign({}, old, { y: old.y + 13 })]);
await until(t0 + 100);
await put(answerEls(pick, 3).concat([drum(1), away(old), icon(2, pick), film("p_u", "lit_" + low(), DX, 0, 2), film("p_h", "hit", DX, 0, 6)]));
await until(t0 + 170);
await put(answerEls(pick, -2).concat([drum(0), icon(-1, pick)]));
await until(t0 + 240);
await put(answerEls(pick, 1).concat([icon(0, pick)]));
await until(t0 + 300);
await put(answerEls(pick, 0));
ctl.turn = 0;                                    // what was pressed while the reel ran is not a press on the answer
ctl.ok = ctl.start = false;
await nap(Math.max(700, D.lit + 100 - (Date.now() - t0)));       // the flourish plays out (a press cuts it short)
}
async function turnTo(dir) {
at = (at + dir + cats.length) % cats.length;
res = null;
dirty = true;
if (ctl.turn) return;
const d = dir > 0 ? 1 : -1;
await put(clear(["p_t1", "p_res", "p_g", "p_u", "p_h", "p_ud", "p_sm", "p_ga"].concat(HALOS, BLOOMS)).concat([title2(-7 * d), icon(-3 * d, null), drum(0)]));
await sleep(45);
await put([title2(d), icon(d, null)]);
await sleep(55);
}
function keys() {
const k = { turn: ctl.turn, ok: ctl.ok, start: ctl.start };
ctl.turn = 0;
ctl.n = 0;
ctl.ok = ctl.start = false;
return k;
}
async function step() {
await draw("page", pageEls());
await nap(dirty ? 1500 : IDLE);                  // (the list on show is kept once the knob has rested a moment)
const k = keys();
if (k.turn) return turnTo(k.turn > 0 ? 1 : -1);
if (k.ok && res === null) return guide("");      // on the main screen OK opens the guide; closing it leads back here
if (k.start || k.ok) return spin();              // Start spins; on an answer OK spins again too
if (dirty) save();
}
const IDLE = 5000;                  // the page at rest looks at the settings again this often (nothing is drawn for that)
onBack = () => bookBack();          // Back leaves the app - but in the guide it is a page back (on its first page it leaves)
async function opening(under) {
await draw("page", [rect("p_bg", 0, 0, 72, 16, BLACK, 0), drum(0), reel(), icon(0, null)]);
if (under) await wipe(["zz_sp"]);
await sleep(600);
const t0 = Date.now();
await put([title2(-9), away(reel())]);           // (GUIDE and the marks come with the page, still)
await until(t0 + 50);
await put([title2(-3)]);
await until(t0 + 100);
await put([title2(2), drum(1)]);
await until(t0 + 165);
await put([title2(-1), drum(0)]);
await until(t0 + 235);
keys();                                          // what was pressed meanwhile is not a press on the page
}
async function main() {
const SPLASH_MS = D.splash;                      // (the film's length, read off the file by the build: 1500)
await post([over("zz_sp", "splash", TOP_Z + 10)]);
const t0 = Date.now();
await load();
await readSettings();
const fresh = startOverAsked();
if (fresh) await startOver();
if (!fresh) await put(bookEls(-1));              // (the guide's pages are made now, off-screen, with the mark over them)
await until(t0 + SPLASH_MS);
if (stopped) return;
let under = true;                                // the mark is still on the screen
if (fresh) {                                     // "Start over" was switched on while the app was closed
await draw("card", cardEls());
await wipe(["zz_sp"]);
under = false;
await put(bookEls(-1));                        // (the guide's pages are made while the card is read)
await sleep(1500);
}
if (!read) {                                     // first use (or after "Start over"): the guide, a book of pages
await guide(under ? "zz_sp" : "");
under = false;
if (stopped) return;
}
await opening(under);
let settingsDue = Date.now() + IDLE;
const began = Date.now();
while (!stopped) {
try {
if (Date.now() >= settingsDue) {
settingsDue = Date.now() + IDLE;
await readSettings();
if (startOverAsked()) {                    // "Start over", switched on while the app runs: the card, the first page
await startOver();
await draw("card", cardEls());
await put(bookEls(-1));                  // (the guide's pages are made while the card is read)
await sleep(1500);
if (!stopped) await guide("");
if (!stopped) await opening(false);
continue;
}
}
await step();
if (Date.now() - began > 100000) saveErrs();   // once, after 100 s: errors.txt says "draw 0" when all is well
} catch (err) {
report("pick", err);
await sleep(500);
}
}
}
main();
})();
