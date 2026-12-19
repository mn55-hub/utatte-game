// 入試の星めぐり：出題範囲でえらぶ単元の表（5教科）
// TAN の1つ＝{ id 記号, k 教科, y 学年（0は学年が決まっていないもの）, f 分野（社会だけ）, n 名前, ids 入る問題, t だいたいの学期（1〜9、0はいつでも） }
// 記号（id）は、えらんだ範囲として記録に残るので、変えない・消さない。問題を足したときは、ここにも番号を足す（足し忘れは、下の確かめで分かる）
// 社会は q3.js の TOPIC、数学と理科は学習ページ（MANABI）の項目をもとにして、合わないところだけ下の表で直している
const TAN = [], UOF = {}; // UOF[問題の番号] = 単元の記号
// 計算がいる問題（「おでかけモード」では出さない）。数学は「計算がいらないもの」を下の表に書いて、のこりを全部、計算ありにする。理科と社会は「計算がいるもの」を書く
const KEI = new Set();
{
  // 英語：[記号, 学年, 名前, 問題]
  const EI = [
    ['ei-be', 1, 'be動詞と一般動詞', '1-11 1-12 1-13 6-11 6-12'],
    ['ei-meishi', 1, '名詞の複数形・a と an', '3-5 3-11 3-12 3-15 3-23'],
    ['ei-daimei', 1, '代名詞（he・him・his）', '3-4 3-13 3-14 3-22 3-24'],
    ['ei-sanken', 1, '三単現の s（does）', '1-3 1-7 1-14 1-15'],
    ['ei-can', 1, 'can・命令文', '1-16 6-10'],
    ['ei-gimon', 1, '疑問詞（what・when など）', '5-1 5-4 5-8 5-9 5-10 5-11 5-12 5-13 5-17 5-18 5-23 6-9 6-13'],
    ['ei-zenchi', 1, '前置詞（in・on・at など）', '3-1 3-3 3-6 3-7 3-8 3-9 3-17 3-19 3-20'],
    ['ei-shinkou', 1, '現在進行形', '1-1 1-17'],
    ['ei-kako', 1, '過去形', '1-2 1-9 1-18 1-23 1-24'],
    ['ei-fukisoku1', 1, '不規則動詞（過去形）', ''], // 2026-12-18 に足した単元。問題は q10.js
    ['ei-kaiwa1', 1, '会話（中1）', '6-1 6-2 6-32'],
    ['ei-mirai', 2, '未来の文（will・be going to）', '1-4 1-8 1-19'],
    ['ei-kakoshin', 2, '過去進行形・There is', '1-5 1-6 1-22 6-19'],
    ['ei-how', 2, 'How far・How often など', '5-19 5-20 6-28'],
    ['ei-jodoushi', 2, 'must・have to・may', '1-10 1-20 1-21 6-20 6-25 6-26'],
    ['ei-futeishi', 2, '不定詞（to＋動詞）', '4-2 4-6 4-16 4-17 4-21 5-16 6-21 6-24'],
    ['ei-doumei', 2, '動名詞（〜ing）', '4-1 4-18 4-19 4-20'],
    ['ei-setsuzoku', 2, '接続詞（when・if・because・that）', '4-23 4-24 4-25 4-26 6-3 6-5'],
    ['ei-bunkei', 2, 'give・call などの文の形', '6-4 6-17 6-18'],
    ['ei-hikaku', 2, '比較', '2-1 2-2 2-6 2-7 2-16 2-17 2-18 2-19 2-22 6-22'],
    ['ei-ukemi', 2, '受け身', '2-3 2-8 2-20 2-21 2-23 6-23'],
    ['ei-fukisoku2', 2, '不規則動詞（過去分詞）', ''], // 2026-12-18 に足した単元。問題は q10.js
    ['ei-howto', 2, 'how to・what to', '4-7 4-22'],
    ['ei-jukugo', 2, '熟語・前置詞（中2）', '3-2 3-10 3-16 3-18'],
    ['ei-kaiwa2', 2, '会話（中2）', '3-21 6-6 6-7 6-8 6-16 6-27 6-29 6-30 6-31 6-33 6-34'],
    ['ei-kanryou', 3, '現在完了', '2-4 2-5 2-9 2-10 2-11 2-12 2-13 2-14 2-15 5-5'],
    ['ei-itto', 3, 'It is … to・let・make など', '4-5 4-10 4-11 4-12 4-13 6-14'],
    ['ei-bunshi', 3, '分詞（名詞を説明する）', '4-3 4-8 4-15'],
    ['ei-kankei', 3, '関係代名詞', '4-4 4-9 4-14 4-27 6-15'],
    ['ei-kansetsu', 3, '間接疑問', '5-2 5-6 5-15 5-21'],
    ['ei-katei', 3, '仮定法', '5-3 5-7 5-14 5-22']
  ];
  // 国語：漢字やことわざは、学校の教科書とぴったり同じにはならないので、学年なしにしている
  const KO = [
    ['ko-yomi', 0, '漢字の読み', '1-1 1-2 1-3 1-4 1-5 1-6 1-7 1-8 1-9 1-10 1-11 1-12 1-13 1-14 1-15 1-16 1-17 1-18 1-19 1-20 1-21 1-22 1-23 1-24 1-25 1-26'],
    ['ko-kaki', 0, '漢字の書き', '2-1 2-2 2-3 2-4 2-6 2-7 2-8 2-9 2-14 2-15 2-16 2-17 2-18 2-19 2-20 2-21'],
    ['ko-jukugo', 0, '熟語・部首・対義語', '2-5 2-10 2-11 2-12 2-13 2-22 2-23 2-24 2-25 5-10'],
    ['ko-kotowaza', 0, 'ことわざ・慣用句', '3-4 3-5 3-8 3-10 3-11 3-13 3-17 3-18 3-19'],
    ['ko-yoji', 0, '四字熟語', ''], // 2026-12-18 に足した単元。問題は q9.js
    ['ko-naritachi', 0, '漢字の成り立ち', ''], // 2026-12-19 に足した単元。問題は q11.js（KO9 に番号を足している）
    ['ko-bunsetsu', 1, '文節・主語と述語', '4-6 4-11 4-12 5-19'],
    ['ko-hinshi', 1, '品詞の見分け方', '4-1 4-2 4-3 4-10 4-13 4-14 4-15 4-26'],
    ['ko-hyougen', 1, '表現の工夫・つなぐ言葉', '5-4 5-9 5-11 5-12 5-18'],
    ['ko-kotoba', 1, '和語と漢語・方言・行書', '5-5 5-13 5-17'],
    ['ko-koji', 1, '故事成語', '3-1 3-2 3-3 3-6 3-7 3-9 3-12 3-14 3-15 3-16'],
    ['ko-koten1', 1, '竹取物語・かなづかい・レ点', '6-1 6-2 6-4 6-5 6-6 6-11 6-12 6-22 6-23 6-24'],
    ['ko-katsuyou', 2, '動詞の活用・可能動詞', '4-4 4-7 4-21 4-22 4-23 4-24 4-25'],
    ['ko-joshi', 2, '助動詞・助詞の見分け方', '4-5 4-8 4-9 4-16 4-17 4-18 4-19 4-20 4-27 4-28 4-29'],
    ['ko-keigo', 2, '敬語', '5-1 5-2 5-3 5-6 5-7 5-8 5-14 5-15 5-16'],
    ['ko-koten2', 2, '枕草子・徒然草・平家物語・漢詩', '6-3 6-7 6-8 6-9 6-10 6-25 6-27'],
    ['ko-koten3', 3, 'おくのほそ道・俳句・和歌・論語', '6-13 6-14 6-15 6-16 6-17 6-18 6-19 6-20 6-21 6-26']
  ];
  // 数学・理科：学習ページの項目から、べつの単元に移す問題
  const MOVE = { 'su-d1': 'su6-5 su6-9 su6-13 su6-20', 'su-d3': 'su6-8 su6-14', 'su-heimen': 'su4-5 su4-11 su5-9',
    'ri-seidenki': 'ri1-24', 'ri-seitai': 'ri2-17', 'ri-hataraki': 'ri4-4', 'ri-shokubutsu': 'ri4-11', 'ri-jishin': 'ri5-21', 'ri-tenki': 'ri6-1' };
  // 学習ページにない単元（[記号, 教科, 学年, 名前, どの単元の前に置くか]）と、ここだけで使う名前
  const ADD = [['su-heimen', 'su', 1, '平面図形（作図・おうぎ形）', 'su-rittai'], ['su-d1', 'su', 1, 'データの活用（中1）', 'su-siki2'], ['su-d3', 'su', 3, '標本調査', '']];
  const NAME = { 'su-rittai': '空間図形（立体）', 'su-data': '箱ひげ図', 'su-siki2': '式の計算', 'ri-seidenki': '静電気・電子・放射線', 'ri-seitai': '生態系・エネルギー資源', 'ri-hataraki': '細胞と植物のはたらき', 'ri-shokubutsu': '植物の観察となかま' };

  const all = DATA.flatMap(s => s.u.flatMap((u, i) => u.q.map((q, j) => [`${s.k}${i + 1}-${j + 1}`, q]))), G4 = Object.fromEntries(all.map(([i, q]) => [i, q[4] || 0])), mv = {};
  for (const u in MOVE) for (const i of MOVE[u].split(' ')) mv[i] = u; Object.assign(mv, NEWU); // NEWU は q7.js の問題
  const put = (id, k, y, n, ids, f = '') => { const c = {}; for (const i of ids) { UOF[i] = id; c[G4[i]] = (c[G4[i]] || 0) + 1; }
    TAN.push({ id, k, y, f, n, ids, t: y ? +Object.keys(c).sort((a, b) => c[b] - c[a] || a - b)[0] : 0 }); }; // 学期は、入っている問題でいちばん多いもの
  for (const [a, k] of [[KO, 'ko'], [EI, 'ei']]) for (const [id, y, n, s] of a) put(id, k, y, n, [...(s ? s.split(' ').map(i => k + i) : []), ...[typeof KO9 === 'undefined' ? {} : KO9, typeof EI10 === 'undefined' ? {} : EI10].flatMap(o => Object.keys(o).filter(i => o[i] === id))]); // KO9 は q9.js で足した国語の問題（古いページが残っていてもこわれないように）
  for (const k of ['su', 'ri']) {
    const L = MANABI.filter(m => m.k === k).map(m => [m.id, m.y, NAME[m.id] || m.n, m.ids.filter(i => !mv[i] || mv[i] === m.id)]);
    for (const [id, kk, y, n, b] of ADD) if (kk === k) { const j = L.findIndex(x => x[0] === b); L.splice(j < 0 ? L.length : j, 0, [id, y, n, []]); }
    for (const [id, y, n, ids] of L) put(id, k, y, n, [...new Set([...ids, ...Object.keys(mv).filter(i => mv[i] === id)])]);
  }
  for (const [id, f, n, t] of TOPIC) put(id, 'sh', Math.ceil(t / 3), n, all.filter(([, q]) => q[5] === id).map(x => x[0]), f);
  TAN.sort((a, b) => a.k === b.k ? a.y - b.y : 0);
  const SUOK = '1-4 1-14 1-16 1-17 1-18 1-20 1-27 1-29 1-30 2-13 2-20 3-12 3-13 3-22 3-24 4-3 4-4 4-5 4-8 4-10 4-11 4-16 4-19 4-21 4-22 4-23 4-24 4-25 5-1 5-12 5-13 5-21 6-3 6-5 6-13 6-14 6-18 6-19'.split(' ').map(i => 'su' + i);
  for (const [i] of all) if (i.startsWith('su') && !SUOK.includes(i) && !NEWU[i]) KEI.add(i);
  for (const i of 'ri1-4 ri1-5 ri1-6 ri1-7 ri1-9 ri1-11 ri1-12 ri1-13 ri1-15 ri1-19 ri1-20 ri2-1 ri2-5 ri2-6 ri2-7 ri2-10 ri2-12 ri2-15 ri2-16 ri2-18 ri2-19 ri3-5 ri3-8 ri3-11 ri3-22 ri3-25 ri4-12 ri5-2 ri5-13 ri5-14 ri6-3 ri6-20 sh4-45 sh5-4'.split(' ')) KEI.add(i);
  // 確かめ：どの単元にも入っていない問題と、2つの単元に入っている問題
  const n = {}; for (const u of TAN) for (const i of u.ids) n[i] = (n[i] || 0) + 1;
  const bad = [...all.filter(([i]) => n[i] !== 1).map(x => x[0]), ...Object.keys(n).filter(i => !(i in G4))]; if (bad.length) console.warn('単元の表を直す：', bad.join(' '));
}
MANABI.unshift(RPAGE); // 「まちがえやすいルール」の学習ページ（q8.js）。単元の表を作ったあとに入れる
