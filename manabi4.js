// 入試の星めぐり：英語の学習ページ（表のページ5つ。2026-12-18）
// ids＝このページから進む、ゲームの問題。ex＝れんしゅう [問題, [正解, まちがい×2], 解説]
{
const T = (h, rows) => `<table class="tb vt"><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const H = (t, s = '') => `<h3 class="hd">${t}${s ? `<small class="sub" style="display:block;font-size:15px">${s}</small>` : ''}</h3>`;
const S = (a, b) => `${a}<small>${b}</small>`;
const E = rows => rows.map(([en, ja]) => `<div class="mc"><p class="me">${en}</p><p class="mm">${ja}</p></div>`).join(''); // 英語と意味を1まいずつ
const C = rows => rows.map(([h, f, ex, m]) => `<div class="mc"><p class="mh">${h}<small>${f}</small></p><p class="me">${ex}</p><p class="mm">目じるし：<b class="o">${m}</b></p></div>`).join(''); // スマホで読みやすいように、1行を1まいのカードにする
MANABI.push(
{ id: 'ei-jiseihyo', k: 'ei', y: 2, n: '時制のまとめ表',
  ids: ['ei1-1', 'ei1-2', 'ei1-3', 'ei1-4', 'ei1-5', 'ei1-9', 'ei1-14', 'ei1-17', 'ei1-18', 'ei1-19', 'ei1-22', 'ei1-24', 'ei2-4'],
  body: () => `<p class="ld">「いつのこと？」で、動詞の形が決まる。<br>文の中の<b class="o">目じるしの言葉</b>を見つけよう。</p>` +
    C([
      ['現在', '動詞（3人称単数は -s）', 'She <b>plays</b> tennis.', 'every day・usually'],
      ['過去', '過去形', 'She <b>played</b> tennis.', 'yesterday・last 〜・〜 ago'],
      ['現在進行形', 'am・is・are＋ing', 'She <b>is playing</b> tennis.', 'now・Look!'],
      ['過去進行形', 'was・were＋ing', 'She <b>was playing</b> tennis.', 'then・when 〜'],
      ['未来', 'will＋原形／be going to＋原形', 'She <b>will play</b> tennis.', 'tomorrow・next 〜'],
      ['現在完了', 'have・has＋過去分詞', 'She <b>has played</b> tennis for two years.', 'since・ever・just・for（今までずっと）']]) +
    `<p class="sub" style="font-size:16px;margin-top:10px">for（〜のあいだ）は、過去の文にも出るよ。I stayed in Kyoto for three days.</p>`,
  ex: [['Look! The dog (　) in the river.', ['is swimming', 'swims', 'swam'], 'Look!（見て！）は「今」。今しているところは be動詞＋ing。'],
    ['I (　) to Osaka next week.', ['will go', 'went', 'am go'], 'next week（来週）は未来。will＋原形。'],
    ['Ken (　) TV when I called him.', ['was watching', 'is watching', 'watches'], 'called（電話した）ときに、していたこと。was＋ing。']] },

{ id: 'ei-hikakuhyo', k: 'ei', y: 2, n: '比較の変化表',
  ids: ['ei2-1', 'ei2-2', 'ei2-6', 'ei2-7', 'ei2-16', 'ei2-17', 'ei2-18', 'ei2-19', 'ei2-22'],
  body: () => `<p class="ld">くらべる形は3つ。<br>短い語は <b class="p">-er・-est</b>、長い語は <b class="o">more・most</b>。</p>` +
    H('3つの文の形') + E([
      ['A is <b>taller than</b> B.', 'AはBより背が高い'],
      ['A is <b>the tallest of</b> the three.<br>A is <b>the tallest in</b> my class.', 'Aは3人の中で・クラスでいちばん背が高い（of＋数・all、in＋場所・グループ）'],
      ['A is <b>as tall as</b> B.', 'AはBと同じくらい背が高い（not as 〜 as は「〜ほど…ない」）']]) +
    H('-er・-est になる語', 'つづりの変わり方に注意') + T(['もとの形', '比較級', '最上級'], [
      [S('tall', '背が高い'), 'taller', 'tallest'], [S('fast', '速い'), 'faster', 'fastest'],
      [S('large', '大きい（e で終わる）'), 'larger', 'largest'],
      [S('big', '大きい（最後の字を重ねる）'), 'bigger', 'biggest'], [S('hot', '暑い'), 'hotter', 'hottest'],
      [S('easy', 'かんたんな（y を i に）'), 'easier', 'easiest'], [S('early', '早い'), 'earlier', 'earliest']]) +
    H('more・most になる語', '長い語') + T(['もとの形', '比較級', '最上級'], [
      [S('interesting', 'おもしろい'), 'more interesting', 'most interesting'], [S('beautiful', '美しい'), 'more beautiful', 'most beautiful'],
      [S('popular', '人気がある'), 'more popular', 'most popular'], [S('important', '大切な'), 'more important', 'most important']]) +
    H('形が変わる語') + T(['もとの形', '比較級', '最上級'], [
      [S('good・well', 'よい・上手に'), 'better', 'best'], [S('many・much', '多い'), 'more', 'most'], [S('bad', '悪い'), 'worse', 'worst']]),
  ex: [['This question is (　) than that one.', ['easier', 'easyer', 'more easy'], 'easy は y を i にかえて -er。'],
    ['Ken is the tallest (　) the five boys.', ['of', 'in', 'than'], '「5人の中で」のように数のときは of。'],
    ['Tom is as (　) as his father.', ['tall', 'taller', 'tallest'], 'as と as のあいだは、もとの形。']] },

{ id: 'ei-inonat', k: 'ei', y: 1, n: 'in・on・at の使い分け',
  ids: ['ei3-1', 'ei3-6', 'ei3-20'],
  body: () => `<p class="ld">広いところは <b class="p">in</b>、くっつくところは <b class="o">on</b>、1つの点は <b>at</b>。</p>` +
    H('時間') + T(['語', 'どんなとき', '例'], [
      ['at', '時刻', 'at 7:00<br>at noon'],
      ['on', '日・曜日', 'on Sunday<br>on May 5'],
      ['in', '月・季節・年', 'in May<br>in summer<br>in 2026']]) +
    H('場所') + T(['語', 'どんなところ', '例'], [
      ['at', 'せまい1つの地点', 'at the station<br>at home'],
      ['on', '面にくっついている', 'on the desk<br>on the wall'],
      ['in', '中・広いところ', 'in the box<br>in Japan']]) +
    `<p class="sub" style="font-size:16px;margin-top:10px">朝・午後は in the morning・in the afternoon。でも「日曜日の朝」は on Sunday morning（日がつくと on）。</p>`,
  ex: [['I get up (　) six every day.', ['at', 'on', 'in'], '時刻は at。'],
    ['My birthday is (　) July.', ['in', 'on', 'at'], '月は in。'],
    ['There is a picture (　) the wall.', ['on', 'in', 'at'], 'かべにくっついているので on。']] },

{ id: 'ei-kankeihyo', k: 'ei', y: 3, n: '関係代名詞 who・which・that',
  ids: ['ei4-4', 'ei4-9', 'ei4-14', 'ei4-27', 'ei6-15'],
  body: () => `<p class="ld">名詞のうしろに「どんな〜か」をつなぐ言葉。<br>前の名詞が<b class="p">人</b>か<b class="o">物</b>かで決まる。</p>` +
    T(['前の<br>名詞', 'うしろに<br>動詞', 'うしろに<br>主語＋動詞'], [
      ['<b class="p">人</b>', 'who<br>that', 'that<small>（whom もある）</small>'],
      ['<b class="o">物・動物</b>', 'which<br>that', 'which<br>that']]) +
    H('例') + E([
      ['a friend <b>who</b> can speak French', 'フランス語を話せる友だち'],
      ['the bus <b>which</b> goes to the station', '駅へ行くバス'],
      ['the book <b>which</b> I bought yesterday', '私がきのう買った本'],
      ['the letter Ken wrote', 'ケンが書いた手紙（うしろに「主語＋動詞」が続くときは、関係代名詞をはぶける）']]),
  ex: [['I have a friend (　) lives in Canada.', ['who', 'which', 'what'], '前が人（a friend）で、すぐ動詞 lives が続く。who。'],
    ['This is the cake (　) my mother made.', ['which', 'who', 'what'], '前が物（the cake）。which（that でもよい）。'],
    ['「ケンが書いた手紙」はどれ？', ['the letter Ken wrote', 'the letter wrote Ken', 'Ken the letter wrote'], '名詞のあとに「主語＋動詞」。関係代名詞ははぶける。']] },

{ id: 'ei-kanryouhyo', k: 'ei', y: 3, n: '現在完了の3つの意味',
  ids: ['ei2-4', 'ei2-5', 'ei2-9', 'ei2-10', 'ei2-11', 'ei2-12', 'ei2-13', 'ei2-14', 'ei2-15', 'ei1-95', 'ei1-96', 'ei1-97', 'ei1-98', 'ei1-99', 'ei1-100', 'ei1-101', 'ei1-102', 'ei1-103', 'ei1-104'],
  body: () => `<p class="ld">形は <b>have・has＋過去分詞</b>。<br>意味は3つ。<b class="o">目じるしの言葉</b>で見分けよう。</p>` +
    C([
      ['継続', 'ずっと〜している', 'I <b>have lived</b> here for ten years.', 'for 〜・since 〜・How long'],
      ['経験', '〜したことがある', 'I <b>have visited</b> Kyoto twice.', 'ever・never・before・〜 times'],
      ['完了', '〜したところだ・もう〜した', 'I <b>have just finished</b> lunch.', 'just・already・yet']]) +
    H('疑問文と否定文') + E([
      ['<b>Have</b> you <b>finished</b> it <b>yet</b>?', '疑問文は Have（Has）＋主語＋過去分詞。疑問文の yet は「もう」'],
      ['I <b>haven\'t finished</b> it <b>yet</b>.', '否定文は haven\'t（hasn\'t）＋過去分詞。否定文の yet は「まだ」']]) +
    `<p class="sub" style="font-size:16px;margin-top:10px">yesterday や 〜 ago（過去の1点）とは、いっしょに使わない。<br>動作がずっと続いているときは have been＋ing：It has been raining since this morning.</p>`,
  ex: [['I have known him (　) 2020.', ['since', 'for', 'ago'], '「2020年から」と、始まった時を言うときは since。'],
    ['「今までにパンダを見たことがありますか。」　Have you (　) seen a panda?', ['ever', 'yet', 'just'], '「今までに〜したことある？」は ever。'],
    ["I haven't cleaned my room (　).", ['yet', 'already', 'ago'], '否定文の「まだ」は yet。']] }
);
}
