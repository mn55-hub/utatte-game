// 入試の星めぐり：今までの英語の問題のうち、タイピングで答えられるもの（2026-12-18。答えが1つに決まるものだけ）
// TYPE[問題の番号] = 正解として受けつける答え（大文字・小文字、前後のスペース、さいごのピリオドは気にしない）
if (typeof TYPE !== 'undefined') Object.assign(TYPE, {
  'ei1-5': ['were'],  // when I called（過去）＋主語 you で were だけ
  'ei1-6': ['were'],  // yesterday（過去）＋many people（複数）で were だけ
  'ei1-17': ['are'],  // now＋having で現在進行形、主語 they で are だけ
  'ei2-8': ['was'],  // 300 years ago＋built で過去の受け身、単数で was だけ
  'ei2-12': ['Have', "Haven't"],  // cleaned（過去分詞）＋yet で現在完了の疑問文、主語 you で Have
  'ei2-13': ['have'],  // visited（過去分詞）＋主語 you で have だけ
  'ei2-14': ['never'],  // 日本語「一度も〜ない」が書いてあるので never
  'ei2-16': ['than'],  // 比較級 higher のあとは than
  'ei2-19': ['in'],  // 最上級＋集団（my class）は in
  'ei2-20': ['by'],  // 受け身の「〜によって」は by
  'ei3-1': ['on'],  // 日にち（May 5）の前は on
  'ei3-2': ['for'],  // Thank you for 〜ing の決まった形
  'ei3-3': ['to'],  // listen to の決まった形
  'ei3-7': ['by'],  // 冠詞なしの交通手段 bus の前は by
  'ei3-8': ['at'],  // be good at の決まった形
  'ei3-13': ['He'],  // my father を受ける主語は He だけ
  'ei3-14': ['him'],  // Mr. Brown を受ける know の目的語は him だけ
  'ei3-19': ['for'],  // 期間の長さ（three days）の前は for
  'ei3-20': ['in'],  // 広い地名（Hokkaido）に住むは in
  'ei3-24': ['We'],  // Tom and I＝私たち、主語なので We
  'ei4-4': ['who', 'that'],  // 前が人（a friend）で主語の関係代名詞。that も正しい
  'ei4-9': ['which', 'that'],  // 前が物（The book）で目的語の関係代名詞。that も正しい
  'ei4-12': ['so'],  // うしろの that とセットの so 〜 that だけ
  'ei4-13': ['too'],  // 日本語「難しすぎて」＋for me to で too だけ
  'ei4-14': ['that', 'who', 'whom'],  // 前が人で目的語の関係代名詞。who・whom も正しい
  'ei4-27': ['which', 'that'],  // 前が物（The bus）で主語の関係代名詞。that も正しい
  'ei5-4': ['Whose'],  // 答えが It's mine なので「だれの」
  'ei5-5': ['How long', 'How many years'],  // 答えが For three years なので期間。How many years も正しい
  'ei5-6': ['this is'],  // 日本語「これが何か」＋間接疑問の語順で this is
  'ei5-7': ['could'],  // I wish のあとの「できたらなあ」は could だけ
  'ei5-8': ['How'],  // 答えが It's sunny で、like がないので How
  'ei5-9': ['Where'],  // 答えが In the park なので場所
  'ei5-10': ['Who'],  // 答えが Ken did なので「だれが」
  'ei5-11': ['What'],  // 答えが a dictionary なので「何」
  'ei5-12': ['Who'],  // 答えが He is Tom なので「だれ」
  'ei5-13': ['When', 'What date'],  // 答えが October 3 なので「いつ」。What date も正しい
  'ei5-16': ['Why'],  // 答えが To work abroad（目的）なので「なぜ」
  'ei5-17': ['Which'],  // the red one or the blue one で「どちら」
  'ei5-18': ['What time', 'When'],  // 答えが At seven なので時刻。When も正しい
  'ei5-19': ['How far', 'How many kilometers'],  // 答えが About two kilometers なので距離。How many kilometers も正しい
  'ei5-20': ['How often', 'How many times'],  // 答えが Once a week なのでひんど。How many times も正しい
  'ei5-21': ['who'],  // made の主語になる「だれが」
  'ei5-23': ['How old'],  // 答えが He's ten なので年れい
});
