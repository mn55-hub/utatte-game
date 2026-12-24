// 入試の星めぐり：冒険（主人公の宇宙飛行士、着せかえ、ランク、炎、称号）
// ランク：マスタリー（とちゅうの問題1点、クリアした問題3点）がこの数になったら上がる
const RANK = [['三日月', 0], ['半月', 30], ['満月', 120], ['恒星', 360], ['銀河', 900]];
const DAYQ = 5; // この数だけ問題をやったら、1日ぶんの学習になる

// 炎の進化  [何日から, 名前, 外の色, 中の色, まん中の色, 大きさ]
const FIRE = [[1, 'はじまりの火', '#ff8a3d', '#ffc46b', '#fff1c4', .74], [7, '挑戦の炎', '#f5333f', '#ff8a3d', '#ffe08a', 1], [14, '成長の炎', '#2f7bff', '#6fc3ff', '#e3f6ff', 1], [30, '覚醒の炎', '#8b3dff', '#c58bff', '#f4e6ff', 1],
  [50, '英雄の炎', '#f0a500', '#ffd84d', '#fffbe0', 1.05], [100, '伝説の炎', 'url(#grb)', '#fff', '#fff', 1.1], [200, '星輝の炎', 'url(#gnt)', '#5a6bff', '#dfe4ff', 1.1], [365, '永遠の炎', 'url(#gpt)', '#fff', '#fff', 1.15]];
const stage = d => FIRE.filter(f => d >= f[0]).length - 1; // −1 は、まだ火がついていない
const FP = 'M2-29C7-15 21-7 20 9C19 21 10 27 0 27C-11 27-20 20-20 9C-20 0-13-5-12-15C-7-12-2-16 2-29Z', FI = 'M1-12C4-4 12 1 11 11C10 19 6 23 0 23C-7 23-11 18-11 11C-11 5-6 2-6-4C-3-3 0-5 1-12Z';
const STAR = (r, k = .46) => 'M' + [...Array(10)].map((_, i) => { const a = Math.PI * (i / 5 - .5), q = i % 2 ? r * k : r; return (q * Math.cos(a)).toFixed(1) + ' ' + (q * Math.sin(a)).toFixed(1); }).join('L') + 'Z';
function flame(d) { const n = stage(d), f = FIRE[n]; if (!f) return `<g opacity=".5"><path d="${FP}" fill="none" stroke="#8f96d6" stroke-width="2.500" stroke-dasharray="5 4"/></g>`;
  return `${n > 4 ? `<circle cy="3" r="30" fill="${n === 6 ? '#8b7bff' : '#fff'}" opacity=".16"/>` : ''}<g transform="translate(0 ${(1 - f[5]) * 24}) scale(${f[5]})"><path d="${FP}" fill="${f[2]}"/><path d="${FI}" fill="${f[3]}" opacity="${n === 5 ? .75 : .95}"/><path d="M0 4C3 9 6 11 5 16C4 20 2 22 0 22C-3 22-5 19-5 16C-5 12-2 10 0 4Z" fill="${f[4]}"/>${n === 6 ? `<g fill="#fff"><path d="${STAR(3.5)}" transform="translate(-13 8)"/><path d="${STAR(3)}" transform="translate(14 4)"/><path d="${STAR(2.5)}" transform="translate(2 -18)"/></g>` : ''}${n === 7 ? `<path d="${STAR(5)}" transform="translate(15 -18)" fill="#fff"/><path d="${STAR(3.5)}" transform="translate(-18 -14)" fill="#fff"/>` : ''}</g>`; }
