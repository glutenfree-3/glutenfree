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
  theme: {title:'わての天下', src:'audio/joker-jack/wate-no-tenka-finale.m4a', loop:false},
  voices: {
    reveal:'audio/joker-jack/fanfare.mp3',
    enter:'audio/joker-jack/joker-time.mp3',
    exit:'audio/joker-jack/exit.mp3'
  },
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
    Midori:[
      "猫好きのゲーム廃人や。朝は機嫌悪いし、口を開けば憎まれ口ばっかりやけど、猫の姿で近づいたら面白いほどちょろいで。",
      "なんやかんや言いながら世話も焼いてくれるし、根は悪ないんよ。あんなクソでかいハンマー振り回しとるくせに、猫を撫でる手つきはえらい優しいねん。あ、これ本人には内緒やで。バレたらわてがしばかれる。"
    ],
    Dai:[
      "美味い飯を作ってくれる、でっかい兄ちゃんや！",
      "筋肉も立派やけど、わてはあの料理の腕をもっと評価すべきやと思うねん。甘いもんも好きやから、おやつ仲間としても申し分なし！ そんだけ強いのに注射が苦手っちゅうんが、またおもろいやろ？ わてのお腹の平和を守る英雄や。毎日三食、おやつ付きで世話してくれてもええんやで？"
    ],
    Kotobuki:[
      "いつもニコニコしとる、おもろいおっちゃんや。",
      "上品な喋り方しとるけど、なかなかえげつない冗談も言いよるで。翠にクソジジイ呼ばわりされても笑うとるあたり、ただもんやないわ。せやけど、ほんまに怒らせたらあかん。笑顔のまんま空気が凍るねん。わてかて空気ぐらい読むで？ 都合の悪いときは読まんけどな！"
    ],
    Sho:[
      "可愛いもん好き仲間や！ おしゃれやし愛嬌もあるし、一緒に遊んどったら時間なんぼあっても足らへんわ。",
      "年上連中にも物怖じせぇへんところが、またええねん。可愛い顔してヌンチャクぶん回すんやから、人は見かけによらんなぁ。今度一緒に美味いもん巡りでもしよか！ あ、わての分まで食べたらあかんで。友情と飯は別問題や。"
    ],
    Tsukumo:[
      "雨降らすでっかい神さんや。見た目はごっついのに、喋ってみたらえらい穏やかなお人でな。",
      "人間のやることに興味津々なんがおもろいねん。翠のことになると、ちょいと世話焼きすぎな気もするけどなぁ。ところで月雲はん、わてが出かける日ぐらい晴れにしてくれへん？ ……それは管轄外？ ほな、傘貸してぇな。"
    ],
    Hiiro:[
      "お待たせしました！ 容姿端麗、才色兼備、天下無敵、愛嬌満点、非の打ち所があらへんスーパー化け猫、翡彩様のご登場やで〜！",
      "このホームページの新しい管理人にして、みんなのヒーロー！ 頭脳明晰、品行方正、ついでに食欲旺盛！ いやぁ、我ながら完璧すぎて困ってまうわ。ファンレターも差し入れも年中無休で受付中やで！ ほな、存分にわての魅力を堪能してってな！ ……誰や、自己評価高すぎる言うたん。"
    ],
    Gaku:[
      "声でかい。身体でかい。笑い声もでかい。とにかく何もかも規格外の火の神さんや。",
      "豪快やし気前もええし、細かいこと気にせぇへんから付き合いやすいで。火ぃ自在に操れるんやったら、焼き魚も焼き肉もお手のもんやろ？ 今度わてと宴会でもせぇへん？ 食材は持ってくさかい、焼くんは頼んだで！ ……神様を調理器具扱いすなって？ ええやんか！"
    ]
  },
  quips: ['腹減ってへん？','わてのサイト、なかなかええやろ？','ちょいと茶ぁしばいていかへん？','翠には内緒やで！','なんや、まだ見とるんかいな！','管理人っちゅうんも案外おもろいなぁ。','美味いもんの差し入れ、待っとるで〜！'],
  revealLine: 'ぱんぱかぱーん！'
};
