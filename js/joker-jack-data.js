const jokerJackData = {
  id: 'joker-jack',
  // Match the existing Hiiro tile by filename, not its position in MOVIE EXTRAS.
  cardSource: 'images/movie-extras/click-click-bang--20261206053223864-9935426d--1 (7).png',
  front: null, // Defaults to the tile above. Optional replacement for the flip.
  back: 'images/joker-jack/card-back.svg',
  characterPoses: 'images/joker-jack/characters/',
  heroSlides: [
    {src:'images/joker-jack/hero/hiiro-01.webp', alt:'紙吹雪の中で両腕を広げて笑う翡彩'},
    {src:'images/joker-jack/hero/hiiro-02.webp', alt:'猫たちに囲まれ、腰に手を当てて笑う翡彩'},
    {src:'images/joker-jack/hero/hiiro-03.webp', alt:'猫と星が飛び交うなか、両手を大きく広げる翡彩'},
    {src:'images/joker-jack/hero/hiiro-04.webp', alt:'ターコイズの円を背に、両手を広げて跳ねる翡彩'},
    {src:'images/joker-jack/hero/hiiro-05.webp', alt:'黒猫たちと一緒に片足を上げてはしゃぐ翡彩'}
  ],
  mascot: 'images/joker-jack/mascot.webp',
  paw: 'images/joker-jack/paw.svg',
  cursor: 'images/joker-jack/paw.svg',
  snacks: 'images/joker-jack/snacks.svg',
  logoImage: null,
  wordmark: 'hiiro',
  palette: '#35c9b5',
  durationMs: 120000,
  theme: {title:'わての天下', src:'audio/joker-jack/wate-no-tenka.m4a'},
  voices: {enter: 'audio/joker-jack/joker-time.mp3', recovery: [null, null, null, null]},
  sounds: {
    enter: {src:null, notes:[196,233,180,392,523,784], spacing:.053, tail:.17, gain:.12, waveform:'square'},
    recovery: {src:null, notes:[880,587,392,262,392,523], spacing:.064, tail:.19, gain:.1, waveform:'triangle'}
  },
  labels: {
    '.page-tabs [href="#home"] span':'わての家',
    '.page-tabs [href="#characters"] span':'愉快な仲間',
    '.page-tabs [href="#world"] span':'わての縄張り',
    '.page-tabs [href="#music"] span':'わての鼻歌',
    '.page-tabs [href="#movies"] span':'おもろい動画',
    '.page-tabs [href="#gallery"] span':'わての宝物',
    '.page-tabs [href="#information"] span':'美味いもん情報',
    '.site-brand .brand-subtitle':'hiiro/art/kuidaore',
    '.hero-wordmark .brand-subtitle':'hiiro/art/kuidaore',
    '#charactersHeading':'愉快な仲間', '#worldHeading':'わての縄張り',
    '#moviesHeading':'おもろい動画', '#characterGalleryTab':'わての宝物',
    '.gallery-collection h3':'わての宝物',
    '#musicHeading':"HIIRO'S JUKEBOX",
    '#musicArcade .archive-kicker':'// SYSTEM ONLINE / わて絶好調',
    '#musicArcade .archive-subtitle':'わての鼻歌コレクション',
    '#musicArcade .archive-strip .archive-label':'熱唱中',
    '#movieAccess p:first-child':'あかんもんはあかん'
  },
  profiles: {
    Midori:['猫好きのゲーム廃人。口は悪いけど、猫の姿で近づいたらちょろいで。'],
    Dai:['美味い飯を作ってくれる兄ちゃん。わてのお腹の平和を守る英雄や。'],
    Kotobuki:['おもろいおっちゃんや。いつもニコニコしとるけど、怒らせたらあかんで。'],
    Sho:['可愛いもん好き仲間や！ 一緒に遊んどったら時間なんぼあっても足らへんわ。'],
    Tsukumo:['雨降らすでっかい神さん。傘持っといた方がええで。'],
    Hiiro:['容姿端麗、才色兼備、天下無敵、愛嬌満点のスーパー化け猫！','このホームページの新しい管理人にして、みんなのヒーローやで〜！'],
    Gaku:['声でかい。身体でかい。火ぃ出せる。肉焼いてもろたら絶対美味いやろな。']
  },
  quips: ['腹減ってへん？','わてのサイト、なかなかええやろ？','ちょいと茶ぁしばいていかへん？','翠には内緒やで！','なんや、まだ見とるんかいな！','管理人っちゅうんも案外おもろいなぁ。','美味いもんの差し入れ、待っとるで〜！'],
  greeting: 'まいどまいど〜！ 今日からここ、わてのもんやで！ 好きなだけ遊んでいきぃ！',
  dialogue: [
    ['翠','……おい、クソ猫。人のサイトで何してんだ。'],
    ['翡彩','ええやんええやん！ ちょっと借りただけやん！'],
    ['翠','返せ。'],
    ['翡彩','あっ、ちょっ、待っ……！']
  ]
};