const CROWN = '<path d="M-20 14L-23-11-10 0 0-18 10 0 23-11 20 14Z" fill="#ffd166" stroke="#c98a00" stroke-width="2" stroke-linejoin="round"/><circle cy="5" r="4" fill="#f5333f"/><circle cx="-12" cy="7" r="2.800" fill="#2f7bff"/><circle cx="12" cy="7" r="2.800" fill="#2f7bff"/>';
const GEM = '<path d="M-12-16H12L23-3 0 22-23-3Z" fill="#6fe3ff"/><path d="M-12-16L-7-3 0-16 7-3 12-16M-23-3H23M-7-3L0 22 7-3" fill="none" stroke="#fff" stroke-width="1.800" stroke-linejoin="round"/>';
const CRY = '<path d="M0-22L13-6 8 20H-8L-13-6Z" fill="#8ff0d0"/><path d="M0-22L-3-5 0 20 4-5ZM-13-6L-3-5 4-5 13-6" fill="none" stroke="#fff" stroke-width="1.600" stroke-linejoin="round"/>';

// つづけるごほうび  [連続の日数, 中身, レア度, もらえるもの（まだ無いものは空）]
const REW = [[3, 'コイン100枚', 'N', 'coin'], [7, '流れ星のつえ', 'R', 'k_wand'], [10, '2ひきめの相棒', 'R', 'pal'], [14, '流星の宇宙服', 'SR', 'k_comet'], [21, '流れ星の光（剣の光）', 'SR', 'i_meteor'], [25, 'コイン300枚', 'SR', 'coin'], [30, '夜空のマントと称号', 'SSR', 'k_night'], [40, '夜空のマフラー', 'SR', 'm_yoru'], [50, '金の光（剣の光）', 'SSR', 'i_gold'], [75, 'ひっさつわざの虹の光', 'UR', 'niji'],
  [100, '伝説の衣装とオーラ', 'LEGEND', ''], [150, '相棒の進化', 'LEGEND', ''], [200, 'かくしエリア', 'LEGEND', ''], [365, '最高位の衣装と称号', 'MYTHIC', '']];
// 称号  [印, 条件, 名前, まだ取れないとき 1]
const TITLE = [['s7', '7日連続で学習', '習慣の芽生え'], ['s30', '30日連続で学習', '継続の冒険者'], ['s100', '100日連続で学習', '不屈の英雄'], ['s365', '365日連続で学習', '時を超えし者'], ['ex', '入試の前の30日のうち20日学習', '星をつかむ者'],
  ['c1000', '累計1,000問正解', '知識の探求者'], ['c10000', '累計10,000問正解', '万象の賢者'], ['w100', 'まちがえた問題100問を克服', '逆境の覇者'], ['all', '全単元マスター', '知識の支配者'], ['boss', 'すべてのボスを討伐', '世界の守護者', 1], ['myth', '全部の実績を解除', '神話の継承者', 1]];

