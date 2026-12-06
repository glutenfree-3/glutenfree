const burgerBeatData = {
  id: 'burger-beat',
  ghostTrack: 'music/ghost-protocol.m4a',
  track: 'music/track-03.m4a',
  chart: 'data/burger-beat-chart.json?v=chorus-onsets',
  assets: 'images/burger-beat/',
  characterVoices: 'audio/burger-beat/',
  introVoice: null,
  introLine: '……へぇ、見つけたんだ。ちょうど腹減ってたんだよ。バーガー作ってみ？',
  ingredients: {
    bunTop:'bunTop.webp', bunBottom:'bunBottom.webp', patty:'patty.webp',
    cheese:'cheese.webp', lettuce:'lettuce.webp', tomato:'tomato.webp',
    pickles:'pickles.webp', onion:'onion.webp', burger:'double.webp'
  },
  portraitFolder: 'portraits/',
  results: {
    S: ['BURGER MASTER!', 'mega'],
    A: ['DOUBLE STACK HERO!', 'triple'],
    B: ['NOT BAD!', 'double'],
    C: ['NEEDS MORE CHEESE!', 'single'],
    D: ['KITCHEN DISASTER!', 'single']
  },
  dialogue: {
    midori: {
      play: {normal:'ほら、ちゃんと積めよ。', happy:'お、いいじゃん。', excited:'その調子。肉多めで頼むわ。', worried:'……食いもんで遊ぶなよ。', streak:'お前、バーガー作ったことあんの？', bite:'お、いいじゃん。'},
      rank: {S:'お前、バーガー屋開けんじゃねぇの？ ……で、俺の分は？', A:'へぇ、なかなかやるじゃん。普通に美味そう。', B:'まあ、食えなくはねぇな。', C:'……具材どこいったんだよ。', D:'お前もう厨房入んな。'}
    },
    dai: {
      play: {normal:'よし、一緒に積もうぜ！', happy:'いいぞ、そのリズム！', excited:'うおっ、もう一段いけるぞ！', worried:'おっと、次の具を見よう！', streak:'焦んな。ひとつずつだ！', bite:'でっかいひと口、いくぞ！'},
      rank: {S:'すっげぇ！ こんな分厚いの、俺でもひと口じゃ無理だぞ！', A:'うまそうに焼けたな！ 今度はポテトも俺が揚げるよ。', B:'おっ、ちゃんと腹にたまるやつだな。いただきます！', C:'惜しい！ 次は肉から順番にいってみようぜ。', D:'大丈夫だって。俺も最初はひっくり返したからな！'}
    },
    kotobuki: {
      play: {normal:'では、一段ずつ参りましょう。', happy:'おや、いい手つきですね。', excited:'見事です。もう一段、どうぞ。', worried:'おっと、お皿の外でしたね。', streak:'一拍おいて、仕切り直しです。', bite:'さて、お味見と参りましょう。'},
      rank: {S:'実にお見事。この一皿なら、私も帽子を取って拍手しますよ。', A:'なかなか粋な一皿です。席をひとつ予約しても？', B:'上出来です。お茶請けには少々大きいですがね。', C:'具材も少々、足並みが乱れたようですね。もう一曲いかがです？', D:'おやおや、厨房まで踊り出しましたか。まずはお皿を戻しましょう。'}
    },
    sho: {
      play: {normal:'かわいく積んじゃお〜！', happy:'おっ、いい感じじゃん！', excited:'えっ、まだ積めるの！？', worried:'あっ、レタス逃げた！', streak:'だいじょぶ、次で取り返そ！', bite:'わー、ひと口ちょうだい！'},
      rank: {S:'やった〜！ これ絶対撮る！ 食べるのは写真のあとね！', A:'めっちゃいいじゃん！ チーズのとこ、もうひと口ほしいな〜。', B:'お、ちゃんとできてる！ 半分こしよっか？', C:'ちょっと傾いてるけど、かわいいからアリ！ 次はまっすぐね。', D:'あはは、具材が自由すぎる！ もう一回、いっしょにやろ！'}
    },
    tsukumo: {
      play: {normal:'ひとつずつ重ねるんだね。', happy:'おや、うまく重なったね。', excited:'ずいぶん高くなったねえ。', worried:'ああ、落ちてしまったね。', streak:'大丈夫。次の拍を待とうか。', bite:'これはどうやって頬張るんだい？'},
      rank: {S:'立派なものができたね。人はこれをひと口で食べるのかい？', A:'いい香りだねえ。せっかくだし、一緒に食べていかないかい？', B:'きれいに重なったね。パンと肉は、こうして食べるんだね。', C:'具材というのは案外よく滑るんだね。もう一度見せてくれるかい？', D:'おや、皿の上がずいぶん静かだね。次は具材をよく見てみようか。'}
    },
    hiiro: {
      play: {normal:'ほな、腹いっぱい積もか！', happy:'ええやん、ええやん！', excited:'もっとや！ 天井までいこ！', worried:'あっ、チーズが逃げよった！', streak:'焦らんでええ、次や次！', bite:'味見はわてに任しとき！'},
      rank: {S:'大盛りどころやないな！ わての分、てっぺんから取ってええ？', A:'ええ匂いや〜！ ほな、味見はわてが引き受けたるわ。', B:'ええやん、これならおやつにちょうどええわ！', C:'もうちょい積めそうやな。わて、まだお腹空いとるで？', D:'なんや、具材まで食べ歩きに出かけよったで。ほな、作り直そか！'}
    },
    gaku: {
      play: {normal:'ほい、どんと積んでみい！', happy:'おう、ええ調子やき！', excited:'ガッハッハ！ まだ積めるぞ！', worried:'おっと、落としたか！', streak:'なんちゃあ心配いらん！', bite:'おう、でかい口でいくぞ！'},
      rank: {S:'ガッハッハ！ こりゃあ宴会の主役や！ みんな呼んでこい！', A:'よう積んだな！ 次はわしが肉を焼いちゃるき。', B:'うん、しっかり肉の味がする！ わしはこれで十分やぞ。', C:'おっと、具がちくと足らんのう。肉ならまだあるぞ！', D:'ガッハッハ、派手に散らかしたのう！ ほい、もう一丁いくぞ！'}
    }
  },
  milestones: {5:'DOUBLE STACK',10:'TRIPLE STACK',20:'MEGA STACK',30:'MONSTER STACK',50:'STACK OVERFLOW'},
  // [pitches, spacing, duration, gain]; override a cue with an audio URL if needed.
  sounds: {
    boot:[[196,392,784],.07,.18,.05], tick:[[440],.03,.10,.06], start:[[660,880],.04,.14,.05],
    PERFECT:[[920],.02,.075,.038], GREAT:[[680],.02,.075,.032], GOOD:[[550],.02,.07,.026],
    MISS:[[145],.02,.075,.017], combo:[[523,659,784],.04,.12,.041], results:[[392,523,659,784],.07,.19,.048]
  }
};
