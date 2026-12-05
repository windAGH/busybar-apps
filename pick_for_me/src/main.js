// Pick For Me: a reel that decides. Eight lists - what to eat, drink, wear, how to move, what to watch, where to
// go, yes or no, and a list of your own from the setting "My list". Turning the knob chooses the list, Start (or
// OK) spins: the list's words roll down a dark drum (a film the bar plays by itself), the last stretch is moved by
// hand - the answer slows, runs a little past its place and springs back - and it stays in its own colour, in the
// largest letters that fit, with a soft light of its own hue and one sweep of light.
//
// This file is generated from the author's working sources (one file, so that the bar has one script to read):
// D = generated data (the lists, widths of the bar's letters, lengths of the films), then the bar (its API,
// controls, elements, drawing, the blind between two pages), then the app (the lists and "My list", what is kept,
// "Start over", the page, the reel and how it lands, the knob), then the start (the author's mark, the reel
// spinning in, the guide to the controls).

const D = {"app":"io.github.windagh.pick_for_me","cats":[{"id":"EAT","top":"WHAT TO","name":"EAT","accent":"#FF9C40FF","words":["PIZZA","SUSHI","TACOS","RAMEN","BURGER","SALAD","CURRY","PASTA","PHO","BBQ","DUMPLINGS","SANDWICH","NOODLES","STEAK"]},{"id":"DRINK","top":"WHAT TO","name":"DRINK","accent":"#56C8FFFF","words":["COFFEE","TEA","WATER","JUICE","SODA","SMOOTHIE","BOBA","BEER","WINE","COCOA","MATCHA","LEMONADE"]},{"id":"WEAR","top":"WHAT TO","name":"WEAR","accent":"#B0A0FFFF","words":["BLACK","WHITE","NAVY","GREY","RED","GREEN","BEIGE","DENIM","PINK","YELLOW","PURPLE","BROWN","ORANGE"]},{"id":"MOVE","top":"HOW TO","name":"MOVE","accent":"#78E278FF","words":["WALK","RUN","YOGA","STRETCH","BIKE","SWIM","GYM","DANCE","HIKE","REST DAY"]},{"id":"WATCH","top":"WHAT TO","name":"WATCH","accent":"#FF6868FF","words":["COMEDY","DRAMA","ACTION","SCI-FI","HORROR","DOC FILM","ANIME","ROMANCE","THRILLER","MYSTERY","REWATCH"]},{"id":"GO","top":"WHERE TO","name":"GO","accent":"#FF70B8FF","words":["PARK","CAFE","MUSEUM","BEACH","BOOKSHOP","CINEMA","MARKET","LIBRARY","GALLERY","STAY HOME"]},{"id":"YESNO","top":"ASK ME","name":"YES/NO","accent":"#FFD696FF","words":["YES","NO","ASK AGAIN"]},{"id":"MINE","top":"FROM","name":"MY LIST","accent":"#FFCA50FF","words":[]}],"room":52,"wear":["BEIGE","BLACK","BROWN","DENIM","GREEN","GREY","NAVY","ORANGE","PINK","PURPLE","RED","WHITE","YELLOW"],"hue":{"EAT":{"PIZZA":["#FF4756FF","#FF243647","#BF3540FF"],"SUSHI":["#FF9176FF","#FF7C5C47","#BF6D58FF"],"TACOS":["#FFCE7CFF","#FFAD2447","#BF9A5DFF"],"RAMEN":["#FFBE7CFF","#FF932447","#BF8E5DFF"],"BURGER":["#FFB185FF","#FF7D3447","#BF8564FF"],"SALAD":["#89FFC6FF","#24FF9547","#67BF94FF"],"CURRY":["#FFCF7CFF","#FFAF2447","#BF9B5DFF"],"PASTA":["#FF7147FF","#FF562447","#BF5535FF"],"PHO":["#89FFE7FF","#24FFD347","#67BFADFF"],"BBQ":["#FF6847FF","#FF4B2447","#BF4E35FF"],"DUMPLINGS":["#FFF6E2FF","#FFF6E247","#BFB8AAFF"],"SANDWICH":["#FFC48DFF","#FF9C4147","#BF936AFF"],"NOODLES":["#FFDA7CFF","#FFC12447","#BFA45DFF"],"STEAK":["#FF5050FF","#FF2F2F47","#BF3C3CFF"]},"DRINK":{"COFFEE":["#FFCB9EFF","#FFA95D47","#BF9876FF"],"TEA":["#FFB97CFF","#FF8B2447","#BF8B5DFF"],"WATER":["#70BCFFFF","#32A0FF47","#548DBFFF"],"JUICE":["#FFBB7CFF","#FF8E2447","#BF8C5DFF"],"SODA":["#FF475FFF","#FF244047","#BF3547FF"],"SMOOTHIE":["#FF75B1FF","#FF449547","#BF5885FF"],"BOBA":["#D09DFFFF","#BC73FF47","#9C76BFFF"],"BEER":["#FFD37CFF","#FFB62447","#BF9E5DFF"],"WINE":["#FF5D8CFF","#FF246347","#BF4669FF"],"COCOA":["#FFC9ACFF","#FFA57547","#BF9781FF"],"MATCHA":["#ABFF89FF","#63FF2447","#80BF67FF"],"LEMONADE":["#FFF596FF","#FFEB2447","#BFB870FF"]},"WEAR":{"BLACK":["#CED2DEFF","#CED2DE47","#9A9EA6FF"],"WHITE":["#FFFFFFFF","#FFFFFF47","#BFBFBFFF"],"NAVY":["#6D85FFFF","#2F51FF47","#5264BFFF"],"GREY":["#B0B4C2FF","#B0B4C247","#848792FF"],"RED":["#FF4752FF","#FF243147","#BF353EFF"],"GREEN":["#89FFC8FF","#24FF9A47","#67BF96FF"],"BEIGE":["#FFE2B8FF","#FFE2B847","#BFAA8AFF"],"DENIM":["#88B6FFFF","#5597FF47","#6688BFFF"],"PINK":["#FF97C5FF","#FF73B147","#BF7194FF"],"YELLOW":["#FFEE96FF","#FFDC2447","#BFB270FF"],"PURPLE":["#BD79FFFF","#A140FF47","#8E5BBFFF"],"BROWN":["#FFCA9FFF","#FFA75F47","#BF9877FF"],"ORANGE":["#FFBB7CFF","#FF8E2447","#BF8C5DFF"]},"MOVE":{"WALK":["#80BCFFFF","#4AA0FF47","#608DBFFF"],"RUN":["#FF6547FF","#FF482447","#BF4C35FF"],"YOGA":["#CD9DFFFF","#B773FF47","#9A76BFFF"],"STRETCH":["#7CFFFFFF","#24FFFF47","#5DBFBFFF"],"BIKE":["#6694FFFF","#2466FF47","#4C6FBFFF"],"SWIM":["#7CE3FFFF","#24D1FF47","#5DAABFFF"],"GYM":["#9DB6FFFF","#7396FF47","#7688BFFF"],"DANCE":["#FF5EC7FF","#FF26B347","#BF4695FF"],"HIKE":["#FFD4A4FF","#FFB86747","#BF9F7BFF"],"REST DAY":["#908CFFFF","#605AFF47","#6C69BFFF"]},"WATCH":{"COMEDY":["#FFDA7CFF","#FFC22447","#BFA45DFF"],"DRAMA":["#FF5F97FF","#FF277347","#BF4771FF"],"ACTION":["#FFA07CFF","#FF602447","#BF785DFF"],"SCI-FI":["#7CE0FFFF","#24CCFF47","#5DA8BFFF"],"HORROR":["#FF4747FF","#FF242447","#BF3535FF"],"DOC FILM":["#FFDB9EFF","#FFC35D47","#BFA476FF"],"ANIME":["#FF80D3FF","#FF54C447","#BF609EFF"],"ROMANCE":["#FF6C96FF","#FF397147","#BF5170FF"],"THRILLER":["#87A9FFFF","#5384FF47","#657FBFFF"],"MYSTERY":["#B875FFFF","#993AFF47","#8A58BFFF"],"REWATCH":["#7CFFFBFF","#24FFF947","#5DBFBCFF"]},"GO":{"PARK":["#89FFC6FF","#24FF9647","#67BF94FF"],"CAFE":["#FFC69AFF","#FFA05647","#BF9474FF"],"MUSEUM":["#9DB6FFFF","#7396FF47","#7688BFFF"],"BEACH":["#7CDDFFFF","#24C6FF47","#5DA6BFFF"],"BOOKSHOP":["#FF5F64FF","#FF404747","#BF474BFF"],"CINEMA":["#FF475FFF","#FF244047","#BF3547FF"],"MARKET":["#FFB07CFF","#FF7B2447","#BF845DFF"],"LIBRARY":["#7B96FFFF","#4369FF47","#5C70BFFF"],"GALLERY":["#FF6CD0FF","#FF38C047","#BF519CFF"],"STAY HOME":["#FFC688FF","#FFA03847","#BF9466FF"]},"YESNO":{"YES":["#89FFD8FF","#24FFB647","#67BFA2FF"],"NO":["#FF474BFF","#FF242947","#BF3538FF"],"ASK AGAIN":["#FFC97CFF","#FFA52447","#BF975DFF"]}},"mine_hue":[["#FF5A67FF","#FF3A4A47","#BF444DFF"],["#FFBB7CFF","#FF8E2447","#BF8C5DFF"],["#FF6CAFFF","#FF399347","#BF5183FF"],["#BD79FFFF","#A140FF47","#8E5BBFFF"],["#8CAFFFFF","#5B8DFF47","#6983BFFF"],["#7CDDFFFF","#24C6FF47","#5DA6BFFF"],["#7CFFFBFF","#24FFF947","#5DBFBCFF"],["#89FFC8FF","#24FF9A47","#67BF96FF"],["#FFB185FF","#FF7D3447","#BF8564FF"],["#FFCE7CFF","#FFAD2447","#BF9A5DFF"]],"bloom_at":[[1,0],[-1,0],[0,1],[0,-1]],"roll":150,"splash":1500,"guide":5,"reel":{"pitch":12,"brake":450,"from":-8.4,"t":746,"p":3.6,"over":3.0,"settle":420,"vhand":55.0,"below":{"EAT":"BURGER","DRINK":"SODA","WEAR":"RED","MOVE":"BIKE","WATCH":"HORROR","GO":"BOOKSHOP","YESNO":"NO"}},"cue":"#80786EFF","halo":{"ACTION":0,"ANIME":1,"ASK AGAIN":2,"BBQ":3,"BEACH":4,"BEER":5,"BEIGE":6,"BIKE":7,"BLACK":8,"BOBA":9,"BOOKSHOP":10,"BROWN":11,"BURGER":12,"CAFE":13,"CINEMA":14,"COCOA":15,"COFFEE":16,"COMEDY":17,"CURRY":18,"DANCE":19,"DENIM":20,"DOC FILM":21,"DRAMA":22,"DUMPLINGS":23,"GALLERY":24,"GREEN":25,"GREY":26,"GYM":27,"HIKE":28,"HORROR":29,"JUICE":30,"LEMONADE":31,"LIBRARY":32,"MARKET":33,"MATCHA":34,"MUSEUM":35,"MYSTERY":36,"NAVY":37,"NO":38,"NOODLES":39,"ORANGE":40,"PARK":41,"PASTA":42,"PHO":43,"PINK":44,"PIZZA":45,"PURPLE":46,"RAMEN":47,"RED":48,"REST DAY":49,"REWATCH":50,"ROMANCE":51,"RUN":52,"SALAD":53,"SANDWICH":54,"SCI-FI":55,"SMOOTHIE":56,"SODA":57,"STAY HOME":58,"STEAK":59,"STRETCH":60,"SUSHI":61,"SWIM":62,"TACOS":63,"TEA":64,"THRILLER":65,"WALK":66,"WATER":67,"WHITE":68,"WINE":69,"YELLOW":70,"YES":71,"YOGA":72},"glint":850,"small":{"A":4,"B":4,"C":4,"D":4,"E":4,"F":4,"G":4,"H":4,"I":1,"J":3,"K":4,"L":3,"M":5,"N":4,"O":4,"P":4,"Q":4,"R":4,"S":4,"T":3,"U":4,"V":3,"W":5,"X":3,"Y":3,"Z":3,"a":3,"b":3,"c":3,"d":3,"e":3,"f":2,"g":3,"h":3,"i":1,"j":2,"k":3,"l":1,"m":5,"n":3,"o":3,"p":3,"q":3,"r":2,"s":3,"t":2,"u":3,"v":3,"w":5,"x":3,"y":3,"z":3,"0":3,"1":2,"2":3,"3":3,"4":3,"5":3,"6":3,"7":3,"8":3,"9":3,",":1,":":1,".":1,"%":4,"/":2,"-":2,"+":3," ":1},"smallGap":1,"bold":{"A":6,"B":6,"C":6,"D":6,"E":5,"F":5,"G":6,"H":6,"I":4,"J":5,"K":6,"L":5,"M":9,"N":7,"O":6,"P":6,"Q":6,"R":6,"S":6,"T":6,"U":6,"V":7,"W":10,"X":6,"Y":6,"Z":6,"0":6,"1":6,"2":6,"3":6,"4":6,"5":6,"6":6,"7":6,"8":6,"9":6,"+":6,"-":3,"!":2},"xl":{"A":7,"B":7,"C":7,"D":7,"E":6,"F":6,"G":7,"H":7,"I":4,"J":6,"K":7,"L":6,"M":8,"N":7,"O":7,"P":7,"Q":7,"R":7,"S":7,"T":6,"U":7,"V":8,"W":8,"X":7,"Y":7,"Z":6,"0":7,"1":4,"2":7,"3":7,"4":7,"5":7,"6":7,"7":7,"8":7,"9":7,"+":6,"-":3,"!":2},"normal":{"A":5,"B":5,"C":5,"D":5,"E":5,"F":5,"G":5,"H":5,"I":3,"J":4,"K":5,"L":4,"M":7,"N":5,"O":5,"P":5,"Q":5,"R":5,"S":5,"T":5,"U":5,"V":5,"W":7,"X":5,"Y":5,"Z":5,"0":5,"1":5,"2":5,"3":5,"4":5,"5":5,"6":5,"7":5,"8":5,"9":5,"+":5,"-":3,"!":1}};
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
const BLACK = "#000000FF";
const BLOOMS = D.bloom_at.map((d, i) => "p_b" + i);
const HALOS = ["p_hl", "p_hm"];
let hl = 0;                         // HALOS[hl]: the id of the halo on show
const DX = 16, MID = 44;            // the drum's left column; the column words are centred on
const FILE = "/ext/data/pick.json";
const R = D.reel;                   // the drum's motion (picklib.py): pitch, brake (ms), from, t (ms), p, over, settle (ms)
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
const MINE_ACCENT = D.cats.filter((c) => c.id === "MINE")[0].accent;
function cardEls() {                // the card that says so, for a moment: on the drum, like a title
return [rect("p_bg", 0, 0, 72, 16, BLACK, 0), film("p_rm", "rim_mine", DX, 0, 6), film("p_ic", "i_mine", 1, 1, 2),
small("p_t1", "START OVER", MID, -1, D.cue, "top_mid"), text("p_t2", "CLEARED", "bold", MID, 4, MINE_ACCENT, "top_mid", 4)];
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
function faded(el, op) {            // an element a little see-through (op < 100), or as it is
if (op < 100) el.opacity = op;
return el;
}
const low = () => cats[at].id.toLowerCase();
const rims = (op) => faded(film("p_rm", "rim_" + low(), DX, 0, 6), op === undefined ? 100 : op);
const shade = (op) => faded(film("p_sh", "shade", DX, 0, 5), op === undefined ? 100 : op);
const reel = () => {                // the blur: the list's own words at full speed (a film the bar loops by itself)
const el = film("p_f", "reel_" + low(), DX, 0, 3, true);
el.section = "loop";
return el;
};
const CUE6 = D.cue.slice(0, 7);                                    // (an XPM colour has no alpha)
const nameFont = (n) => (fontWidth(n, D.bold, 6) <= 40 ? "bold" : "normal");
const nameW = (n) => (nameFont(n) === "bold" ? fontWidth(n, D.bold, 6) : fontWidth(n, D.normal, 5));
const nameEl = (id, c, dy) => text(id, c.name, nameFont(c.name), MID, 4 + dy, c.accent, "top_mid", 4);
const title2 = (dy) => nameEl("p_t2", cats[at], dy);
const title1 = () => small("p_t1", "GUIDE", 55, -2, D.cue, "top_mid");                     // rows 0-4, columns 44-64
const xpm = (id, x, y, data) => ({ id: id, type: "xpmbitmap", x: x, y: y, align: "top_left", timeout: STILL, data: data, z_index: 7 });
const ARROW = (rows) => "! XPM2\n3 5 2 1\n. c none\na c " + CUE6 + "\n" + rows.join("\n");
const LEFT = ARROW(["..a", ".aa", "aaa", ".aa", "..a"]), RIGHT = ARROW(["a..", "aa.", "aaa", "aa.", "a.."]);
const PRESS = "! XPM2\n5 5 2 1\n. c none\na c " + CUE6 + "\naaaaa\n.aaa.\n..a..\n.....\naaaaa";
function cues() {
const n = cats[at].name, w = nameW(n), x0 = MID - Math.ceil(w / 2);
const gap = Math.max(2, Math.min(4, x0 - 22, 66 - (x0 + w)));
const t1 = title1();
t1.z_index = 7;
const sm = film("p_sm", "start", 32, 0, 7, true);
return [xpm("p_al", x0 - 3 - gap, 7, LEFT), xpm("p_ar", x0 + w + gap, 7, RIGHT), t1, sm, xpm("p_ga", 66, 0, PRESS)];
}
function icon(dy, word) {           // the list's icon; for an answer of WEAR, a shirt of that colour
const name = word && cats[at].id === "WEAR" && D.wear.indexOf(word) >= 0 ? "w_" + word.toLowerCase() : "i_" + cats[at].id.toLowerCase();
return film("p_ic", name, 1, 1 + dy, 2);
}
function hueOf(w, n) {
const own = D.hue[cats[at].id];
if (own && own[w]) return own[w][n];
for (const id in D.hue) if (D.hue[id][w]) return D.hue[id][w][n];
let k = 0;
for (let i = 0; i < w.length; i++) k += w.charCodeAt(i) * (i + 1);
return D.mine_hue[k % D.mine_hue.length][n];
}
function onDrum(id, w, dy) {
const f = fit(w), y = f[1] + Math.round(dy);
const el = text(id, w, f[0], MID, y, hueOf(w, 0), "top_mid", 4);
return y < -12 || y > 16 ? away(el) : el;
}
const answer = (w, dy) => onDrum("p_res", w, dy);
function answerEls(w, dy, op) {
const f = fit(w), els = [];
if (D.halo[w] !== undefined) return [faded(film(HALOS[hl], "h" + D.halo[w], DX, dy - 2, 3), op === undefined ? 100 : op), answer(w, dy)];
for (let i = 0; i < BLOOMS.length; i++) {
els.push(text(BLOOMS[i], w, f[0], MID + D.bloom_at[i][0], f[1] + dy + D.bloom_at[i][1], hueOf(w, 1), "top_mid", 3));
}
els.push(answer(w, dy));
return els;
}
function pageEls() {
const els = [rect("p_bg", 0, 0, 72, 16, BLACK, 0), icon(0, res)];
if (res === null) els.push(rims(), shade(), title2(0), ...cues());
else els.push(away(rims()), away(shade()), ...answerEls(res, 0));
els.push(away(reel()));
for (let k = 0; k < 2; k++) {
const id = cats[(at + (k ? cats.length - 1 : 1)) % cats.length].id.toLowerCase();
els.push(away(film("p_q" + k, "rim_" + id, DX, 0, 1)), away(film("p_q" + (k + 2), "i_" + id, 1, 1, 1)));
}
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
function beside(pick) {
const L = cats[at].words, i = L.indexOf(pick), n = L.length;
if (n < 2) return [pick, pick];
const film = R.below && R.below[cats[at].id];
const below = film && film !== pick ? film : i < 0 ? L[1] : L[(i - 1 + n) % n];
let above = i < 0 ? L[0] : L[(i + 1) % n];
for (let k = 1; k < n && (above === pick || above === below) && n > 2; k++) above = L[((i < 0 ? 0 : i) + 1 + k) % n];
return [above, below];
}
const LOOSE = () => ["p_t1", "p_t2", "p_al", "p_ar", "p_sm", "p_ga", "p_res", "p_w0", "p_w2", "p_gl"].concat(HALOS, BLOOMS);
function handAt(s) {
if (s < R.t) return R.from + (R.over - R.from) * (1 - Math.pow(1 - s / R.t, R.p));
const u = (s - R.t) / 1000;
return s - R.t >= R.settle ? 0 : R.over * Math.exp(-u / 0.11) * Math.cos(2 * Math.PI * u / 0.26);
}
function stopAt(s) {
const u = s / 1000, tau = 0.05, d0 = R.pitch + R.from, v0 = R.vhand;
return Math.exp(-u / tau) * (d0 + (v0 + d0 / tau) * u);
}
const STOP_MS = 420;
async function spin() {
const c = cats[at], pick = choose(), side = beside(pick);
const onFilm = c.id !== "MINE" && R.below && R.below[c.id] === pick;    // the answer is the film's middle word
last[c.id] = pick;
save();
const on = res;
const was = (dy) => (on === null ? [title2(dy)] : answerEls(on, dy));
await put(was(-2).concat([rims(), shade(), icon(0, null)], clear(["p_t1", "p_al", "p_ar", "p_sm", "p_ga", "p_gl"])));
await sleep(60);
await put(was(4));
await sleep(40);
await put([reel()].concat(clear(LOOSE())));
const tr = Date.now();
const glows = D.halo[pick] !== undefined;
if (glows) {
const g = film("p_gl", "g" + D.halo[pick], OFF, -2, 6);
g.section = "end";
await put([away(film(HALOS[1 - hl], "h" + D.halo[pick], DX, -2, 3)), g]);
}
await until(tr + 750);
if (stopped) return;
const brake = reel();
brake.section = "brake";
brake.loop = false;
await put([brake]);
await until(tr + 750 + R.brake);
if (stopped) return;
res = pick;
hl = 1 - hl;                                     // (the halo read while the reel blurred)
const h0 = Date.now();
let first = true, sent = "", dipped = false;
for (;;) {
const s = Date.now() - h0, end = s >= (onFilm ? STOP_MS : R.t + R.settle);
const dy = end ? 0 : onFilm ? stopAt(s) : handAt(s);
const els = [answer(pick, dy), onDrum("p_w0", side[0], onFilm ? -99 : dy - R.pitch), onDrum("p_w2", side[1], dy + R.pitch)];
const dip = onFilm ? s < 110 : s >= R.t - 40 && s < R.t + 110;
if (dip !== dipped) {
els.push(icon(dip ? 1 : 0, null));
dipped = dip;
}
if (first) els.push(...clear(["p_f"]));
const key = JSON.stringify(els);
if (key !== sent) await put(els);
sent = key;
first = false;
if (end || stopped) break;
await sleep(8);
}
if (stopped) return;
const t0 = Date.now();
const gl = glows ? [film("p_gl", "g" + D.halo[pick], DX, -2, 6)] : [];
await put(answerEls(pick, 0, 40).concat([shade(60), rims(60)], clear(["p_w0", "p_w2"]), gl));
await until(t0 + 120);
await put(answerEls(pick, 0, 75).concat([shade(25), rims(25)]));
await until(t0 + 240);
await put(answerEls(pick, 0).concat([icon(0, pick)], clear(["p_sh", "p_rm"])));
ctl.turn = 0;                                    // what was pressed while the reel ran is not a press on the answer
ctl.ok = ctl.start = false;
await nap(Math.max(700, (glows ? D.glint : 0) + 100 - (Date.now() - t0)));       // the light plays out (a press cuts it short)
}
async function turnTo(n) {
const from = cats[at];
const was = res, wasFont = res === null ? null : fit(res), wasHue = res === null ? null : hueOf(res, 0);
const out = (dy) => (was === null ? nameEl("p_w0", from, dy) : text("p_w0", was, wasFont[0], MID, wasFont[1] + dy, wasHue, "top_mid", 4));
at = (((at + n) % cats.length) + cats.length) % cats.length;
res = null;
dirty = true;
if (ctl.turn) return;
const d = n > 0 ? 1 : -1;
const steps = [[5, 0], [9, 0], [11, 0], [12, 1], [12, 0]];      // [rows rolled, rows past], at about 60 ms a step
await put(clear(["p_t1", "p_al", "p_ar", "p_sm", "p_ga", "p_res", "p_w0", "p_w2", "p_gl"].concat(HALOS, BLOOMS))
.concat([rims(), shade(), icon(0, null), out(0), title2(-12 * d)]));
for (let i = 0; i < steps.length; i++) {
const r = steps[i][0] * d, past = steps[i][1] * d;
const els = [out(r), title2(r - 12 * d + past)];
await put(els);
if (ctl.turn) break;
await sleep(14);
}
await put(clear(["p_w0"]));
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
if (k.turn) {                                    // (a press that came with the turn is not lost: it is taken next,
await turnTo(k.turn);                          // on the list the knob has come to)
if (k.start) ctl.start = true;
if (k.ok) ctl.ok = true;
return;
}
if (k.ok && res === null) return guide("");      // on the main screen OK opens the guide; closing it leads back here
if (k.start || k.ok) return spin();              // Start spins; on an answer OK spins again too
if (dirty) save();
}
const IDLE = 5000;                  // the page at rest looks at the settings again this often (nothing is drawn for that)
onBack = () => bookBack();          // Back leaves the app - but in the guide it is a page back (on its first page it leaves)
async function opening(under) {
await draw("page", [rect("p_bg", 0, 0, 72, 16, BLACK, 0), rims(), shade(), reel(), icon(0, null)]);
if (under) await wipe(["zz_sp"]);
await sleep(600);
const t0 = Date.now();
await put([title2(-9), away(reel())]);           // (the cues come with the page, still)
await until(t0 + 60);
await put([title2(-3)]);
await until(t0 + 120);
await put([title2(2)]);
await until(t0 + 185);
await put([title2(-1)]);
await until(t0 + 250);
await put([title2(0)]);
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