// 着せかえ  t＝種類、c＝コイン、r＝このランクでもらえる、g＝この実績でもらえる、col＝[服, 差し色, ヘルメット]、d＝服のもよう、b＝うしろの絵
const PB = 'M-24-1Q-31 28-23 45H23Q31 28 24-1Z';
const KIND = { hero: '主人公', muf: 'マフラーの色', ink: '剣の光', pal: '相棒', sca: 'スカーフの色', hod: '頭巾の色', cha: 'かざり', body: '宇宙服', item: '持ちもの', ship: 'ロケット', k1: 'ゆか', k2: 'ベッドの上', k3: 'まどべ', k4: '天井', k5: '特別な台（教科のごほうび）', sp: 'スペシャル武器' };
const cape = (f, x = '') => `<path d="M-22-2Q-58 26-52 62Q-26 54 0 61Q26 54 52 62Q58 26 22-2Z" fill="${f}"/>${x}`;
const tie = c => `<path d="M-25-1Q0 12 25-1L25 7Q0 19-25 7Z" fill="${c}"/><path d="${STAR(7)}" transform="translate(0 11)" fill="#ffd166"/>`;
const dots = a => `<g fill="#fff">${a.map(([x, y, r]) => `<path d="${STAR(r)}" transform="translate(${x} ${y})"/>`).join('')}</g>`;
const ITEMS = [
  // 主人公（2人からえらぶ。言葉では説明しないで、絵だけでえらんでもらう）
  { id: 'h_l', t: 'hero', n: '青緑のマフラーの子' }, { id: 'h_r', t: 'hero', n: 'さんご色のマフラーの子' },
  // マフラーの色・剣の光・スカーフ（犬）・頭巾（猫）  col2＝色ちがいの絵の名前
  { id: 'm_aka', t: 'muf', n: '赤', c: 200, col2: 'aka' }, { id: 'm_kon', t: 'muf', n: '紺', c: 200, col2: 'kon' }, { id: 'm_mura', t: 'muf', n: 'むらさき', c: 300, col2: 'mura' }, { id: 'm_kin', t: 'muf', n: '金', c: 800, col2: 'kin' }, { id: 'm_yoru', t: 'muf', n: '夜空', g: 's40', col2: 'yoru' }, { id: 'm_aurora', t: 'muf', n: 'オーロラ', fr: 2, col2: 'aurora' }, // fr＝友だちに教えた回数でもらえる（限定の色。絵は 絵の道具/限定の色.py）
  { id: 'i_meteor', t: 'ink', n: '流れ星の光', g: 's21' }, { id: 'i_gold', t: 'ink', n: '金の光', g: 's50' },
  { id: 'd_ao', t: 'sca', n: '青', c: 200, col2: 'ao' }, { id: 'd_mido', t: 'sca', n: '緑', c: 200, col2: 'mido' }, { id: 'd_mura', t: 'sca', n: 'むらさき', c: 300, col2: 'mura' },
  { id: 'c_aka', t: 'hod', n: '赤', c: 200, col2: 'aka' }, { id: 'c_mido', t: 'hod', n: '緑', c: 200, col2: 'mido' }, { id: 'c_kin', t: 'hod', n: 'からし色', c: 300, col2: 'kin' },
  { id: 'ch_star', t: 'cha', n: '星のかざり', nk: 14 },
  // 相棒  はじめに1ぴきえらんで、もう1ぴきは REW の 'pal' の日数で仲間になる
  { id: 'p_dog', t: 'pal', n: 'たての犬' }, { id: 'p_cat', t: 'pal', n: 'つえの猫' },

  { id: 'b_mint', t: 'body', n: 'ミントの宇宙服', c: 100, col: ['#c9f5e6', '#12a594', '#fff'] },
  { id: 'b_orange', t: 'body', n: 'オレンジの宇宙服', c: 150, col: ['#ff9a4d', '#fff1df', '#fff'] },
  { id: 'b_pink', t: 'body', n: 'ももいろの宇宙服', c: 150, col: ['#ffc4dc', '#e8488a', '#fff'] },
  { id: 'b_navy', t: 'body', n: '夜の宇宙服', c: 300, col: ['#3b4796', '#ffd166', '#dfe4ff'] },
  { id: 'b_gaku', t: 'body', n: '学生服の宇宙服', c: 400, col: ['#3a3f52', '#f0b429', '#e8ebf5'], d: '<path d="M0 2V45" stroke="#1d2030" stroke-width="2"/><g fill="#f0b429"><circle cx="5" cy="12" r="3"/><circle cx="5" cy="23" r="3"/><circle cx="5" cy="34" r="3"/></g>' },
  { id: 'b_robo', t: 'body', n: 'ロボットスーツ', c: 600, col: ['#b9c6d6', '#5b6b80', '#dbe4ee'], d: '<g clip-path="url(#pc)"><path d="M-30 18H30M-30 31H30" stroke="#7c8ba0" stroke-width="2.500"/></g><circle cy="10" r="7" fill="#6fe3ff" stroke="#5b6b80" stroke-width="2.500"/>' },
  { id: 'b_sun', t: 'body', n: '太陽の宇宙服', c: 900, col: ['#ffd24d', '#f0622a', '#fff4d0'], d: '<g transform="translate(0 20)"><path d="M0-14V14M-14 0H14M-10-10L10 10M10-10L-10 10" stroke="#f0622a" stroke-width="3" stroke-linecap="round"/><circle r="7.500" fill="#fff4d0" stroke="#f0622a" stroke-width="2.500"/></g>' },
  { id: 'b_seiza', t: 'body', n: '星座の宇宙服', c: 1200, col: ['#26306f', '#8fd8ff', '#dfe9ff'], d: `<path d="M-16 8L-4 18 10 10 17 26 2 34-13 30" fill="none" stroke="#8fd8ff" stroke-width="1.500"/>${dots([[-16, 8, 4], [-4, 18, 3.5], [10, 10, 5], [17, 26, 3.5], [2, 34, 4.5], [-13, 30, 3.5]])}` },
  { id: 'r_half', t: 'body', n: '半月のスカーフ', r: 1, col: ['#f4f7ff', '#3f7bf0', '#fff'], d: tie('#f5333f') },
  { id: 'r_full', t: 'body', n: '満月の宇宙服', r: 2, col: ['#fff3c9', '#c99a2e', '#fffbe9'], d: '<circle cy="20" r="12" fill="#ffd166"/><g fill="#e0ab38"><circle cx="-4" cy="17" r="3"/><circle cx="5" cy="23" r="2.200"/><circle cx="3" cy="13" r="1.600"/></g>' },
  { id: 'r_star', t: 'body', n: '恒星のマント', r: 3, col: ['#fff', '#f5333f', '#fff'], b: cape('#f5333f', '<path d="M-44 40Q-46 52-44 58M44 40Q46 52 44 58" stroke="#ffd166" stroke-width="3" fill="none"/>'), d: tie('#f5333f') },
  { id: 'r_gala', t: 'body', n: '銀河のマント', r: 4, col: ['#e6e0ff', '#6a3df0', '#f6f2ff'], b: cape('url(#gnt)', dots([[-42, 34, 4], [-38, 52, 3], [42, 30, 3.5], [38, 50, 4.5], [-30, 46, 2.5], [30, 40, 2.5]])), d: tie('#6a3df0') },
  { id: 'k_comet', t: 'body', n: '流星の宇宙服', g: 's14', col: ['#173a7a', '#6fe3ff', '#dff6ff'], d: `<g clip-path="url(#pc)"><path d="M-28 38L8 12M-28 26L2 6M-14 44L14 22" stroke="#6fe3ff" stroke-width="3" stroke-linecap="round" opacity=".8"/></g><path d="${STAR(8)}" transform="translate(11 12)" fill="#ffe27a"/>` },
  { id: 'k_night', t: 'body', n: '夜空のマント', g: 's30', col: ['#f4f7ff', '#2b2f80', '#fff'], b: cape('#2b2f80', dots([[-43, 32, 4], [-36, 50, 3], [43, 34, 3], [37, 52, 4]])), d: tie('#2b2f80') },
  { id: 'k_goukaku', t: 'body', n: '合格の宇宙服', g: 'ex', col: ['#fff', '#e5383b', '#fff'], d: '<circle cy="21" r="14" fill="#e5383b"/><text y="26" style="font:800 13px sans-serif;fill:#fff;text-anchor:middle">合格</text>', h: '<path d="M-35-46Q0-62 35-46L36-36Q0-52-36-36Z" fill="#e5383b"/><circle cy="-50" r="5" fill="#fff"/>' },

  { id: 'i_flag', t: 'item', n: '合格の旗', c: 150, over: 0, d: '<path d="M0 34V-50" stroke="#c99a5a" stroke-width="4" stroke-linecap="round"/><path d="M1-49H27L22-39 27-29H1Z" fill="#e5383b"/><text x="12" y="-35" style="font:800 10px sans-serif;fill:#fff;text-anchor:middle">合格</text>' },
  { id: 'i_comp', t: 'item', n: '方位じしん', c: 200, over: 1, d: '<g transform="translate(8 -8)"><circle r="16" fill="#f0b429"/><circle r="12" fill="#fff"/><path d="M0-10L4 0H-4Z" fill="#e5383b"/><path d="M0 10L4 0H-4Z" fill="#2b5f9e"/></g>' },
  { id: 'i_scope', t: 'item', n: 'ぼうえんきょう', c: 250, d: '<g transform="rotate(-28)"><rect x="-14" y="-6" width="22" height="12" rx="2" fill="#8a5a2b"/><rect x="6" y="-8" width="18" height="16" rx="2" fill="#a96f38"/><path d="M6-8V8M24-9V9M-14-6V6" stroke="#f0b429" stroke-width="3.500"/></g>' },
  { id: 'i_pencil', t: 'item', n: 'えんぴつの剣', c: 300, d: '<g transform="rotate(24)"><path d="M-6 22V-40L0-56 6-40V22Z" fill="#ffc93c"/><path d="M0 22V-42" stroke="#d99a00" stroke-width="2.500"/><path d="M-6-40L0-56 6-40Z" fill="#f6dfb5"/><path d="M-2.300-50L0-56 2.300-50Z" fill="#23272e"/><rect x="-14" y="6" width="28" height="6" rx="3" fill="#2563c9"/><rect x="-6" y="18" width="12" height="9" rx="3" fill="#f28ba0"/></g>' },
  { id: 'i_lamp', t: 'item', n: 'ランタン', c: 350, over: 1, d: '<circle cy="18" r="24" fill="#ffd34d" opacity=".3"/><path d="M-8 6Q0-12 8 6" fill="none" stroke="#3a3e46" stroke-width="3"/><rect x="-10" y="5" width="20" height="5" rx="2" fill="#3a3e46"/><path d="M-9 10H9L11 28H-11Z" fill="#fff3c4"/><path d="M0 14Q6 21 0 26Q-6 21 0 14Z" fill="#ff8a1f"/><rect x="-12" y="27" width="24" height="5" rx="2" fill="#3a3e46"/>' },
  { id: 'i_shield', t: 'item', n: '消しゴムのたて', c: 400, d: '<g transform="rotate(8)"><rect x="-17" y="-24" width="36" height="50" rx="7" fill="#fff" stroke="#b9c6cd" stroke-width="2"/><path d="M-17-6H19V19Q19 26 12 26H-10Q-17 26-17 19Z" fill="#2563c9"/><path d="M-17 4H19" stroke="#fff" stroke-width="4"/></g>', front: 1 },
  { id: 'i_saturn', t: 'item', n: '小さな土星', c: 900, d: '<g transform="translate(6 -18)"><circle r="15" fill="#f2b45c"/><path d="M-14-5Q0 0 14-5M-14 5Q0 10 14 5" stroke="#d48a2c" stroke-width="3" fill="none"/><path d="M-13-6C-30 2-26 12 0 6S28-12 13-9" fill="none" stroke="#d9c8ff" stroke-width="4" stroke-linecap="round"/></g>' },
  { id: 'k_wand', t: 'item', n: '流れ星のつえ', g: 's7', d: `<path d="M0 32V-30" stroke="#b98a4a" stroke-width="5" stroke-linecap="round"/><path d="M-30-22Q-16-22-8-34M-28-38Q-18-36-10-42M-20-10Q-10-14-4-24" stroke="#6fe3ff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="${STAR(17)}" transform="translate(2 -42)" fill="#ffd166" stroke="#e09b1c" stroke-width="1.500"/>` },

  { id: 's_sky', t: 'ship', n: 'みずいろのロケット', c: 200, d: '#58c7f3' }, { id: 's_purple', t: 'ship', n: 'むらさきのロケット', c: 200, d: '#8a5cf0' },
  { id: 's_pink', t: 'ship', n: 'ピンクのロケット', c: 200, d: '#f0629c' }, { id: 's_black', t: 'ship', n: '黒いロケット', c: 300, d: '#3a3f52' }, { id: 's_gold', t: 'ship', n: '金のロケット', c: 1000, d: '#f0b429' },
  // 部屋の飾り（工房の「部屋」。場所ごとに1つ かざれる）  t＝場所、f＝はじめから、c＝コイン、m＝[素材, 数]、dy＝あわせて何日、sj＝[教科（all＝5教科）, 正解の回数]、z＝大きさ、nb＝絵の下に出す名前（切れてよい場所で改行）
  { id: 'kz12', t: 'k1', n: '観葉植物', f: 1 }, { id: 'kz15', t: 'k1', n: '本とランプ', c: 200 }, { id: 'kz14', t: 'k1', n: 'ビーズクッション', nb: 'ビーズ<br>クッション', c: 400, z: .82 }, { id: 'kz11', t: 'k1', n: '地球儀', m: ['sh', 12] }, { id: 'kz13', t: 'k1', n: '宝箱', dy: 10, z: .82 }, { id: 'kz16', t: 'k1', n: 'ロケットの模型', nb: 'ロケットの<br>模型', c: 800 },
  { id: 'kz26', t: 'k2', n: '雲のクッション', nb: '雲の<br>クッション', f: 1 }, { id: 'kz21', t: 'k2', n: '三日月のクッション', nb: '三日月の<br>クッション', c: 200 }, { id: 'kz22', t: 'k2', n: '土星のぬいぐるみ', nb: '土星の<br>ぬいぐるみ', c: 300 }, { id: 'kz24', t: 'k2', n: 'くじらのぬいぐるみ', nb: 'くじらの<br>ぬいぐるみ', m: ['ei', 12] }, { id: 'kz25', t: 'k2', n: '流れ星のぬいぐるみ', nb: '流れ星の<br>ぬいぐるみ', dy: 5 }, { id: 'kz23', t: 'k2', n: 'ロケットのぬいぐるみ', nb: 'ロケットの<br>ぬいぐるみ', c: 500 },
  { id: 'kz33', t: 'k3', n: 'サボテン', f: 1 }, { id: 'kz31', t: 'k3', n: '砂時計', c: 200 }, { id: 'kz32', t: 'k3', n: '星のびん', c: 300 }, { id: 'kz36', t: 'k3', n: '鉱石の標本', m: ['ri', 12] }, { id: 'kz34', t: 'k3', n: 'オルゴール', dy: 15 }, { id: 'kz35', t: 'k3', n: '太陽系の模型', nb: '太陽系の<br>模型', m: ['su', 12] },
  { id: 'kz43', t: 'k4', n: '星のガーランド', nb: '星の<br>ガーランド', f: 1, z: .6 }, { id: 'kz45', t: 'k4', n: 'つり鉢の植物', nb: 'つり鉢の<br>植物', c: 200 }, { id: 'kz42', t: 'k4', n: '惑星のモビール', nb: '惑星の<br>モビール', c: 400 }, { id: 'kz46', t: 'k4', n: '流れ星のモビール', nb: '流れ星の<br>モビール', m: ['ko', 12] }, { id: 'kz41', t: 'k4', n: '満月のランプ', nb: '満月の<br>ランプ', dy: 20 }, { id: 'kz44', t: 'k4', n: '鳥かごのランタン', nb: '鳥かごの<br>ランタン', c: 600 },
  { id: 'kz51', t: 'k5', n: '巻物と羽ペン', nb: '巻物と<br>羽ペン', sj: ['ko', 30] }, { id: 'kz52', t: 'k5', n: '定規とそろばん', nb: '定規と<br>そろばん', sj: ['su', 30] }, { id: 'kz53', t: 'k5', n: 'ABCの積み木', nb: 'ABCの<br>積み木', sj: ['ei', 30] }, { id: 'kz54', t: 'k5', n: '実験の道具', sj: ['ri', 30] }, { id: 'kz55', t: 'k5', n: '地図と羅針盤', nb: '地図と<br>羅針盤', sj: ['sh', 30] }, { id: 'kz56', t: 'k5', n: 'だるまとトロフィー', nb: 'だるまと<br>トロフィー', sj: ['all', 200] }
];
// スペシャル武器（主人公が、剣のかわりに持つ。絵は e/sp1〜9.webp と e/{ポーズ}_sp1〜9.webp。絵の道具/スペシャル武器.py で作る）
ITEMS.push({ id: 'sp1', t: 'sp', n: 'えんぴつのランス', nb: 'えんぴつの<br>ランス', sj: ['all', 300] }, { id: 'sp2', t: 'sp', n: '天球儀の大ハンマー', nb: '天球儀の<br>大ハンマー', dy: 30 }, { id: 'sp3', t: 'sp', n: '銀河の大おの', nb: '銀河の<br>大おの', dy: 60 },
  { id: 'sp4', t: 'sp', n: 'インクのブラスター', nb: 'インクの<br>ブラスター', sj: ['ko', 100] }, { id: 'sp5', t: 'sp', n: '望遠鏡のキャノン', nb: '望遠鏡の<br>キャノン', dy: 45 }, { id: 'sp6', t: 'sp', n: 'フラスコの水でっぽう', nb: 'フラスコの<br>水でっぽう', sj: ['ri', 100] },
  { id: 'sp7', t: 'sp', n: '三日月の弓', sj: ['ei', 100] }, { id: 'sp8', t: 'sp', n: '分度器の弓', sj: ['su', 100] }, { id: 'sp9', t: 'sp', n: 'オーロラの弓', sj: ['sh', 100] });
