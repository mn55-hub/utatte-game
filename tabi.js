// 入試の星めぐり：旅（主人公と相棒の絵、装備と素材、影とのバトルの場面）
// 絵は e/*.webp、重ねる場所は enomap.js（どちらも 絵の道具/つくる.py で作る）

// ---------- 素材と装備 ----------
const LAND = ['ko', 'su', 'ei', 'ri', 'sh'], MATN = { ko: '竹の紙', su: '歯車', ei: '貝がら', ri: '水晶', sh: '古いコイン' };
const OLN = 'stroke="#2a1408" stroke-width="1.700" stroke-linejoin="round" stroke-linecap="round"';
const MATD = { // 素材の小さな絵（-12 -12 24 24）
  ko: `<path d="M-8-8Q0-10.500 8-8V8Q0 5.500-8 8Z" fill="#f3e7c4" ${OLN}/><path d="M-8-8Q-10.500 0-8 8M8-8Q10.500 0 8 8" fill="none" stroke="#7fae4a" stroke-width="3"/><path d="M-4-3.500H4M-4 0H4M-4 3.500H2" stroke="#8a7a50" stroke-width="1.400" stroke-linecap="round"/>`,
  su: `<g fill="#d9a441" ${OLN}>${[0, 45, 90, 135].map(a => `<rect x="-2.600" y="-11" width="5.200" height="22" rx="1" transform="rotate(${a})"/>`).join('')}</g><circle r="7.300" fill="#d9a441"/><circle r="3.200" fill="#5d3a17" ${OLN}/>`,
  ei: `<path d="M0 9.500C-5 9-11 3-10-3C-9-9-4-10 0-10C4-10 9-9 10-3C11 3 5 9 0 9.500Z" fill="#ff9f8e" ${OLN}/><path d="M0 8V-8M-1.500 8L-6.500-5M1.500 8L6.500-5" stroke="#a84a3f" stroke-width="1.300" stroke-linecap="round"/>`,
  ri: `<path d="M0-11L7-4 5 9H-5L-7-4Z" fill="#6fdcc8" ${OLN}/><path d="M0-11L-2-3 0 9 3-3ZM-7-4L-2-3 3-3 7-4" fill="none" stroke="#e9fffa" stroke-width="1.200" stroke-linejoin="round"/>`,
  sh: `<circle r="10" fill="#e8b64c" ${OLN}/><circle r="7" fill="none" stroke="#a8741c" stroke-width="1.300"/><rect x="-2.600" y="-2.600" width="5.200" height="5.200" fill="#5d3a17"/>` };
const matI = k => `<svg class="mi" viewBox="-12.500 -12.500 25 25" aria-hidden="true">${MATD[k]}</svg>`;
// 装備：sw＝主人公の剣、ta＝犬のたて、la＝猫のランタン。i＝土地の順（5＝なかよし度30日の、おとも専用）。3段階まで強くできる
const GT = { sw: ['剣', 'ペンの剣'], ta: ['たて', '犬のたて'], la: ['ランタン', '猫のランタン'] }, GC = ['#c4ec72', '#ffc65a', '#ffa294', '#86f2de', '#ffe38c', '#a9b8ff'];
const GEAR = Object.keys(GT).flatMap(t => ['竹', '歯車', '貝', '水晶', '王', '星空'].slice(0, t === 'sw' ? 5 : 6).map((n, i) => ({ id: t + i, t, i, n: `${n}の${GT[t][0]}` }))), GR = Object.fromEntries(GEAR.map(g => [g.id, g]));
const COST = [[3, 8, 14, 22, 32], [8, 12, 18, 26, 36], [14, 18, 24, 32, 42]], TO = { sw: 0, ta: 1, la: 2 };
// 作り方：その土地の素材が半分、のこりは ほかの2つの土地の素材（苦手な教科にも行きたくなるように）
function recipe(g, lv) { // lv＝これから何段階めにするか（1〜3）
  if (g.i > 4 || lv > 3) return null; const c = COST[lv - 1][g.i], m = Math.floor(c / 2), r = c - m, a = (g.i + 1 + TO[g.t]) % 5, b = [2, 3, 4, 1].map(d => (g.i + d + TO[g.t]) % 5).find(x => x !== g.i && x !== a);
  return [[LAND[g.i], m], [LAND[a === g.i ? (g.i + 4) % 5 : a], Math.ceil(r / 2)], [LAND[b], Math.floor(r / 2)]].filter(x => x[1]);
}
const NKD = [[3, '相棒の装備を作れる'], [7, '3回つづけて正解すると、いっしょに技を出す'], [14, '星のかざりをつけられる'], [30, '相棒だけの特別な装備']]; // なかよし度（いっしょに勉強した日の合計）

