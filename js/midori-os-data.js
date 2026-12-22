const midoriOsData = {
  wallpaper: 'images/midori-os/kit/wallpaper.webp',
  artwork: 'images/midori-os/kit/',
  catCount: 418,
  cats: [{name: 'cat_絶対消すな.webp', src: 'images/midori-stage/cat.webp', alt: '猫の仮イラスト'}],
  privateArt: {name: '三人寄り添う温かな眠り.webp', src: 'images/midori-os/private-photo.webp', alt: 'ソファで寄り添って眠る橙、寿、菖の写真'},
  // Optional local audio paths keyed by the speaker message identifier.
  voices: {
    hello: 'audio/midori-os/desktop-entry.mp3',
    bye: 'audio/midori-os/desktop-exit.mp3',
    cat: 'audio/midori-os/cat-folder.mp3',
    mailOpen: 'audio/midori-os/midoku.mp3?v=bdf71b357b',
    trashOpen: 'audio/midori-os/trash-folder.mp3',
    private1: 'audio/midori-os/privacy.mp3',
    private3: 'audio/midori-os/nakayoshi-koyoshi.mp3'
  },
  radio: {
    artwork: 'images/midori-os/radio-station.webp',
    episodes: [
      {
        number: 1, title: '好きなタイプ', src: 'audio/midori-os/radio-01.mp3', locked: false,
        answers: [
          ['Midori', '「放っといてくれるやつ。こっちが喋りたくねぇときに無理に喋らせないし、黙って隣にいても気まずくならねぇやつ。あと、いちいち俺の機嫌を取ろうとしないやつがいい。……猫が好きなら、なお良し。」'],
          ['Dai', '「よく食べて、よく笑う人かなぁ！ 俺が作った飯をうまそうに食ってくれると嬉しいしな。あとは、しんどいときにちゃんとしんどいって言ってくれる人。好きな人には頼ってもらいたいけど、俺もたまには甘えたいしな！」'],
          ['Kotobuki', '「自分の世界を持っている方でしょうか。私の知らないことを楽しそうに話してくださる方は、とても魅力的に思いますね。あとは、くだらない冗談に付き合ってくださる方。歳を重ねても、二人で馬鹿なことをして笑っていたいものです。」'],
          ['Sho', '「えー！ 一緒にいて楽しい人！ 好きなものを好きって言える人がいいな。僕の好きなものにも興味を持ってくれたら嬉しいし、相手の好きなものもいっぱい知りたい！ あっ、でも可愛いだけじゃなくて、かっこいいって言ってくれる人がいい！」'],
          ['Tsukumo', '「私を特別なものとして扱わぬ者だろうか。何気ない話をして、同じ景色を眺め、穏やかに時を過ごせる者がよい。雨の降る日に、私が訪れることを少しばかり楽しみにしてくれていたなら……それだけで十分だ。」'],
          ['Hiiro', '「わてのことよう笑わせてくれる人やなぁ。美味いもん見つけたら半分こして、しょうもないことで一緒に笑える人！ ほんで、わてが好き勝手どっか行っても、帰ってきたら『おかえり』言うてくれる人がええな。……あ、飯は半分よりちょっと多めにくれ。」'],
          ['Gaku', '「己の意志をしっかり持っちゅう者がえいのう！ わしに物怖じせず、違うと思うたら違うと言える者じゃ。守られるばかりでなく、隣に立とうとする者には惹かれるのう。まあ、惚れた相手なら存分に甘やかしてやりたいがな！ ガハハ！」']
        ]
      },
      {
        number: 2, title: '子供の頃', src: 'audio/midori-os/radio-02.mp3', locked: false,
        answers: [
          ['Midori', '「別に。今と大して変わんねぇよ。一人で遊んでる方が楽だったし。虫とか石とか拾ってた気がする。……何だよ。」'],
          ['Dai', '「とにかく外で遊ぶのが好きだったな！ 木に登ったり、川に入ったり。腹が減ったら帰る！ そんで飯食って寝る！」'],
          ['Kotobuki', '「好奇心旺盛な子供でしたよ。大人が隠しているものほど気になりましてね。時計を分解して、元に戻せなくなったこともありました。怒られずに済む方法を考えるのも好きでしたね。」'],
          ['Sho', '「おしゃれするのが大好きだった！ 大人の靴とか勝手に履いて、鏡の前でポーズ取ってたなぁ。あと、歌ったり踊ったりするのも好きだった！」'],
          ['🍃glutengree', '「私は暗い子でした。」']
        ],
        notes: [
          '月雲・翡彩・赫空は、三人そろって幼少期の欄が空白。書き忘れかと思って聞いてみたら、三人そろって「ない」。確認は一瞬で済みました。',
          '「わてらには子供の頃ないし、今日は聞くだけやな」と翡彩。月雲は静かにうなずき、赫空は「おう！」とマイクを割りかけました。聞き役がいちばん賑やかです。'
        ]
      },
      ...Array.from({length: 8}, (_, index) => ({number: index + 3, locked: true}))
    ]
  },
  games: [
    ['PLAYER', 'MIDORI'], ['MAIN GENRE', 'FPS'], ['RANK', 'MASTER'],
    ['TOTAL PLAY TIME', '測定不能'], ['LAST LOGIN', '04:18 AM'], ['WIN RATE', '86.4%']
  ],
  achievements: ['徹夜プレイ', '味方へのため息1000回', '連続ヘッドショット', 'あと一戦詐欺', '睡眠時間削減チャレンジ'],
  music: [
    {name: 'ERROR_418.mp3', track: "418 I'm teapot"},
    {name: 'GHOST_PROTOCOL.mp3', track: 'GHOST PROTOCOL'},
    ...['01','01_fix','01_fix2','01_final','01_final_本当の最後','01_もう知らん'].map(name => ({name: 'demo_'+name+'.wav'}))
  ],
  memo: `【やること】

・猫の餌買う
・ゲームのアプデ
・橙に借りたもん返す
・猫の新しいおもちゃ買う
・ジジイのメール確認（気が向いたら）
・仕事

※上から優先順位順。

【買うもの】

・ハンバーガー
・ポテト
・猫のおやつ

【忘れんな】

橙にPC触らせるな。
前回、設定画面が全部変わった。`,
  mailCount: 418,
  mail: [
    {from:'Kotobuki', subject:'お仕事のお時間です。', body:`翠さん、おはようございます。
そろそろ起きていただけますかねぇ。

昨日のメールもご確認いただけていないようですが。

本日もよろしくお願いいたします。

追伸：ゲームはほどほどに。`},
    {from:'Dai', subject:'飯できたぞー！', body:`おーい翠！
ハンバーグ作ったぞ！

冷める前に来いよ！
あと、お前の分のデザートもあるからな！`},
    {from:'Sho', subject:'ねえねえねえねえ', body:`翠ー！！
この服どう思う！？

写真送ったから見て！
あと既読くらいつけてよ！！！`, attachment:{name:'コーデ写真',src:null}},
    {from:'Tsukumo', subject:'写真を送ってみたよ。', body:`翠、こんにちは。

人間の通信機器で写真を送れると聞いて、試してみたんだ。

ちゃんと届いているかな？`, attachment:{name:'雨雲.jpg',src:null}},
    {from:'Hiiro', subject:'腹減った', body:`翠ちゃ〜ん。

わて、今ものすごい腹減っとんねん。
なんぞ美味いもん奢ってぇな。

ええやろ？
な？
な？`},
    {from:'Gaku', subject:'無題', body:`おーい翠！

これで届いちゅうがか！？

返事せい！`}
  ],
  trash: ['本日の任務.txt','早起き計画.txt','健康的な生活習慣.pdf','師匠からの連絡.txt','やる気.exe'],
  settings: [
    {id:'motivation', name:'やる気を有効にする', initial:false, error:'やる気が見つかりません。'},
    {id:'cats', name:'猫の画像を優先表示する', initial:true},
    {id:'games', name:'ゲームのパフォーマンスを優先する', initial:true},
    {id:'mentor', name:'師匠からの通知を無視する', initial:true},
    {id:'morning', name:'早起きモード', initial:false, error:'この機能は永久に利用できません。'},
    {id:'avoid', name:'面倒事を自動回避する', initial:true}
  ],
  messages: {
    denied:'「……適当に押してりゃ開くと思ってんの？」',
    hello:'「……は？ なんでお前が俺のデスクトップ見てんの？」',
    bye:'「……満足した？ 次は勝手に入んなよ。」',
    cat:'「……何だよ。猫くらい好きでいいだろ。」',
    games:'「プレイ時間？ いちいち数えてねぇよ。」',
    private1:'「おい。そこは開くな。」',
    private2:'「……読めねぇの？ 開くなって書いてあんだろ。」',
    private3:'「…………。」\n「お前、マジで覚えとけよ。」',
    demo:'「まだ作ってねぇよ。」',
    trash:'「最初からねぇよ。」'
  }
};
