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
  portraits: {normal:'normal.webp', happy:'happy.webp', excited:'excited.webp', miss:'miss.webp'},
  results: {
    S: ['BURGER MASTER!', 'お前、バーガー屋開けんじゃねぇの？ ……で、俺の分は？', 'excited', 'mega'],
    A: ['DOUBLE STACK HERO!', 'へぇ、なかなかやるじゃん。普通に美味そう。', 'happy', 'triple'],
    B: ['NOT BAD!', 'まあ、食えなくはねぇな。', 'happy', 'double'],
    C: ['NEEDS MORE CHEESE!', '……具材どこいったんだよ。', 'normal', 'single'],
    D: ['KITCHEN DISASTER!', 'お前もう厨房入んな。', 'miss', 'single']
  },
  milestones: {5:'DOUBLE STACK',10:'TRIPLE STACK',20:'MEGA STACK',30:'MONSTER STACK',50:'STACK OVERFLOW'},
  // [pitches, spacing, duration, gain]; override a cue with an audio URL if needed.
  sounds: {
    boot:[[196,392,784],.07,.18,.05], tick:[[440],.03,.10,.06], start:[[660,880],.04,.14,.05],
    PERFECT:[[920],.02,.075,.038], GREAT:[[680],.02,.075,.032], GOOD:[[550],.02,.07,.026],
    MISS:[[145],.02,.075,.017], combo:[[523,659,784],.04,.12,.041], results:[[392,523,659,784],.07,.19,.048]
  }
};