// ---------- 絵 ----------
const FX = { l_i: 173, l_a: 205, l_w: 222, r_i: 183, r_a: 215, r_w: 158, d_i: 165, d_a: 190, d_w: 235, c_i: 215, c_a: 190, c_w: 235, d_x: 165, c_x: 215 }; // 足もとのまん中
const CHA = { d_i: [172, 92], d_a: [246, 104], d_w: [252, 122], c_i: [243, 104], c_a: [228, 74], c_w: [226, 133] }; // 星のかざりの場所
for (const k in SPM) Object.assign(EM[k], SPM[k]); // スペシャル武器を重ねる場所（spmap.js）
const SPW = /^sp\d+$/, gkey = g => g ? GR[g] ? 'g' + GR[g].i : SPW.test(g) ? g : '' : ''; // 重ねる絵の名前（剣・たて・ランタンは g0〜、スペシャル武器は sp1〜）
for (const k in EM) if ('lr'.includes(k[0]) && EM[k].c_aka) EM[k].c_aurora = EM[k].c_aka; // 限定の色（オーロラ）の絵は、赤の絵と同じ場所に重ねる
const eim = (f, r) => `<image href="e/${f}.webp" x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}"/>`;
const spark = (x, y, r, i) => `<g transform="translate(${x} ${y})"><path class="tw" style="animation-delay:${-i * .45}s" d="M0-${r}L${r * .24}-${r * .24} ${r} 0 ${r * .24} ${r * .24} 0 ${r}-${r * .24} ${r * .24}-${r} 0-${r * .24}-${r * .24}Z" fill="#fff"/></g>`;
// 1人ぶんの絵。k＝人とポーズ（l_i など）、g＝装備（スペシャル武器は sp1〜）、lv＝その段階、c＝布の色、ch＝星のかざり
function body(k, g, lv, c, ch) {
  const e = EM[k], gk = gkey(g), gi = gk && e[gk], sp = gi && !GR[g], o = gi && [gi[0] + gi[2] / 2, gi[1] + gi[3] / 2, Math.max(gi[2], gi[3])];
  return (gi && e.n ? eim(k + '_n', e.n) : eim(k, e.b)) + (c && e['c_' + c] ? eim(`${k}_${c}`, e['c_' + c]) : '') + (gi ? (lv > 1 ? `<circle cx="${o[0]}" cy="${o[1]}" r="${o[2] * (sp ? .5 : lv > 2 ? .95 : .75)}" fill="url(#gl${sp ? 4 : GR[g].i})"${sp ? ' opacity=".6"' : ''}/>` : '') + eim(`${k}_${gk}`, gi) + (lv > 2 ? spark(gi[0] + gi[2] * .9, gi[1] + 4, 20, 0) + spark(gi[0] + 2, gi[1] + gi[3] * .42, 14, 1) + spark(gi[0] + gi[2] * .8, gi[1] + gi[3] * .86, 12, 2) : '') : '')
    + (ch && CHA[k] ? `<path d="${STAR(25, .52)}" transform="translate(${CHA[k][0] + PD} ${CHA[k][1] + PD})" fill="#f2b75d" stroke="#2a1408" stroke-width="7" stroke-linejoin="round"/>` : '');
}
// x＝まん中、b＝足もと、h＝立っているときの高さ（ポーズが変わっても、体の大きさは同じ）
const put = (k, x, b, h, d) => { const z = h / 460; return `<g transform="translate(${x} ${b}) scale(${z.toFixed(4)}) translate(${-(FX[k] + PD)} ${-(EM[k].s[1] + PD)})">${d}</g>`; };
const who = w => w.hero === 'h_r' ? 'r' : 'l', dyeOf = (w, t) => IT[w[t]]?.col2;
// 主人公（w.look＝'chibi' のときは、着せかえできる ちび宇宙飛行士）。p＝ i かまえ・a こうげき・w 決めポーズ
const heroS = (w, p, x, b, h) => w.look === 'chibi' ? `<g transform="translate(${x} ${b - h * .4}) scale(${(h / 168).toFixed(3)})">${hero(w, p !== 'i')}</g>` : put(`${who(w)}_${p}`, x, b, h, body(`${who(w)}_${p}`, w.sp || w.sw, w.sp ? 3 : w.lv?.[w.sw], dyeOf(w, 'muf')));
const palS1 = (w, p, x, b, h) => { const d = w.pal === 'p_dog' ? 'd' : w.pal === 'p_cat' ? 'c' : ''; if (!d) return ''; const g = d === 'd' ? w.ta : w.la; return put(`${d}_${p}`, x, b, h, p === 'x' ? eim(`${d}_x`, EM[`${d}_x`].b) : body(`${d}_${p}`, g, GR[g]?.i === 5 ? 3 : w.lv?.[g], dyeOf(w, d === 'd' ? 'sca' : 'hod'), w.cha)); };
// 顔（四角い絵。y＝上のはし、h＝高さ）
const bust = (w, joy, x, y, h) => { const k = `${who(w)}_${joy ? 'j' : 'f'}`, e = EM[k], c = dyeOf(w, 'muf'), z = h / e.s[1]; return `<g transform="translate(${x - e.s[0] * z / 2} ${y}) scale(${z.toFixed(4)}) translate(${-PD} ${-PD})">${eim(k, e.b)}${c && e['c_' + c] ? eim(`${k}_${c}`, e['c_' + c]) : ''}</g>`; };
// 顔のアイコンと、となりの相棒。viewBox は −80 −88 160 160
const face = (w = {}, joy) => `${w.look === 'chibi' ? `<g transform="translate(${w.pal ? -14 : 0} 0)">${hero(w, joy)}</g>` : `<circle cy="-8" r="77" fill="url(#gnt)"/><g clip-path="url(#cf)">${bust(w, joy, w.pal ? -12 : -4, -80, 162)}</g><circle cy="-8" r="77" fill="none" stroke="#8f96e8" stroke-width="3"/>`}${palS1(w, 'i', w.look === 'chibi' ? 50 : 56, 72, w.look === 'chibi' ? 80 : 62)}`;
// ロケット（c＝色、w＝乗っている人）。よこ −66〜70、高さ −82〜42
const ship = (c, w) => `<g><path d="M-46 2Q-82 14-46 26Z" fill="#ff8a3d"/><path d="M-46 8Q-66 14-46 20Z" fill="#ffe08a"/>${w?.look === 'chibi' ? `<g transform="translate(4 -27) scale(.6)">${hero({ body: w.body, item: w.item })}</g>` : w?.hero ? bust(w, 0, 4, -84, 84) : ''}${HULLS(c)}</g>`;
// 影（s＝おなかの星の明るさ 0〜2）と、もどった星（s＝3）。x＝まん中、b＝足もと、h＝大きさ
const kagP = (k, s, x, b, h) => { const n = s > 2 ? 'h_' + k : 'k_' + k, e = EM[n].s, z = h / (s > 2 ? 400 : 450); return `<image href="e/${s > 2 ? n : n + s}.webp" x="${(x - e[0] * z / 2).toFixed(1)}" y="${(b - e[1] * z).toFixed(1)}" width="${(e[0] * z).toFixed(1)}" height="${(e[1] * z).toFixed(1)}"/>`; };
const stg = h => h > .67 ? 0 : h > .34 ? 1 : 2; // のこりの影の力（1〜0）→ おなかの星の明るさ
const seen = new Map(), pre = a => { for (const f of a) if (!seen.has(f)) { const i = new Image(); i.src = `e/${f}.webp`; seen.set(f, i); } }; // 先に読んでおく
function preW(w, ks) { const h = who(w), d = w.pal === 'p_cat' ? 'c' : 'd', g = [w.sp || w.sw, d === 'd' ? w.ta : w.la], c = [dyeOf(w, 'muf'), dyeOf(w, d === 'd' ? 'sca' : 'hod')];
  pre([h, d].flatMap((x, j) => ['i', 'a', 'w'].flatMap(p => { const k = `${x}_${p}`; const q = gkey(g[j]), on = q && EM[k][q]; return [on && EM[k].n ? k + '_n' : k, on && `${k}_${q}`, c[j] && `${k}_${c[j]}`].filter(Boolean); })).concat(ks.flatMap(k => [`k_${k}0`, `k_${k}1`, `k_${k}2`, `h_${k}`]))); }

