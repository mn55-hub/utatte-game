// 入試の星めぐり：英語の並べかえ（2026-12-18）
// 「英語の答え方」が「タイピング」のとき、この問題は単語のカードを順番にタップして英文を作る（ボス戦と「4択」のときは、今までどおり4択）
// w＝正しい順番（スペースで区切る。文のはじめの大文字と、さいごの「.」「?」は画面でつける）、x＝使わないカード1枚、alt＝ほかに正しい順番
const NARABE = {
  'ei6-4': { w: 'my mother bought me a bike', x: 'to' },
  'ei6-9': { w: 'what kind of music do you like', x: 'are' },
  'ei6-10': { w: 'please help me with my homework', x: 'for', alt: ['help me with my homework please'] },
  'ei6-15': { w: 'I read the letter Ken wrote', x: 'write' },
  'ei6-17': { w: 'he teaches us English', x: 'we' },
  'ei6-18': { w: 'we call the dog Pochi', x: 'to' },
  'ei6-19': { w: 'there are two books on the desk', x: 'is', alt: ['on the desk there are two books'] },
  'ei6-20': { w: "you don't have to get up early tomorrow", x: 'must', alt: ["tomorrow you don't have to get up early"] },
  'ei6-21': { w: 'I want something to drink', x: 'drinking', alt: ['I want to drink something'] },
  'ei6-22': { w: 'this book is not as interesting as that one', x: 'more' },
  'ei6-23': { w: 'this song is sung all over the world', x: 'singing', alt: ['all over the world this song is sung'] },
  'ei6-24': { w: 'it started to rain', x: 'was' },
  'ei6-25': { w: 'may I take a picture here', x: 'will' },
};