// 部屋の飾りを置く場所（部屋の絵 1672×941 の中で、[まん中のx, 下のはしのy, 高さ]。天井 k4 だけは上のはしが0）。うしろから順に重ねる
const KZP = { k4: [1245, 0, 330], k3: [1085, 598, 170], k2: [455, 572, 150], k5: [455, 905, 205], k1: [960, 905, 330] }, KZS = { ko: '国語', su: '数学', ei: '英語', ri: '理科', sh: '社会' };
const IT = Object.fromEntries(ITEMS.map(i => [i.id, i])), HULL = ['', '#f0622a', '#3f7bf0', '#12a594']; // ロケット1〜3号のはじめの色

// 宇宙飛行士（w＝着ているもの、joy＝うれしい顔）。まん中が (0,0)、高さは −85〜68
function hero(w = {}, joy) {
  const b = IT[w.body] || {}, i = IT[w.item], [m, a, hc] = b.col || ['#f4f7ff', '#3f7bf0', '#fff'], up = i || joy, OL = '#232a5c';
  const it = i ? `<g transform="translate(52 -8)">${i.d}</g>` : '';
  const arm = (d, x, y) => `<path d="${d}" stroke="${OL}" stroke-width="16" stroke-linecap="round" fill="none"/><path d="${d}" stroke="${m}" stroke-width="13" stroke-linecap="round" fill="none"/><circle cx="${x}" cy="${y}" r="8" fill="${a}" stroke="${OL}" stroke-width="1.500"/>`;
  return `<g>${b.b || ''}<rect x="-34" y="-6" width="68" height="46" rx="15" fill="${a}" stroke="${OL}" stroke-width="1.500"/><rect x="-34" y="-6" width="68" height="46" rx="15" fill="#10143a" opacity=".28"/>${i && !i.front && !i.over ? it : ''}
<g stroke="${OL}" stroke-width="1.500"><path d="M-20 38H-3V58H-20ZM20 38H3V58H20Z" fill="${m}"/><path d="M-27 66Q-27 53-15 53H-2V66ZM27 66Q27 53 15 53H2V66Z" fill="${a}"/></g>${arm('M-24 8Q-40 16-39 31', -39, 34)}
<path d="${PB}" fill="${m}" stroke="${OL}" stroke-width="1.500"/><path d="M-25.500 33H25.500L24.500 40H-24.500Z" fill="${a}"/>${b.d || `<rect x="-12" y="11" width="24" height="15" rx="4" fill="${a}"/><path d="${STAR(5.5)}" transform="translate(0 19)" fill="#ffd166"/>`}
<circle cy="-38" r="38" fill="${hc}" stroke="${OL}" stroke-width="1.500"/><g fill="${a}" stroke="${OL}" stroke-width="1.500"><rect x="-43" y="-48" width="9" height="21" rx="4"/><rect x="34" y="-48" width="9" height="21" rx="4"/></g>
<rect x="-30" y="-64" width="60" height="51" rx="24" fill="#2a3378"/><path d="M-21-37C-21-18-12-13 0-13C12-13 21-18 21-37Z" fill="#ffe1cb"/><path d="M-21-34Q-21-58 0-60Q21-58 21-34L21-29Q17-30 17-38Q10-40 8-46Q2-38-9-38Q-13-37-17-30L-21-27Z" fill="#8bd7ee"/>
${joy ? '<path d="M-14-29Q-9.500-36-5-29M5-29Q9.500-36 14-29" fill="none" stroke="#232a5c" stroke-width="3" stroke-linecap="round"/><path d="M-5-22Q0-21 5-22Q4-15 0-15Q-4-15-5-22Z" fill="#c2405a"/>' : '<g fill="#232a5c"><ellipse cx="-9.500" cy="-29" rx="3.600" ry="4.800"/><ellipse cx="9.500" cy="-29" rx="3.600" ry="4.800"/></g><g fill="#fff"><circle cx="-8.300" cy="-31" r="1.500"/><circle cx="10.700" cy="-31" r="1.500"/></g><path d="M-4-20Q0-17 4-20" fill="none" stroke="#a04a4a" stroke-width="2" stroke-linecap="round"/>'}
<ellipse cx="-15" cy="-23" rx="3.500" ry="2.200" fill="#ff9d94"/><ellipse cx="15" cy="-23" rx="3.500" ry="2.200" fill="#ff9d94"/><path d="M-22-52Q-17-59-9-60" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".7"/>${b.h || ''}
${i?.front ? it : ''}${arm(...(i ? ['M24 8Q40 10 49-3', 51, -6] : joy ? ['M24 6Q42-2 46-22', 46, -26] : ['M24 8Q40 16 39 31', 39, 34]))}${i?.over ? it : ''}</g>`;
}
// ロケットの体（c＝色）。乗る人は tabi.js の ship でかく
const HULLS = c => `<path d="M-40-6L-56-20H-34L-14-8ZM-40 34L-56 46H-34L-14 36Z" fill="${c}" stroke="#232a5c" stroke-width="1.500"/><path d="M-46-2Q-30-10 10-9Q46-8 70 14Q46 36 10 37Q-30 38-46 30Z" fill="#f4f7ff" stroke="#232a5c" stroke-width="1.500"/><path d="M34-5Q56 2 70 14Q56 26 34 33Q44 14 34-5Z" fill="${c}"/><path d="M-46-2Q-41-4-34-6V34Q-41 32-46 30Z" fill="${c}"/><circle cx="12" cy="14" r="9" fill="#8bd7ee" stroke="${c}" stroke-width="4"/><circle cx="-14" cy="14" r="6" fill="#8bd7ee" stroke="${c}" stroke-width="3"/>`;
const COIN = '<svg class="co" viewBox="-12 -12 24 24" aria-hidden="true"><circle r="11" fill="#f0a500"/><circle r="8" fill="#ffd34d"/><path d="M0-4.500 1.400-1.500 4.600-1.200 2.200 1 2.900 4.200 0 2.500-2.900 4.200-2.200 1-4.600-1.200-1.400-1.500Z" fill="#c98a00"/></svg>';

// ランクの絵：三日月・半月・満月・恒星・銀河
const MOON = ['<path d="M6-18A19 19 0 1 0 17 10A15 15 0 0 1 6-18Z" fill="#ffd166"/>', '<circle r="18" fill="#3a3f7d"/><path d="M0-18A18 18 0 0 0 0 18Z" fill="#ffd166"/>', '<circle r="18" fill="#ffd166"/><g fill="#e0ab38"><circle cx="-6" cy="-4" r="4"/><circle cx="7" cy="5" r="3"/><circle cx="4" cy="-9" r="2"/></g>',
  `<circle r="20" fill="#ff8a3d" opacity=".3"/><path d="${STAR(20)}" fill="#ffd166"/>`, '<g transform="rotate(-25)"><ellipse rx="22" ry="9" fill="#8b5cff"/><ellipse rx="14" ry="5" fill="#ff8fc7"/><circle r="4.500" fill="#fff"/></g>'];