// ---------- バトルの場面 ----------
const gnd = (x, w) => `<ellipse cx="${x}" cy="177" rx="${w}" ry="5.500" fill="#0d0f2b" opacity=".38"/>`;
const INK = { i_meteor: ['#bfe9ff', '#fff'], i_gold: ['#ffd24d', '#fff6c8'] }; // 剣の光
const tier = lv => lv >= 20 ? 3 : lv >= 10 ? 2 : lv >= 5 ? 1 : 0; // 剣の光の進化
// 剣の光：t＝進化の段階、x,y＝当たるところ
function slash(w, t, x, y) {
  const [c, i] = INK[w.ink] || [w.sw ? GC[GR[w.sw].i] : '#ffe08a', '#fff'], W = [7, 13, 14, 15][t], p = `M${x - 74} ${y + 40}Q${x + 6} ${y + 26} ${x + 58} ${y - 58}`, r = a => [...Array(9)].map((_, j) => { const q = j * 40 + a, d = 46 + j % 3 * 16; return `--dx:${(Math.cos(q / 57.3) * d).toFixed(0)}px;--dy:${(Math.sin(q / 57.3) * d).toFixed(0)}px`; });
  return `<g class="sl1"><path d="${p}" pathLength="1" stroke="${c}" stroke-width="${W}" opacity=".85"/><path d="${p}" pathLength="1" stroke="${i}" stroke-width="${W * .38}"/></g>${t > 0 ? `<g class="sl1 b"><path d="M${x - 58} ${y - 34}Q${x} ${y + 4} ${x + 66} ${y + 26}" pathLength="1" stroke="${c}" stroke-width="${W * .5}" opacity=".7"/></g>` : ''}
${t > 1 || w.ink === 'i_meteor' ? r(10).map((s, j) => `<g transform="translate(${x} ${y})"><path class="fly" style="${s}" d="${STAR(j % 2 ? 5 : 7.5)}" fill="${j % 3 ? c : '#fff'}"/></g>`).join('') : ''}${t > 2 ? `<g class="mtr"><path d="M${x + 6} ${y - 4}L${x - 120} ${y - 112}" stroke="url(#mtg)" stroke-width="12" stroke-linecap="round"/><path d="${STAR(15, .5)}" transform="translate(${x + 4} ${y - 6})" fill="#fff3bd"/></g>` : ''}`;
}
const mist = (x, y) => [[-46, -30], [-30, -56], [4, -64], [38, -50], [52, -16], [-54, 4], [30, -20]].map(([a, b], j) => `<g transform="translate(${x + a * .4} ${y + b * .4})"><circle class="fly m" style="--dx:${a}px;--dy:${b}px" r="${9 + j % 3 * 4}" fill="#43304a"/></g>`).join('');
// 場面を描く。k＝土地、h＝のこりの影の力、f＝今のできごと {ok, ng, s ひっさつ, c 連続, z もどった, n 光の数, duo 相棒もいっしょ, old 前の力, came 出てきた}、lit＝もう星にもどっている
function field(w, k, h, f = {}, lit, lv = 1, niji) {
  const X = 316, B = 178, H = 136, a = EM['k_' + k], z = H / 450, bx = X + (a.a[0] - .5) * a.s[0] * z, by = B - (1 - a.a[1]) * a.s[1] * z, hit = f.ok && !f.was, now = lit || f.z ? 3 : stg(h), was = hit ? (f.old === undefined ? now : stg(f.old)) : now, t = tier(lv), end = f.z || (lit && f.ok);
  return `<svg viewBox="0 0 400 190" aria-hidden="true" class="${hit ? 'atk' : ''}${f.s ? ' sp' : ''}${f.ng ? ' miss' : ''}${f.z ? ' back' : ''}${f.duo ? ' duo' : ''}">${gnd(66, 30)}${gnd(152, 38)}${gnd(X, 50)}
<g class="pi">${palS1(w, end ? 'w' : 'i', w.pal === 'p_cat' ? 70 : 62, 180, 84)}</g>
<g class="hi">${heroS(w, end ? 'w' : 'i', 150, B, 130)}</g>${hit ? `<g class="ha">${heroS(w, 'a', 152, B, 130)}</g>` : ''}${hit && f.duo ? `<g class="pa">${palS1(w, 'a', 62, 184, 80)}</g>` : ''}
${f.z ? `<g class="kg gone">${kagP(k, 2, X, B, H)}</g><g class="come">${kagP(k, 3, X, B, 116)}</g>` : now === 3 ? `<g class="kg st">${kagP(k, 3, X, B, 116)}</g>` : `<g class="kg${f.came ? ' came' : ''}">${kagP(k, now, X, B, H)}${hit && was !== now ? `<g class="fo">${kagP(k, was, X, B, H)}</g>` : ''}</g>`}
${hit ? `<g class="fx"><circle class="pul" cx="${bx.toFixed(0)}" cy="${by.toFixed(0)}" r="46" fill="url(#gl4)"/>${f.s ? `<path class="one" pathLength="1" d="${(p => 'M' + [0, 2, 4, 1, 3].map(j => p[j]).join('L') + 'Z')([...Array(5)].map((_, j) => `${(212 + 62 * Math.cos(j * 1.2566 - 1.5708)).toFixed(0)} ${(78 + 62 * Math.sin(j * 1.2566 - 1.5708)).toFixed(0)}`))}" fill="none" stroke="${niji ? 'url(#grb)' : '#ffe08a'}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>` : ''}<g class="hitg">${slash(w, t, bx - 4, by - 18)}${mist(bx, by - 26)}</g></g>` : ''}
${f.n ? `<text class="dm" x="${X}" y="34">光 +${f.n}</text>` : ''}</svg>`;
}
// おわりの場面。ks＝もどった星（土地の名前）、win＝もどせた、rest＝もどせなかったときの のこりの力
const finale = (w, ks, win, rest = 1) => { const n = ks.length, z = [0, 118, 92, 80, 72, 66][n], sp = n > 1 ? Math.min(62, 170 / (n - 1)) : 0;
  return `<svg viewBox="0 0 400 190" aria-hidden="true">${gnd(60, 30)}${gnd(142, 38)}<g>${palS1(w, win ? 'w' : 'i', w.pal === 'p_cat' ? 68 : 58, 180, 84)}</g><g>${heroS(w, win ? 'w' : 'i', 140, 178, 128)}</g>${ks.map((k, j) => { const x = n > 1 ? 218 + j * (n > 3 ? 37 : sp) : 306, y = n > 3 ? [178, 112, 178, 112, 178][j] : 178; return `${y > 170 ? gnd(x, z * .38) : ''}<g class="hop" style="animation-delay:${j * .18}s">${kagP(k, win ? 3 : stg(rest), x, y, win ? z : z * 1.1)}</g>`; }).join('')}</svg>`; };
