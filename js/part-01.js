
let homeVisuals = gfArtworkOrder.home;
const artworkOrderRequest = gfArtworkOrder.load().catch(() => ({}));
const midoriAccent = '#c8ff46';
const kotobukiAccent = '#ffd365';
const tracks = [
  {
    src:'music/ghost-protocol.m4a?v=level-1db',
    title:'GHOST PROTOCOL',
    accent:midoriAccent,
    lyricTiming:ghostProtocolTiming,
    lyricClues: new Set([
      // 2P palette.
      '右　右　左　右',
      // Character hold voices.
      '愛想のねぇ顔に指を置いて',
      '三秒経っても離さねぇ',
      // Secret Select color sequence.
      '緑が欠伸　橙が笑う',
      '黄色が企み　紫が踊る',
      '灰色の雨に翡翠が跳ねて',
      '赤が燃えれば　やかましい',
      // MIDORI_OS.
      '四番目の傷　一番目の鍵',
      '八番目には何がある？',
      // Joker Time.
      '道化師のカードを裏返せば',
      '笑ってんのはどっちだろうな',
      // Ocean Archive.
      '頭上に刻まれたあの名前',
      '五度叩けば綻びる',
      '深い水底　逆さまの空',
      // Burger Beat.
      '鳴り始めから七秒目',
      '音を殺せば息をする'
    ]),
    lyrics:`……何探してんの？
そこには何もねぇよ。

……なんてな。

行儀よく並んだ電子の箱
まともなフリして中身は異常
見たまんまを信じるなんて
随分と素直に育ったな

右　右　左　右
意味のない足跡が残る
無駄な動きも悪くねぇ
効率厨には分かんねぇか

愛想のねぇ顔に指を置いて
三秒経っても離さねぇ
そんなに俺が気になるか？

……変わった趣味してんな。

Guess what? Guess what?
何が見えてんだ？
目ん玉ついてりゃ見えるのか？

Not quite! Nice try!
惜しくもねぇよ
賢い頭が泣いてんぞ

Dig it up, dig it up
その薄っぺらい画面の奥
何もねぇって決めつけんな

……あるとも言ってねぇけど。

緑が欠伸　橙が笑う
黄色が企み　紫が踊る
灰色の雨に翡翠が跳ねて
赤が燃えれば　やかましい

四番目の傷　一番目の鍵
八番目には何がある？
道化師のカードを裏返せば
笑ってんのはどっちだろうな


Guess what? Guess what?
何を信じてんだ？
都合のいいもんばっか見て

Not quite! Nice try!
まだ分かんねぇの？
まあ俺には関係ねぇけど

Dig it up, dig it up
綺麗に並べた嘘の中
ひとつくらいは本物かもな

……さあね。

頭上に刻まれたあの名前
五度叩けば綻びる
足元から崩れる境界
深い水底　逆さまの空

鳴り始めから七秒目
音を殺せば息をする
死んだはずの電子の声が
お前の耳元で笑ってる

……へぇ。
意外とやるじゃん。

Guess what? Guess what?
全部見つけたか？
見落としたもんはねぇのか？

Not quite! Nice try!
満足したなら
それで終わりでいいんじゃねぇ？

Dig it up, dig it up
七つのノイズが消える頃
最後に残ったその答え

……俺に聞くなよ。


しかしまあ……
こんなもんによく付き合うな。

嫌いじゃねぇよ。
そういう暇人。`
  },
  {src:'music/track-01.m4a', title:'403 Forbidden', accent:midoriAccent},
  {src:'music/track-02.m4a', title:'404 Not Found', accent:midoriAccent},
  {
    src:'music/track-03.m4a',
    title:'Double Stack Attack!',
    accent:midoriAccent,
    lyricTiming:doubleStackAttackTiming,
    lyricsLanguage:'en',
    lyrics:`Welcome to the burger show!
（バーガーショーへようこそ！）

Yeah, yeah...
（はいはい……）
Make it double.
（ダブルで頼む。）

Neon lights and a checkered floor
（ネオンの光にチェッカー柄の床）
I walk in hungry, asking for more
（腹を空かせて店に入り、もっとくれと注文する）
One big burger, fries on the side
（でっかいバーガーひとつ、ポテトも添えて）
Got a little monster living inside
（腹の中には小さな怪物が住んでいる）

Pickles, onions, extra cheese
（ピクルス、オニオン、チーズ増し）
Stack it up as high as you please
（好きなだけ高く積み上げてくれ）
Don't need a smile, don't need a chat
（笑顔も世間話もいらねぇ）
Just put that burger where I'm at
（そのバーガーを俺の目の前に置いてくれ）

One, two, three, four!
（1、2、3、4！）
Keep 'em coming, give me more!
（どんどん持ってこい、もっとくれ！）
Five, six, seven, eight!
（5、6、7、8！）
Don't you dare touch my plate!
（俺の皿に手ぇ出すんじゃねぇぞ！）

Double stack attack!
（ダブル・スタック・アタック！）
Ain't no turning back!
（もう後戻りはできねぇ！）
Cheese dripping down
（チーズがとろーり滴って）
And I'm loving it like that!
（これがたまんねぇんだ！）

Big bite, all right!
（ガブッとひと口、最高だ！）
Gonna eat all night!
（一晩中食い続けてやる！）
Give me one more burger
（バーガーをもうひとつくれ）
And I'll call it a night!
（そしたら今日はおしまいだ！）

...Nah, make it five.
（……いや、5個にして。）

Ketchup stains on my black hoodie
（黒いパーカーにケチャップのシミ）
Don't look at me, I'm feeling good
（こっち見んなよ、いい気分なんだから）
Milkshake cold and the grill's on fire
（冷たいシェイクに、燃え盛るグリル）
Another cheeseburger's my desire
（チーズバーガーがもうひとつ欲しい）

They say, "Hey man, you had enough!"
（「おい、もう十分食っただろ！」って言われる）
I say, "Shut up, bring the stuff."
（俺は言う。「うるせぇ、さっさと持ってこい。」）
No fancy dinner, no champagne
（洒落たディナーもシャンパンもいらねぇ）
Just beef and cheese inside my brain
（頭の中は牛肉とチーズでいっぱいだ）

Sir, that's your tenth burger.
（お客様、そちらで10個目のバーガーです。）
...And?
（……で？）
Would you like a salad?
（サラダはいかがですか？）
...Get out.
（……失せろ。）

Double stack attack!
（ダブル・スタック・アタック！）
Ain't no turning back!
（もう後戻りはできねぇ！）
Cheese dripping down
（チーズがとろーり滴って）
And I'm loving it like that!
（これがたまんねぇんだ！）

Big bite, all right!
（ガブッとひと口、最高だ！）
Gonna eat all night!
（一晩中食い続けてやる！）
Give me one more burger
（バーガーをもうひとつくれ）
And I'll call it a night!
（そしたら今日はおしまいだ！）

...Nah, make it five.
（……いや、5個にして。）

Thank you for your order!
（ご注文ありがとうございました！）
...Same time tomorrow.
（……明日も同じ時間にな。）`
  },
  {
    src:'music/track-04.m4a',
    title:"418 I'm teapot",
    accent:midoriAccent,
    lyricTiming:teapotTiming,
    lyricsLanguage:'en',
    lyrics:`i'm teapot
（俺はティーポット）

Request received.
（リクエストを受信しました。）
Processing...
（処理中……）
Coffee?
（コーヒー？）
...Seriously?
（……マジで？）

Push the button, watch it blink
（ボタンを押せばランプが点滅）
One more second, let me think
（もう1秒くれ、ちょっと考える）
Wrong machine, wrong command
（機械もコマンドも間違ってる）
Got a teacup in my hand
（俺の手にあるのはティーカップ）

B-tss, ka-tss, b-b-bap!
（ブッツ、カッツ、バババッ！）
T-k-tk, pshh, ka-bap!
（タカタカ、プシュー、カバッ！）

Wrong request.
（リクエストが違います。）
Wrong address.
（アドレスが違います。）
Try again?
（再試行しますか？）
...I guess.
（……まあ、いいけど。）

Four-one-eight!
（4・1・8！）
I'm a teapot, not your fate
（俺はティーポット、お前の運命じゃねぇ）
Four-one-eight!
（4・1・8！）
Wrong request, you're running late
（リクエストが違うぞ、時間がなくなるぜ）

Tip me over, watch me pour
（俺を傾けりゃ、お茶が注がれる）
Don't come knocking anymore
（もうノックしてくんな）
Four-one-eight!
（4・1・8！）
Can't make coffee. Close the door.
（コーヒーは作れねぇ。ドア閉めろ。）

Loading, loading, round we go
（ロード中、ロード中、ぐるぐる回る）
Steam is rising, nice and slow
（湯気がゆっくり立ち上る）
You want coffee? That's a shame
（コーヒーが欲しい？ そりゃ残念だったな）
Read the label, play the game
（ラベルを読めよ、ルールくらい守れ）

Access granted?
（アクセス許可？）
Nope.
（却下。）
System ready?
（システム準備完了？）
Nope.
（まだ。）
Coffee brewing?
（コーヒー抽出中？）
...Nope.
（……違ぇよ。）

Four-one-eight!
（4・1・8！）
I'm a teapot, not your fate
（俺はティーポット、お前の運命じゃねぇ）
Four-one-eight!
（4・1・8！）
Wrong request, you're running late
（リクエストが違うぞ、時間がなくなるぜ）

Tip me over, watch me pour
（俺を傾けりゃ、お茶が注がれる）
Don't come knocking anymore
（もうノックしてくんな）
Four-one-eight!
（4・1・8！）
Can't make coffee. Close the door.
（コーヒーは作れねぇ。ドア閉めろ。）

Error four-one-eight.
（エラー4・1・8。）
I'm a teapot.
（俺はティーポットだ。）
...Deal with it.
（……諦めろ。）`
  },
  {
    src:'music/track-05.m4a',
    title:'WELCOME.exe',
    accent:midoriAccent,
    lyricTiming:welcomeExeTiming,
    lyrics:`……あ、いらっしゃい。
待ってねぇけど、待ってたよ。
まあ、好きに遊んでけ。


ピカピカ光る　怪しい入口
ピコピコ騒ぐ　愉快な電子音
コイン一枚　放り込んで
退屈なんかは置いていけ

右　左　上　下
好きなボタンを押してみな
何が起きるか知らねぇけど
……たぶん大丈夫。

Welcome! Welcome!
イカれた遊び場へようこそ
Ding Dong! Tick Tack!
まともな時間は忘れちまえ
Round and round, one more time!
飽きるまで遊んでけ
……ああ、歓迎してるって。


残機ゼロでも　ご愛嬌
バグも仕様ってことにしよう
あと一回？　はいはいどうぞ
懲りねぇ奴は嫌いじゃねぇよ

あ、そこ押すな。
……遅ぇよ。


Welcome! Welcome!
デタラメ仕掛けの遊び場へ
Ding Dong! Tick Tack!
時計の針も狂い出す
Round and round, one more time!
帰る時間はお好きにどうぞ
……もう一回やってく？


んじゃ、ごゆっくり。
……楽しんでけよ。`
  },
  {
    src:'music/click-click-bang.m4a',
    title:'Click, click, bang!',
    accent:kotobukiAccent,
    lyricsLanguage:'en',
    lyricTiming:clickClickBangTiming,
    lyrics:`Ah, good evening.
(ああ、こんばんは。)
Shall we?
(それでは、参りましょうか？)

Polished shoes on a checkered floor
(磨き上げた靴で、市松模様の床を踏む)
One, two, three, then a little more
(ワン、ツー、スリー。さあ、もう少し)
Silver smile and a velvet tone
(銀色にきらめく微笑みと、ベルベットのような声)
You should know you're not alone
(お一人ではないこと、お忘れなく)

Cards on the table, bets are high
(テーブルに並ぶカード、賭け金は高く)
Watch that twinkle in my eye
(この目の輝きを、どうぞお見逃しなく)
Take your chances, roll the dice
(運を試して、賽を振ってごらんなさい)
Good manners come at quite a price
(礼儀というものには、それなりの代償が伴います)

Oh, my dear, don't lose your head
(おやおや、どうか取り乱さずに)
Mind the little things I've said
(私の申し上げたことを、お忘れなきよう)
No need to run, no need to shout
(逃げる必要も、叫ぶ必要もありません)
The band will play it all right out
(楽団が最後まで、きちんと奏でてくれますから)

Click, click, bang!
Let the trumpets sing
(さあ、トランペットを響かせましょう)
Step to the left, let the whole room swing
(左へ一歩、部屋中をスウィングさせて)
Tip your hat, take a bow
(帽子を傾け、優雅に一礼)
Who's the lucky gentleman now?
(さて、幸運な紳士はどなたでしょう？)

Click, click, bang!
What a charming little game
(なんとも愉快な遊びですね)
Every step, another name
(一歩踏み出すたび、また一人)
Keep your rhythm, hold on tight
(リズムを崩さず、しっかりついてきてください)
We could dance all through the night!
(夜が明けるまで、踊り明かしましょう！)

A little chaos, a little class
(少しの混沌と、少しの気品)
Watch the trouble come to pass
(騒ぎが過ぎ去る様を、ご覧ください)
Two quick flashes, one last spin
(二つの閃光、最後のひと回り)
Tell me, darling, shall we begin?
(さて、そろそろ始めましょうか？)

A gentleman never raises his voice.
(紳士たるもの、決して声を荒らげません。)
He simply makes his point.
(ただ、言うべきことを伝えるだけです。)

Now then...
(さて、と……)
Where were we?
(どこまでお話ししましたっけ？)

Click, click, bang!
Let the trumpets sing
(さあ、トランペットを響かせましょう)
Step to the left, let the whole room swing
(左へ一歩、部屋中をスウィングさせて)
Tip your hat, take a bow
(帽子を傾け、優雅に一礼)
Who's the lucky gentleman now?
(さて、幸運な紳士はどなたでしょう？)

Click, click, bang!
What a charming little game
(なんとも愉快な遊びですね)
Every step, another name
(一歩踏み出すたび、また一人)
Keep your rhythm, hold on tight
(リズムを崩さず、しっかりついてきてください)
We could dance all through the night!
(夜が明けるまで、踊り明かしましょう！)

Well, that was delightful.
(いやはや、実に楽しいひとときでした。)
Thank you for the dance.
(お付き合いいただき、ありがとうございました。)`
  },
  {
  "src": "music/besties.m4a",
  "title": "BESTIES™",
  "accent": "#c2ff01",
  "lyricsLanguage": "en",
  "lyricTiming": [
    [
      9.519,
      11.758
    ],
    [
      11.758,
      13.406
    ],
    [
      13.406,
      15.363
    ],
    [
      15.363,
      17.557
    ],
    [
      17.557,
      20.03
    ],
    [
      22.237,
      24.776
    ],
    [
      24.776,
      27.44
    ],
    [
      29.874,
      32.552
    ],
    [
      32.552,
      34.892
    ],
    [
      34.892,
      37.266
    ],
    [
      37.266,
      42.031
    ],
    [
      42.031,
      43.979
    ],
    [
      43.979,
      47.182
    ],
    [
      47.182,
      50.628
    ],
    [
      50.628,
      53.054
    ],
    [
      53.054,
      55.926
    ],
    [
      55.926,
      59.884
    ],
    [
      59.884,
      63.403
    ],
    [
      63.403,
      66.84
    ],
    [
      71.805,
      73.905
    ],
    [
      73.905,
      75.365
    ],
    [
      75.365,
      77.592
    ],
    [
      77.592,
      79.332
    ],
    [
      79.332,
      81.077
    ],
    [
      81.077,
      83.009
    ],
    [
      83.009,
      85.329
    ],
    [
      85.329,
      88.172
    ],
    [
      88.172,
      91.556
    ],
    [
      91.556,
      93.993
    ],
    [
      93.993,
      96.87
    ],
    [
      96.87,
      100.849
    ],
    [
      100.849,
      104.365
    ],
    [
      104.365,
      107.599
    ],
    [
      107.599,
      111.818
    ],
    [
      111.818,
      115.426
    ],
    [
      115.426,
      119.473
    ],
    [
      119.473,
      123.913
    ],
    [
      123.913,
      125.904
    ],
    [
      125.904,
      128.138
    ],
    [
      128.138,
      131.134
    ],
    [
      131.134,
      133.977
    ],
    [
      133.977,
      137.799
    ],
    [
      137.799,
      140.846
    ],
    [
      140.846,
      144.249
    ],
    [
      144.249,
      147.242
    ],
    [
      147.242,
      150.993
    ],
    [
      150.993,
      154.42
    ],
    [
      162.469,
      164.116
    ],
    [
      164.116,
      167.266
    ],
    [
      167.266,
      169.25
    ]
  ],
  "lyrics": "Oh, look.\nI'm number one.\nShould I call my mom?\n\nGold little crown on a JPEG head\nGuess I meant a lot with the shit I said\nHalf of it was “yeah,” half of it was “nah”\nThe rest was me correcting your grammar\n\nTwelve little faces in a colorful frame\nEverybody tagging everybody by name\n“Couldn't have made it through the year without you”\nMan, I was on the can when I wrote you\n\nClick, click, congratulations\nWhat a touching calculation\n\nSince when does often mean close?\nWho the hell decided that?\nYou can count every word I post\nWhat the f**k do you know about me from that?\nSmile for the screenshot, strike a pose\nSince when does often mean close?\n\nYou've got a whole damn group chat\nWhat's the timeline for?\nNeed a couple hundred strangers\nStanding at the door?\nInside jokes with a welcome sign\nFront-row seats to a private life\nGo ahead, have a little fun\nWhy's the audience everyone?\n\nSince when does often mean close?\nWho the hell decided that?\nYou can count every word I post\nWhat the f**k do you know about me from that?\nSmile for the screenshot, strike a pose\nSince when does often mean close?\n\nThere's a guy I haven't texted since July\nHe'd pick up on the first ring at five\nWouldn't ask me where I've been\nHe'd just say, “Where are you? I'm coming.”\nDidn't make the list.\nImagine that.\n\nSince when does often mean close?\nKeep your little plastic crown\nSome of the ones that matter most\nAren't the ones you get to count\nSmile for the screenshot, strike a pose\nI'm number one and you don't even know\nHow I take my coffee\n\nSince when does often mean close?\n\nAnyway.\nYou tagged me three times.\nPretty good start for next year."
}
];
const stage = document.getElementById('stage');
homeVisuals.forEach(v=>{
  const d=document.createElement('div');
  d.className='slide';
  if(v.portraitFocus)d.style.setProperty('--home-portrait-focus',v.portraitFocus);
  const source=v.displaySrc??v.src;
  d.innerHTML=`<img class="main" src="${source}" alt="${v.name}"><img class="blur" src="${source}" alt="">`;
  stage.appendChild(d);
});
let slides=[...stage.querySelectorAll('.slide')];
const vcode=document.getElementById('vcode');
let visualIndex=Math.floor(Math.random()*homeVisuals.length);
function showVisual(i){
  visualIndex=(i+homeVisuals.length)%homeVisuals.length;
  slides.forEach((s,idx)=>s.classList.toggle('active', idx===visualIndex));
  vcode.textContent=homeVisuals[visualIndex].code;
}
showVisual(visualIndex);
artworkOrderRequest.then(order=>{
  if(!order.home?.length)return;
  const slidesBySource=new Map(homeVisuals.map((artwork,index)=>[artwork.src,slides[index]]));
  homeVisuals=gfArtworkOrder.arrange(homeVisuals,order.home);
  slides=homeVisuals.map(artwork=>slidesBySource.get(artwork.src));
  showVisual(0);
});
let homeVisualTimer;
function restartHomeVisualRotation(){
  clearInterval(homeVisualTimer);
  homeVisualTimer=setInterval(()=>showVisual(visualIndex+1),3000);
}
restartHomeVisualRotation();

const bgm=document.getElementById('bgm');
const trackTitle=document.getElementById('trackTitle');
const musicBtn=document.getElementById('musicBtn');
const bgmHint=document.getElementById('bgmHint');
const musicArcade=document.getElementById('musicArcade');
const sfxToggle=document.getElementById('sfxToggle');
const miniVolumeToggle=document.getElementById('miniVolumeToggle');
const miniVolumePanel=document.getElementById('miniVolumePanel');
const sfxSettingKey='glutenfree:interface-sfx';
const menuEffectBuses=new WeakMap();
let sfxEnabled=true;
try { sfxEnabled=localStorage.getItem(sfxSettingKey)!=='off'; } catch {}
sfxToggle.setAttribute('aria-pressed',String(sfxEnabled));
const characterVoice=new Audio();
characterVoice.preload='none';
characterVoice.volume=.65;
const lastTrackKey='glutenfree:last-bgm';
let currentTrack;
let activated=false;
let movieAudioState;
let temporaryBgm;
let activeSection='home';
let actx;
let automaticBgmPending=false;

function setupHomeVideo(){
  const home=document.getElementById('home');
  const video=document.getElementById('homeVideo');
  const controls=document.getElementById('homeVideoControls');
  const playButton=document.getElementById('homeVideoPlay');
  const soundButton=document.getElementById('homeVideoSound');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const portraitViewport=matchMedia('(max-width: 700px) and (orientation: portrait)');
  const extraScreens=['extraGate','extraWorld','extraBoot'].map(id=>document.getElementById(id));
  let visible=false;
  let wantVideo=!motion.matches;
  let pausedByUser=false;
  let resumeBgm=false;
  let portraitFailed=false;

  function extraIsOpen(){
    return extraScreens.some(screen=>!screen.hidden);
  }

  function muteVideo(){
    video.muted=true;
    soundButton.setAttribute('aria-pressed','false');
    if(resumeBgm&&!extraIsOpen()&&document.body.dataset.siteMode!=='joker'&&!document.querySelector('dialog[open]')){
      playTrack();
    }
    resumeBgm=false;
  }

  function showSlides(){
    wantVideo=false;
    video.pause();
    muteVideo();
    home.classList.remove('has-hero-video');
    playButton.textContent='PLAY VIDEO';
    soundButton.hidden=true;
    restartHomeVisualRotation();
  }

  function syncVideo(){
    if(!visible || document.hidden || !wantVideo || pausedByUser ||
       document.body.dataset.siteMode==='joker' || extraIsOpen() || document.querySelector('dialog[open]')){
      video.pause();
      muteVideo();
      return;
    }
    const portrait=portraitViewport.matches&&!portraitFailed;
    const source=portrait?video.dataset.portraitSrc:video.dataset.src;
    if(video.getAttribute('src')!==source){
      const time=video.ended?0:video.currentTime;
      video.src=source;
      video.currentTime=time;
    }
    if(video.paused)video.play().catch(error=>{
      if(error.name==='AbortError'||video.getAttribute('src')!==source)return;
      if(error.name==='NotAllowedError'&&!video.muted){
        muteVideo();
        syncVideo();
      }else showSlides();
    });
  }

  video.addEventListener('playing',()=>{
    home.classList.add('has-hero-video');
    clearInterval(homeVisualTimer);
    playButton.textContent='PAUSE VIDEO';
    soundButton.hidden=false;
    soundButton.disabled=false;
  });
  video.addEventListener('pause',()=>{
    playButton.textContent='PLAY VIDEO';
    soundButton.disabled=true;
  });
  video.addEventListener('ended',showSlides);
  video.addEventListener('error',()=>{
    if(video.getAttribute('src')===video.dataset.portraitSrc){
      portraitFailed=true;
      syncVideo();
      return;
    }
    showSlides();
    controls.hidden=true;
  });
  bgm.addEventListener('play',()=>{
    resumeBgm=false;
    muteVideo();
  });
  playButton.addEventListener('click',()=>{
    if(!video.paused){
      pausedByUser=true;
    }else{
      pausedByUser=false;
      wantVideo=true;
    }
    syncVideo();
  });
  soundButton.addEventListener('click',()=>{
    if(!video.muted){
      muteVideo();
      return;
    }
    if(video.paused)return;
    resumeBgm=!bgm.paused;
    bgm.pause();
    video.muted=false;
    soundButton.setAttribute('aria-pressed','true');
  });

  bindHeroSwipe(home,step=>{
    if(document.body.dataset.siteMode==='joker')return;
    showSlides();
    showVisual(visualIndex+step);
  });
  portraitViewport.addEventListener('change',syncVideo);
  motion.addEventListener('change',()=>{if(motion.matches)showSlides();});
  document.addEventListener('visibilitychange',syncVideo);
  document.addEventListener('toggle',event=>{
    if(event.target instanceof HTMLDialogElement)syncVideo();
  },true);
  const observer=new MutationObserver(syncVideo);
  observer.observe(document.body,{attributes:true,attributeFilter:['data-site-mode']});
  for(const screen of extraScreens)observer.observe(screen,{attributes:true,attributeFilter:['hidden']});
  new IntersectionObserver(([entry])=>{
    visible=entry.intersectionRatio>=.35;
    syncVideo();
  },{threshold:.35}).observe(home);
  controls.hidden=false;
}

function AC(){ actx ||= new (window.AudioContext||window.webkitAudioContext)(); return actx; }

const audioArchive=createAudioArchive({
  root:musicArcade,
  audio:bgm,
  tracks,
  getAudioContext:AC,
  initialVolume:.5,
  playEffect:playInterfaceSound,
  openTrack(index){
    if(temporaryBgm)return;
    playInterfaceSound('confirm');
    activated=true;
    if(currentTrack!==index)loadTrack(index);
    playTrack();
  }
});

audioArchive.watchVoiceDucking(characterVoice);

document.getElementById('archivePrevious').addEventListener('click',()=>document.getElementById('prevTrack').click());
document.getElementById('soundTestPlay').addEventListener('click',event=>toggleMusic(event.currentTarget));
document.getElementById('archiveNext').addEventListener('click',()=>playRelativeTrack(1,audioArchive.shuffled()));

function initialTrack(){
  try{
    const previousSource=sessionStorage.getItem(lastTrackKey);
    const previousIndex=tracks.findIndex(track=>track.src===previousSource);
    if(previousIndex>=0 && tracks.length>1)return randomOtherTrack(previousIndex);
  }catch{
    // Playback still works when browser storage is unavailable.
  }
  return 0;
}

function loadTrack(idx){
  if(temporaryBgm)return;
  currentTrack=idx;
  const track=tracks[idx];
  bgm.pause();
  bgm.src=track.src;
  bgm.load();
  trackTitle.textContent=track.title;
  trackTitle.title=track.title;
  audioArchive.select(idx);
  try{sessionStorage.setItem(lastTrackKey,track.src);}catch{}
}

function setTemporaryTrackControls(locked){
  for(const id of ['prevTrack','nextTrack'])document.getElementById(id).disabled=locked;
}

function beginTemporaryBgm(theme){
  if(temporaryBgm||!theme?.src)return;
  temporaryBgm={
    index:currentTrack,time:bgm.currentTime,loop:bgm.loop,
    playing:movieAudioState?.resume ?? (!bgm.paused&&!bgm.ended)
  };
  bgm.pause();
  bgm.loop=theme.loop??true;
  bgm.src=theme.src;
  bgm.load();
  trackTitle.textContent=theme.title;
  trackTitle.title=theme.title;
  audioArchive.setTemporaryTrack(theme);
  setTemporaryTrackControls(true);
  playTrack();
}

function endTemporaryBgm(){
  const saved=temporaryBgm;
  if(!saved)return;
  temporaryBgm=null;
  bgm.loop=saved.loop;
  loadTrack(saved.index);
  bgm.currentTime=saved.time;
  audioArchive.setTemporaryTrack();
  setTemporaryTrackControls(false);
  // Give another open media surface the original soundtrack to restore.
  if(movieAudioState)movieAudioState.resume=saved.playing;
  else if(document.getElementById('midoriOs').open){
    document.dispatchEvent(new CustomEvent('site:temporary-bgm-restored',{detail:saved}));
  }else if(saved.playing&&!document.querySelector('#extraGate:not([hidden]),#extraWorld:not([hidden]),#extraBoot:not([hidden])'))playTrack();
}

function randomOtherTrack(index){
  const offset=1+Math.floor(Math.random()*(tracks.length-1));
  return (index+offset)%tracks.length;
}

function nextTrackIndex(offset,shuffle){
  if(shuffle)return randomOtherTrack(currentTrack);
  return (currentTrack+offset+tracks.length)%tracks.length;
}

function advanceTrack(){
  if(temporaryBgm)return;
  loadTrack(nextTrackIndex(1,audioArchive.shuffled()));
  playTrack();
}

function playRelativeTrack(offset,shuffle=false){
  if(temporaryBgm)return;
  activated=true;
  loadTrack(nextTrackIndex(offset,shuffle));
  playTrack();
  playInterfaceSound(offset<0?'previous':'next');
}

async function playTrack(){
  if(movieAudioState || window.burgerBeat?.isOpen())return;
  audioArchive.enableAnalysis();
  try{
    await bgm.play();
    activated=true;
  }catch(error){
    if(error.name==='NotAllowedError' && bgm.paused)bgmHint.hidden=false;
    updatePlayer();
  }
}

function updatePlayer(){
  const playing=!bgm.paused && !bgm.ended && !bgm.error;
  musicBtn.textContent=playing?'Ⅱ':'▶';
  musicBtn.setAttribute('aria-label',playing?'一時停止':'再生');
  musicBtn.dataset.playing=String(playing);
  audioArchive.setPlaying(playing);
  if(playing)bgmHint.hidden=true;
}

function tryAutomaticBgm(){
  if(automaticBgmPending)return;
  automaticBgmPending=true;
  playTrack().finally(()=>{automaticBgmPending=false;});
}

function unlockInterfaceAudio(event){
  if(!event.isTrusted || !sfxEnabled || !(window.AudioContext||window.webkitAudioContext))return;
  const context=AC();
  if(context.state!=='running')context.resume().catch(()=>{});
}

function unlock(event){
  const openingMedia=event.target.closest('.page-tabs a:is([href="#music"],[href="#movies"])');
  if(openingMedia){
    if(openingMedia.hash==='#music' && (event.type==='click' || !bgm.paused))audioArchive.enableAnalysis();
    return;
  }
  if(!event.isTrusted || temporaryBgm || activeSection==='music' || activeSection==='movies' || activated || !bgm.paused || document.querySelector('dialog:modal') || event.target.closest('#musicBtn,#prevTrack,#nextTrack,#midoriTerminal,#homeVideoControls,[data-joker-card]'))return;
  if(event.type==='keydown' && !['Enter',' '].includes(event.key))return;
  if(['extraGate','extraWorld','extraBoot'].some(id=>!document.getElementById(id).hidden))return;
  tryAutomaticBgm();
}

function toggleMusic(control){
  activated=true;
  if(bgm.paused || bgm.ended){
    playInterfaceSound('on');
    playTrack();
  }else{
    const detail={control,src:bgm.currentSrc,time:bgm.currentTime};
    playInterfaceSound('off');
    bgm.pause();
    document.dispatchEvent(new CustomEvent('site:manual-music-pause',{detail}));
  }
}
musicBtn.addEventListener('click',event=>toggleMusic(event.currentTarget));
function showMiniVolume(open){
  miniVolumePanel.hidden=!open;
  miniVolumeToggle.setAttribute('aria-expanded',String(open));
}
miniVolumeToggle.addEventListener('click',()=>{
  const opening=miniVolumePanel.hidden;
  showMiniVolume(opening);
  playInterfaceSound(opening?'open':'close');
});
document.addEventListener('pointerdown',event=>{
  if(!miniVolumePanel.hidden && !miniVolumePanel.contains(event.target) && !miniVolumeToggle.contains(event.target))showMiniVolume(false);
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && !miniVolumePanel.hidden){
    showMiniVolume(false);
    miniVolumeToggle.focus();
  }
});
for(const [id,offset] of [['prevTrack',-1],['nextTrack',1]]){
  document.getElementById(id).addEventListener('click',()=>playRelativeTrack(offset));
}
sfxToggle.addEventListener('click',()=>{
  sfxEnabled=!sfxEnabled;
  sfxToggle.setAttribute('aria-pressed',String(sfxEnabled));
  try { localStorage.setItem(sfxSettingKey,sfxEnabled?'on':'off'); } catch {}
  const bus=actx && menuEffectBuses.get(actx);
  if(bus)bus.gain.setValueAtTime(sfxEnabled?1:0,actx.currentTime);
  if(sfxEnabled)playInterfaceSound('on');
});
for(const event of ['play','pause','ended','error','emptied'])bgm.addEventListener(event,updatePlayer);
bgm.addEventListener('ended',advanceTrack);
setupHomeVideo();
document.addEventListener('pointerup',event=>{
  if(event.isPrimary && event.button===0)unlock(event);
});
// Unlock within the direct touch gesture on mobile. The click handlers still
// produce the actual cue, so swipes and taps never play a duplicate sound.
document.querySelector('.site-header').addEventListener('touchend',unlockInterfaceAudio,{capture:true,passive:true});
document.addEventListener('click',unlockInterfaceAudio,true);
document.addEventListener('click',unlock);
document.addEventListener('keydown',unlock);
loadTrack(initialTrack());


function playMenuTones(context, frequencies, spacing, duration, peak, offset=0, waveform='square'){
  if(!sfxEnabled || context.state!=='running')return;
  let bus=menuEffectBuses.get(context);
  if(!bus){
    bus=context.createGain();
    bus.connect(context.destination);
    menuEffectBuses.set(context,bus);
  }
  frequencies.forEach((frequency,index)=>{
    const start=context.currentTime+offset+index*spacing;
    const oscillator=context.createOscillator();
    const gain=context.createGain();
    oscillator.type=waveform;
    oscillator.frequency.setValueAtTime(frequency,start);
    gain.gain.setValueAtTime(.0001,start);
    gain.gain.exponentialRampToValueAtTime(peak,start+.012);
    gain.gain.exponentialRampToValueAtTime(.0001,start+duration);
    oscillator.connect(gain).connect(bus);
    oscillator.start(start);
    oscillator.stop(start+duration+.01);
  });
}

// Each cue describes pitch, note spacing, tail, amplitude and waveform.
const interfaceSounds={
  click:    [[520,740,980], .04,.14,.07,'square'],
  hover:    [[680,900],     .028,.10,.038,'square'],
  next:     [[660,990],     .033,.092,.055,'square'],
  previous: [[990,660],     .033,.092,.055,'square'],
  confirm:  [[587,784,1175],.048,.14,.07,'triangle'],
  open:     [[440,660,880], .028,.11,.065,'square'],
  close:    [[880,587,392], .024,.10,.058,'triangle'],
  on:       [[523,1047],    .042,.115,.068,'square'],
  off:      [[784,392],     .042,.115,.062,'triangle'],
  seek:     [[1180],        0,.065,.045,'triangle'],
  locked:   [[262,196],     .059,.14,.06,'triangle']
};
let lastMenuHover=-Infinity;

function playInterfaceSound(name='click'){
  if(!sfxEnabled || !(window.AudioContext||window.webkitAudioContext))return;
  const sound=interfaceSounds[name];
  if(!sound)return;
  const [notes,spacing,duration,gain,waveform]=sound;
  const context=AC();
  const play=()=>playMenuTones(context,notes,spacing,duration,gain,0,waveform);
  if(context.state==='running')play();
  else context.resume().then(play).catch(()=>{});
}

function retroHover(){
  if(!sfxEnabled || actx?.state!=='running')return;
  const now=performance.now();
  if(now-lastMenuHover<85)return;
  lastMenuHover=now;
  playInterfaceSound('hover');
}

function retroClick(){ playInterfaceSound('click'); }

const hoverSurfaces='#worldArchive .world-index a, .music-tracks button, .archive-views button, .movie-slot, .gallery-channels button, .character-detail-tabs button, .mini-player-controls button';
document.addEventListener('pointerover',event=>{
  if(event.pointerType!=='mouse')return;
  const control=event.target.closest?.(hoverSurfaces);
  if(control && !control.disabled && !(event.relatedTarget instanceof Node && control.contains(event.relatedTarget)))retroHover();
});

let transitioning=false;
const pageSweep=document.getElementById('pageSweep');
async function sceneTransition(hash){
  if(transitioning)return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches || !pageSweep?.animate){
    navigate(hash);
    return;
  }

  transitioning=true;
  pageSweep.hidden=false;
  const position=offset=>({transform:`translateX(${offset}vw) skewX(-15deg)`});
  let animation;
  try{
    animation=pageSweep.animate([position(-110),position(0)],{
      duration:130,easing:'cubic-bezier(.45,0,.7,1)',fill:'forwards'
    });
    await animation.finished.catch(()=>{});
    navigate(hash);
    animation.cancel();
    animation=pageSweep.animate([position(0),position(110)],{
      duration:170,easing:'cubic-bezier(.3,0,.55,1)'
    });
    await animation.finished.catch(()=>{});
  }finally{
    pageSweep.hidden=true;
    animation?.cancel();
    transitioning=false;
  }
}
const pageTabs=[...document.querySelectorAll('.page-tabs a')];
const siteHeader=document.querySelector('.site-header');
const pageSections=pageTabs.map(link=>document.getElementById(link.hash.slice(1)));
const worldIndex=document.querySelector('.world-index');
const worldLinks=[...worldIndex.querySelectorAll('a')];
const worldChapters=worldLinks.map(link=>document.getElementById(link.hash.slice(1)));
for(const link of worldLinks){
  link.addEventListener('click',event=>{
    if(event.button===0 && !event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey)playInterfaceSound('confirm');
  });
}
const mobileWorldIndex=matchMedia('(max-width: 760px)');
const desktopWorldColumns=matchMedia('(min-width: 961px)');
let worldJump;
const moviesSection=document.getElementById('movies');
const galleryArcade=document.getElementById('galleryArcade');
const galleryReel=galleryArcade.querySelector('.gallery-reel');
const galleryReducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const galleryArtwork=document.getElementById('galleryArtwork');
const galleryCaption=document.getElementById('galleryCaption');
const galleryChannels=document.getElementById('galleryChannels');
const galleryCharacter=document.getElementById('galleryCharacter');
const galleryEmpty=document.getElementById('galleryEmpty');
const characterGalleryIllustration=document.getElementById('characterGalleryIllustration');
const characterGalleryImage=characterGalleryIllustration.querySelector('img');
const galleryNeighbors=[
  [document.getElementById('galleryPrevious'),-1],
  [document.getElementById('galleryNext'),1]
];
let galleryIndex=0;
let galleryDrag;
let galleryCoastTimer;
let suppressGalleryClick=false;
let channelDrag;
let suppressChannelClick=false;
const galleryVisuals=[];
const galleryButtons=[];
let galleryUploads=[];
let galleryUploadRequest;
let galleryRenderedCharacter;

function appendGalleryArtwork(artwork){
  const {src,name,code}=artwork;
  const index=galleryVisuals.push(artwork)-1;
  const button=document.createElement('button');
  button.type='button';
  button.setAttribute('aria-label',name);
  const thumbnail=document.createElement('img');
  thumbnail.src=src;
  thumbnail.alt='';
  thumbnail.loading='lazy';
  thumbnail.draggable=false;
  const channel=document.createElement('span');
  channel.textContent='CH '+code;
  button.append(thumbnail,channel);
  button.addEventListener('click',()=>{
    clearTimeout(galleryCoastTimer);
    if(index===galleryIndex)return;
    const direction=index<galleryIndex?'previous':'next';
    showGalleryArtwork(index);
    playInterfaceSound(direction);
  });
  galleryChannels.append(button);
  galleryButtons.push(button);
}

function renderCharacterGallery(){
  const character=characters[characterSelected];
  const key=character.name.toLowerCase();
  const nextIndex=galleryRenderedCharacter===key?galleryIndex:0;
  galleryRenderedCharacter=key;
  clearTimeout(galleryCoastTimer);
  resetChannelDrag();
  galleryCharacter.value=key;
  const illustration='images/characters/gallery/'+key+'.webp';
  if(characterGalleryImage.getAttribute('src')!==illustration)characterGalleryImage.src=illustration;
  galleryVisuals.length=0;
  galleryButtons.length=0;
  galleryChannels.replaceChildren();
  for(const artwork of galleryUploads){
    if(artwork.character!==key)continue;
    appendGalleryArtwork({...artwork,code:String(galleryVisuals.length+1).padStart(2,'0')});
  }
  const hasArt=galleryVisuals.length>0;
  galleryReel.hidden=galleryChannels.hidden=!hasArt;
  galleryEmpty.hidden=hasArt;
  galleryReel.toggleAttribute('data-single',galleryVisuals.length===1);
  for(const [button] of galleryNeighbors)button.disabled=galleryVisuals.length<2;
  if(hasArt)showGalleryArtwork(nextIndex,'instant');
  else galleryEmpty.textContent=character.displayName+'のイラストは準備中です。';
}

function loadGalleryUploads(){
  if(galleryUploadRequest)return;
  galleryUploadRequest=Promise.all([
    fetch('data/gallery-artwork.json',{cache:'no-cache'}).then(response=>{
      if(!response.ok)throw new Error('Gallery index unavailable');
      return response.json();
    }),
    artworkOrderRequest
  ]).then(([artworks,order])=>{
    const parsed=artworks.flatMap(artwork=>{
      const {src,name,character='midori'}=artwork??{};
      return typeof name==='string' && typeof src==='string' && /^images\/gallery-uploads\/[^/?#]+\.png$/.test(src)
        ? [{src,name,character}] : [];
    });
    galleryUploads=characters.flatMap(({name})=>{
      const key=name.toLowerCase();
      return gfArtworkOrder.arrange(parsed.filter(artwork=>artwork.character===key),order['gallery:'+key]);
    });
    if(!galleryArcade.hidden)renderCharacterGallery();
  }).catch(()=>{
    galleryUploadRequest=undefined;
  });
}

function followGalleryChannel(index,behavior){
  if(galleryChannels.hidden || galleryChannels.scrollWidth<=galleryChannels.clientWidth)return;
  const count=galleryButtons.length;
  const position=Math.max(0,Math.min(index,count-1));
  const low=Math.floor(position);
  const high=Math.min(low+1,count-1);
  const leftOf=button=>button.offsetLeft+button.offsetWidth/2-galleryChannels.clientWidth/2;
  const left=leftOf(galleryButtons[low]);
  const target=left+(leftOf(galleryButtons[high])-left)*(position-low);
  galleryChannels.scrollTo({left:target,behavior});
}

function showGalleryArtwork(index,follow=galleryReducedMotion.matches?'instant':'smooth'){
  const count=galleryVisuals.length;
  if(!count)return;
  galleryIndex=((index%count)+count)%count;
  const {src,name,code}=galleryVisuals[galleryIndex];
  galleryArtwork.src=src;
  galleryArtwork.alt=name;
  galleryCaption.textContent='CH '+code+' / '+String(count).padStart(2,'0');
  for(const [button,offset] of galleryNeighbors){
    button.querySelectorAll('.gallery-card img').forEach((image,depth)=>{
      const adjacent=galleryVisuals[(galleryIndex+offset*(2-depth)+count)%count];
      image.src=adjacent.src;
    });
  }
  galleryButtons.forEach((button,buttonIndex)=>{
    button.setAttribute('aria-pressed',String(buttonIndex===galleryIndex));
  });
  if(follow)followGalleryChannel(galleryIndex,follow);
}

for(const [button,offset] of galleryNeighbors){
  button.addEventListener('click',()=>{
    selectGalleryNeighbor(offset);
  });
}

function selectGalleryNeighbor(offset){
  if(galleryVisuals.length<2)return;
  clearTimeout(galleryCoastTimer);
  showGalleryArtwork(galleryIndex+offset);
  playInterfaceSound(offset<0?'previous':'next');
}

function handleGalleryArrows(event){
  if(event.target===galleryCharacter || event.altKey || event.ctrlKey || event.metaKey || !['ArrowLeft','ArrowRight'].includes(event.key))return;
  event.preventDefault();
  event.stopPropagation();
  selectGalleryNeighbor(event.key==='ArrowLeft'?-1:1);
  if(galleryChannels.contains(event.target))galleryButtons[galleryIndex]?.focus({preventScroll:true});
}
galleryArcade.addEventListener('keydown',handleGalleryArrows);
galleryChannels.addEventListener('keydown',handleGalleryArrows);

// Handle the swipe even when every thumbnail fits and the strip cannot scroll.
function resetChannelDrag(){
  const drag=channelDrag;
  channelDrag=undefined;
  galleryChannels.removeAttribute('data-dragging');
  if(drag && galleryChannels.hasPointerCapture(drag.id))galleryChannels.releasePointerCapture(drag.id);
}

galleryChannels.addEventListener('pointerdown',event=>{
  if(!event.isPrimary || event.button!==0)return;
  suppressChannelClick=false;
  if(galleryButtons.length<2 || !event.target.closest('button'))return;
  clearTimeout(galleryCoastTimer);
  const stride=galleryButtons[1].offsetLeft-galleryButtons[0].offsetLeft;
  channelDrag={id:event.pointerId,x:event.clientX,y:event.clientY,start:galleryIndex,stride:Math.max(48,stride),steps:0,moving:false};
});
function updateChannelDrag(event){
  const drag=channelDrag;
  const distance=drag.x-event.clientX;
  if(!drag.moving){
    const vertical=Math.abs(drag.y-event.clientY);
    if(Math.max(Math.abs(distance),vertical)<8)return;
    if(vertical>=Math.abs(distance)){resetChannelDrag();return;}
    drag.moving=suppressChannelClick=true;
    galleryChannels.setPointerCapture(event.pointerId);
    galleryChannels.setAttribute('data-dragging','');
  }
  const progress=distance/drag.stride;
  const steps=Math.sign(progress)*Math.floor(Math.abs(progress)+.5);
  if(steps!==drag.steps){
    drag.steps=steps;
    showGalleryArtwork(drag.start+steps,false);
  }
  followGalleryChannel(galleryIndex+progress-steps,'instant');
}
galleryChannels.addEventListener('pointermove',event=>{
  if(channelDrag?.id===event.pointerId)updateChannelDrag(event);
});
for(const type of ['pointerup','pointercancel','lostpointercapture','pointerleave']){
  galleryChannels.addEventListener(type,event=>{
    const drag=channelDrag;
    if(drag?.id!==event.pointerId || (type==='pointerleave' && drag.moving))return;
    if(type==='lostpointercapture' && event.target!==galleryChannels)return;
    if(type==='pointerup' && drag.moving)updateChannelDrag(event);
    resetChannelDrag();
    if(!drag.moving)return;
    followGalleryChannel(galleryIndex,galleryReducedMotion.matches?'instant':'smooth');
    if(type==='pointerup' && drag.steps)playInterfaceSound(drag.steps<0?'previous':'next');
  });
}
galleryChannels.addEventListener('click',event=>{
  if(!suppressChannelClick || event.detail===0)return;
  suppressChannelClick=false;
  event.preventDefault();
  event.stopPropagation();
},true);

galleryReel.addEventListener('pointerdown',event=>{
  if(galleryVisuals.length<2 || !event.isPrimary || event.button!==0)return;
  clearTimeout(galleryCoastTimer);
  suppressGalleryClick=false;
  galleryDrag={
    id:event.pointerId,
    x:event.clientX,
    y:event.clientY,
    lastX:event.clientX,
    lastTime:event.timeStamp,
    velocity:0,
    startIndex:galleryIndex,
    stride:Math.max(68,Math.min(165,galleryReel.clientWidth*.2)),
    horizontal:false,
    steps:0
  };
});

function updateGalleryDrag(event){
  const drag=galleryDrag;
  const distance=drag.x-event.clientX;
  if(!drag.horizontal){
    const dy=Math.abs(event.clientY-drag.y);
    if(Math.max(Math.abs(distance),dy)<8)return;
    if(dy>=Math.abs(distance)){galleryDrag=undefined;return;}
    drag.horizontal=true;
    suppressGalleryClick=true;
    galleryReel.setPointerCapture(event.pointerId);
    galleryReel.classList.add('is-dragging');
  }
  if(event.clientX!==drag.lastX){
    drag.velocity=(drag.lastX-event.clientX)/Math.max(8,event.timeStamp-drag.lastTime);
    drag.lastX=event.clientX;
    drag.lastTime=event.timeStamp;
  }
  const steps=Math.sign(distance)*Math.floor(Math.abs(distance)/drag.stride+.5);
  if(steps!==drag.steps){
    drag.steps=steps;
    showGalleryArtwork(drag.startIndex+steps,false);
  }
  followGalleryChannel(galleryIndex+distance/drag.stride-steps,'instant');
  if(!galleryReducedMotion.matches){
    const residual=steps*drag.stride-distance;
    galleryReel.style.setProperty('--gallery-shift',Math.max(-26,Math.min(26,residual*.4))+'px');
  }
}

galleryReel.addEventListener('pointermove',event=>{
  if(event.pointerId===galleryDrag?.id)updateGalleryDrag(event);
});

function finishGalleryDrag(event){
  const drag=galleryDrag;
  if(!drag || event.pointerId!==drag.id)return;
  if(event.type==='pointerup' && drag.horizontal)updateGalleryDrag(event);
  galleryDrag=undefined;
  if(!drag.horizontal)return;
  galleryReel.classList.remove('is-dragging');
  galleryReel.style.removeProperty('--gallery-shift');
  if(event.type!=='pointerup'){
    followGalleryChannel(galleryIndex,'instant');
    return;
  }

  const distance=drag.x-event.clientX;
  const velocity=event.timeStamp-drag.lastTime<85?drag.velocity:0;
  const projected=distance+Math.max(-3*drag.stride,Math.min(3*drag.stride,velocity*115));
  const units=projected/drag.stride;
  const target=Math.sign(units)*Math.floor(Math.abs(units)+.5);
  let remaining=Math.min(3,Math.abs(target-drag.steps));
  const direction=Math.sign(target-drag.steps);
  if(target || drag.steps)playInterfaceSound((target || drag.steps)<0?'previous':'next');
  if(!remaining){
    followGalleryChannel(galleryIndex,galleryReducedMotion.matches?'instant':'smooth');
    return;
  }
  if(galleryReducedMotion.matches){
    showGalleryArtwork(galleryIndex+remaining*direction);
    return;
  }
  let delay=70;
  function coast(){
    showGalleryArtwork(galleryIndex+direction);
    if(--remaining>0){
      delay+=40;
      galleryCoastTimer=setTimeout(coast,delay);
    }
  }
  coast();
}

galleryReel.addEventListener('pointerup',finishGalleryDrag);
galleryReel.addEventListener('pointercancel',finishGalleryDrag);
galleryReel.addEventListener('lostpointercapture',event=>{
  if(event.target===galleryReel)finishGalleryDrag(event);
});
galleryReel.addEventListener('pointerleave',event=>{
  if(!galleryDrag?.horizontal)finishGalleryDrag(event);
});
galleryReel.addEventListener('click',event=>{
  if(!suppressGalleryClick || event.detail===0)return;
  suppressGalleryClick=false;
  event.stopImmediatePropagation();
  event.preventDefault();
},true);

document.getElementById('galleryEnlarge').addEventListener('click',()=>{
  const artwork=galleryVisuals[galleryIndex];
  if(artwork)gfOpenArt(artwork.src);
});
function navigate(hash){
  if(location.hash!==hash)history.pushState(history.state,'',hash);
  route();
}

function updateSection(){
  if(movieInventory.isExpanded())return;
  const line=siteHeader.offsetHeight+16;
  let visible=pageSections[0];
  for(const section of pageSections.slice(1)){
    if(section.getBoundingClientRect().top>line)break;
    visible=section;
  }
  const section=visible.id;
  if(activeSection!==section){
    if(activeSection==='characters'){
      cancelCharacterHold();
      characterVoice.pause();
      clearTimeout(galleryCoastTimer);
    }
    activeSection=section;
    if(section!=='movies' && movieAudioState)movieInventory.close();
    audioArchive.setActive(section==='music');
    document.title='glutenfree_ / '+(section==='movies'?'MOVIE':section.toUpperCase());
  }
  for(const link of pageTabs){
    if(link.hash==='#'+section)link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
  if(section==='world' && !worldIndex.closest('[hidden]'))updateWorldIndex(line);
}

function updateWorldIndex(headerLine){
  if(worldJump && Math.abs(scrollY-worldJump.scroll)>2)worldJump=undefined;
  let chapter;
  if(desktopWorldColumns.matches){
    // All cards share the same vertical position in the desktop grid.
    chapter=worldChapters.find(item=>'#'+item.id===location.hash) || worldChapters[0];
  }else{
    const readingLine=headerLine+(mobileWorldIndex.matches?worldIndex.offsetHeight:0);
    const atPageEnd=scrollY+window.innerHeight>=document.documentElement.scrollHeight-2;
    const reached=worldChapters.findLast(item=>item.getBoundingClientRect().top<=readingLine);
    chapter=worldJump?.chapter || (atPageEnd?worldChapters.at(-1):reached || worldChapters[0]);
  }
  const link=worldLinks[worldChapters.indexOf(chapter)];
  if(link.getAttribute('aria-current')==='location')return;
  worldIndex.querySelector('[aria-current]')?.removeAttribute('aria-current');
  link.setAttribute('aria-current','location');
}

function route(){
  const hash=location.hash.slice(1);
  worldJump=undefined;
  if(movieInventory.isExpanded())movieInventory.close();
  const galleryRoute=hash==='gallery' || hash==='characters-gallery';
  const removedChapter=hash==='world-divinity' || hash==='world-their-days';
  if(hash==='gallery')history.replaceState(history.state,'','#characters-gallery');
  if(removedChapter)history.replaceState(history.state,'','#world');
  if(galleryRoute && document.body.dataset.siteMode!=='joker')activateCharacterDetailTab(characterGalleryTabIndex,false);
  else if(hash==='characters' && !galleryArcade.hidden)activateCharacterDetailTab(0,false);

  const sectionId=galleryRoute?'characters':removedChapter?'world':hash==='media'?'music':hash;
  let target=pageSections.find(section=>section.id===sectionId);
  if(hash.startsWith('world-') && !removedChapter){
    const chapter=document.getElementById(hash);
    if(chapter?.matches('.world-chapter'))target=chapter.closest('[hidden]') ? document.getElementById('world') : chapter;
  }
  if(target){
    if(sectionId!=='movies' && movieAudioState)movieInventory.close();
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'start',behavior:'instant'});
    if(worldChapters.includes(target))worldJump={chapter:target,scroll:scrollY};
  }
  updateSection();
}

let sectionFrame=0;
function trackScrollSection(){
  if(sectionFrame)return;
  sectionFrame=requestAnimationFrame(()=>{
    sectionFrame=0;
    updateSection();
  });
}
window.addEventListener('scroll',trackScrollSection,{passive:true});
window.addEventListener('resize',trackScrollSection);

const extraWorldOverlays=['extraGate','extraWorld','extraBoot'].map(id=>document.getElementById(id));

window.addEventListener('hashchange',route);
for(const link of pageTabs){
  link.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse')retroHover();});
  link.addEventListener('focus',()=>{if(link.matches(':focus-visible'))retroHover();});
  link.addEventListener('click',event=>{
    if(event.defaultPrevented || event.button>0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)return;
    event.preventDefault();
    if(transitioning)return;
    retroClick();
    sceneTransition(link.hash);
  });
}
window.addEventListener('keydown',event=>{
  if(activeSection!=='home' || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey ||
     event.target.closest('a, button, input, textarea, select, [contenteditable]') ||
     document.querySelector('dialog:modal') || extraWorldOverlays.some(overlay=>!overlay.hidden))return;
  if(event.key!=='ArrowLeft' && event.key!=='ArrowRight')return;
  event.preventDefault();
  showVisual(visualIndex+(event.key==='ArrowRight'?1:-1));
  retroClick();
});

const characterWheel=document.getElementById('characterWheel');
const characterLine=document.querySelector('.character-connector span');
const characterPoseToggle=document.getElementById('characterPoseToggle');
const characterPoseHeading=characterPoseToggle.parentElement;
const characterPoseBar=document.getElementById('characterPoseBar');
const characterCompactLayout=matchMedia('(max-width: 900px)');
function placeCharacterPoseToggle(){
  const target=characterCompactLayout.matches?characterPoseBar:characterPoseHeading;
  if(characterPoseToggle.parentElement===target)return;
  const restoreFocus=document.activeElement===characterPoseToggle;
  target.append(characterPoseToggle);
  if(restoreFocus&&!characterPoseToggle.hidden)characterPoseToggle.focus({preventScroll:true});
}
characterCompactLayout.addEventListener('change',placeCharacterPoseToggle);
placeCharacterPoseToggle();
const characterRoster=document.getElementById('roster');
const characters=[
  {name:'Midori',quote:'「手短に頼むわ。ゲームの途中なんで。」',displayName:'雨水 翠',roman:'USUI MIDORI',profileId:'midoriProfile',role:'異祓士・寿の第二弟子',weapon:'巨大なハンマー',color:midoriAccent},
  {name:'Dai',quote:'「おっ、俺か？ よろしくな！がんばるぞ～！」',displayName:'火縅 橙',roman:'HIODOSHI DAI',profileId:'daiProfile',role:'異祓士・寿の第一弟子',weapon:'巨大な黒鉄の剣',color:'#ff9a57'},
  {name:'Kotobuki',quote:'「おや、私をお選びになるとは。物好きですねぇ。」',displayName:'寿 与司郎',roman:'KOTOBUKI YOSHIRO',profileId:'kotobukiProfile',role:'異祓士',weapon:'二丁の拳銃',color:kotobukiAccent},
  {name:'Sho',quote:'「やった～！うれし～♪見る目あるじゃん！」',displayName:'音花 菖',roman:'OTOHANA SHO',profileId:'shoProfile',role:'異祓士・寿の第三弟子',weapon:'ヌンチャク',color:'#c4a3ff'},
  {name:'Tsukumo',quote:'「せっかくだし、少し話していかないかい？」',displayName:'月雲',roman:'TSUKUMO',profileId:'tsukumoProfile',role:'雨を司る神',weapon:'蛇腹剣',color:'#b7dfff'},
  {name:'Hiiro',quote:'「わてが君のヒーローになるで〜！」',displayName:'翡彩',roman:'HIIRO',profileId:'hiiroProfile',role:'化け猫',color:'#60ead5'},
  {name:'Gaku',quote:'「なんちゃあ心配いらん。わしに任せちょけ！」',displayName:'赫空',roman:'GAKU',profileId:'gakuProfile',role:'火を司る神',color:'#ff747c'}
];
const movieInventory=createMovieInventory(moviesSection,{
  characters,
  playEffect:playInterfaceSound,
  startMovieAudio(){
    movieAudioState={resume:!bgm.paused&&!bgm.ended};
    bgm.pause();
  },
  endMovieAudio(){
    const resume=movieAudioState?.resume;
    movieAudioState=undefined;
    if(resume)playTrack();
  }
});
const characterScreen=document.getElementById('character');
const characterSection=document.getElementById('characters');
const characterStatus=createCharacterStatus(document.getElementById('characterStatus'));
const characterEntity=document.getElementById('characterEntity');
const characterEntityImage=document.getElementById('characterEntityImage');
const characterEntityEnlarge=document.getElementById('characterEntityEnlarge');
const characterDetailTabs=[...characterScreen.querySelectorAll('.character-detail-tabs > [role="tab"]')];
const characterDetailPanels=characterDetailTabs.map(tab=>document.getElementById(tab.getAttribute('aria-controls')));
const characterGalleryTabIndex=characterDetailPanels.indexOf(galleryArcade);

function updateCharacterEntity(){
  if(characterEntity.hidden)return;
  const {name,displayName}=characters[characterSelected];
  const src='images/characters/entity/'+name.toLowerCase()+'.webp';
  if(characterEntityImage.getAttribute('src')===src)return;
  characterEntityEnlarge.disabled=true;
  characterEntityEnlarge.setAttribute('aria-label',(displayName??name)+'のENTITYを拡大');
  characterEntityImage.alt=(displayName??name)+'のENTITYのイラスト';
  characterEntityImage.src=src;
}

characterEntityImage.addEventListener('load',()=>{characterEntityEnlarge.disabled=false;});
characterEntityEnlarge.addEventListener('click',()=>gfOpenArt(characterEntityImage.currentSrc));

function activateCharacterDetailTab(index,interactive=true){
  characterDetailTabs.forEach((tab,tabIndex)=>{
    const active=index===tabIndex;
    tab.setAttribute('aria-selected',String(active));
    tab.tabIndex=active?0:-1;
    characterDetailPanels[tabIndex].hidden=!active;
  });
  updateCharacterEntity();
  const showGallery=index===characterGalleryTabIndex;
  document.getElementById('characterRosterPosition').hidden=showGallery;
  characterWheel.hidden=showGallery;
  document.getElementById('characterDisplay').hidden=showGallery;
  characterPoseToggle.hidden=showGallery;
  characterGalleryIllustration.hidden=!showGallery;
  if(!showGallery){
    resetChannelDrag();
    galleryChannels.hidden=true;
  }
  if(showGallery){
    renderCharacterGallery();
    loadGalleryUploads();
  }
  if(!showGallery)clearTimeout(galleryCoastTimer);
  if(interactive){
    if(showGallery || location.hash==='#characters-gallery'){
      history.replaceState(history.state,'',showGallery?'#characters-gallery':'#characters');
    }
    retroClick();
  }
}

characterDetailTabs.forEach((tab,index)=>{
  tab.addEventListener('click',()=>activateCharacterDetailTab(index));
  tab.addEventListener('keydown',event=>{
    const count=characterDetailTabs.length;
    const destinations={ArrowLeft:(index+count-1)%count,ArrowRight:(index+1)%count,Home:0,End:count-1};
    if(!Object.hasOwn(destinations,event.key))return;
    event.preventDefault();
    event.stopPropagation();
    const destination=destinations[event.key];
    activateCharacterDetailTab(destination);
    characterDetailTabs[destination].focus();
  });
});
const reducedCharacterMotion=matchMedia('(prefers-reduced-motion: reduce)');
let characterSelected=0;
let wheelTurn=0;
let wheelFrame;
let characterDrag;
let suppressCharacterClickUntil=0;
const characterHoldDelay=3000;

const characterHoldVoices={
  Midori:{
    clips:['ima-nara-mada','nanimo-iwanee-to','itsumade-tsumanderu','tanoshii-ka','tsundere']
  },
  Dai:{
    clips:['okaeshi-ni','ore-no-hoppe','amaetai-no-ka','sonna-ni-hippattemo','sorosoro-hanashite']
  },
  Kotobuki:{
    clips:['komarimashita','zuibun-to-daitan','mada-mada','nanika-tashikametai','toshiyori-no-hoho']
  },
  Sho:{
    clips:['sawarisugi','kondo-wa-boku-ga','osawari-shuryo','nobichau','mochimochi']
  },
  Tsukumo:{
    clips:['wakaranakute','gishiki-na-no','omoshiroi-ko','ningen-wa','midori-ni-mo']
  },
  Hiiro:{
    clips:['nanbo-tsumandemo','okyaku-han','mochi-to-chau','fuku-ga-nigeru','muninini']
  },
  Gaku:{
    clips:['itai-itai','ki-ni-itta','ee-dokyo','yakedo-shitemo','mezurashii-ka']
  }
};

// Visible vertical bounds within the 1216px standing-art canvases.
const standingArtBounds={
  Midori:[74,1191],
  Dai:[75,1207],
  Kotobuki:[61,1215],
  Sho:[85,1196],
  Tsukumo:[62,1215]
};

const characterSlots=characters.map(({name},index)=>{
  const button=document.createElement('button');
  button.type='button';
  button.className='character-slot';
  const image=document.createElement('img');
  const assetName=name.toLowerCase();
  const standingSrc='images/characters/'+assetName+'.png?v=standing-art';
  image.src=standingSrc;
  const bounds=standingArtBounds[name];
  if(bounds){
    const [top,bottom]=bounds;
    const scale=1215/(bottom-top);
    image.style.setProperty('--standing-scale',scale);
    image.style.setProperty('--standing-offset',((1216-bottom)*scale/1216*100)+'%');
  }
  image.loading='lazy';
  image.alt='';
  image.draggable=false;
  image.addEventListener('error',()=>{image.hidden=true;button.classList.add('missing-art');});
  image.addEventListener('load',()=>{
    if(image.currentSrc!==image.src)return;
    image.hidden=false;
    button.classList.remove('missing-art');
    image.classList.remove('character-art-pending');
  });
  button.setAttribute('aria-label',name);
  if(characterHoldVoices[name])button.dataset.holdVoice=name;
  button.append(image);
  button.addEventListener('pointerenter',retroHover);
  button.addEventListener('click',()=>{
    if(performance.now()<suppressCharacterClickUntil)return;
    selectCharacter(index-characterSelected);
    retroClick();
  });
  characterRoster.append(button);
  return {button,image,standingSrc,assetName};
});

function updateCharacterPose(){
  const actionEnabled=characterPoseToggle.getAttribute('aria-pressed')==='true';
  const isJoker=document.body.dataset.siteMode==='joker';
  const isSecondPalette=characterSection.classList.contains('character-ui-inverted');
  const pose=actionEnabled?'action':'standing';
  characterSlots.forEach(({button,image,standingSrc,assetName})=>{
    let source=standingSrc;
    if(isJoker){
      source=jokerJackData.characterPoses+pose+'/'+assetName+'.webp';
    }else if(isSecondPalette){
      source='images/characters/2p/'+pose+'/'+assetName+'.webp';
    }else if(actionEnabled){
      source='images/characters/action/'+assetName+'.webp';
    }
    const previous=image.getAttribute('src');
    if(previous!==source){
      // A lazy image can keep drawing its previous bitmap while its new src loads.
      if(!isJoker&&previous?.startsWith(jokerJackData.characterPoses))image.classList.add('character-art-pending');
      image.src=source;
    }
    button.classList.toggle('action-pose',actionEnabled);
  });
}

characterPoseToggle.addEventListener('click',()=>{
  const enabled=characterPoseToggle.getAttribute('aria-pressed')!=='true';
  characterPoseToggle.setAttribute('aria-pressed',String(enabled));
  updateCharacterPose();
  playInterfaceSound(enabled?'on':'off');
});

function drawCharacterWheel(turn){
  characterSlots.forEach(({button},index)=>{
    const angle=(index-turn)*2*Math.PI/characterSlots.length;
    const depth=(Math.cos(angle)+1)/2;
    button.style.setProperty('--orbit-x',String(Math.sin(angle)*22));
    button.style.setProperty('--orbit-y',String(-17+depth*34));
    button.style.setProperty('--orbit-scale',.56+.9*Math.pow(depth,1.7));
    button.style.zIndex=String(Math.round(depth*100));
  });
}

function selectCharacter(offset){
  const count=characters.length;
  const destination=(characterSelected+offset+count)%count;
  if(destination===characterSelected)return;
  const clockwise=(destination-characterSelected+count)%count;
  const distance=clockwise>count/2?clockwise-count:clockwise;
  const anchor=characterSelected+Math.round((wheelTurn-characterSelected)/count)*count;
  const target=anchor+distance;
  characterSelected=destination;
  cancelCharacterHold();
  characterVoice.pause();
  updateCharacterTheme();
  if(!reducedCharacterMotion.matches && characterLine.getClientRects().length){
    characterLine.getAnimations().forEach(animation=>animation.cancel());
    characterLine.animate([
      {opacity:1,boxShadow:'0 0 8px currentColor'},
      {opacity:.38,boxShadow:'0 0 0 transparent'}
    ],{duration:260,easing:'ease-out'});
  }
  updateCharacterIntro();
  if(!galleryArcade.hidden)renderCharacterGallery();
  characterSlots.forEach(({button},index)=>{
    if(index===destination)button.setAttribute('aria-current','true');
    else button.removeAttribute('aria-current');
  });
  settleCharacterWheel(target);
}

document.getElementById('characterQuote').addEventListener('click',playCharacterVoice);

function playCharacterVoice(){
  const name=characters[characterSelected].name.toLowerCase();
  playCharacterClip('audio/characters/'+name+'.mp3'+(name==='midori'?'?v=2':'')).catch(()=>{});
}

function playCharacterClip(source){
  audioArchive.enableAnalysis();
  characterVoice.pause();
  characterVoice.src=source;
  return characterVoice.play();
}

function settleCharacterWheel(target){
  cancelAnimationFrame(wheelFrame);
  const from=wheelTurn;
  if(reducedCharacterMotion.matches || from===target){
    wheelTurn=target;
    drawCharacterWheel(wheelTurn);
    return;
  }
  const start=performance.now();
  const tick=now=>{
    const progress=Math.min(1,(now-start)/380);
    wheelTurn=from+(target-from)*(1-Math.pow(1-progress,3));
    drawCharacterWheel(wheelTurn);
    if(progress<1)wheelFrame=requestAnimationFrame(tick);
  };
  wheelFrame=requestAnimationFrame(tick);
}

function updateCharacterIntro(){
  const {name,displayName,roman,profileId,quote}=characters[characterSelected];
  document.getElementById('characterIntroName').textContent=name;
  const nameLabel=document.getElementById('characterIntroDisplayName');
  nameLabel.textContent=displayName??'';
  nameLabel.hidden=!displayName;
  const current=String(characterSelected+1).padStart(2,'0');
  const total=String(characters.length).padStart(2,'0');
  document.getElementById('characterRosterPosition').textContent=current+' / '+total;
  const romanLabel=document.getElementById('characterIntroRoman');
  romanLabel.textContent=roman??'';
  romanLabel.hidden=!roman;
  document.getElementById('characterQuoteText').textContent=quote;
  characterStatus.show(name.toLowerCase());
  updateCharacterEntity();
  const text=document.getElementById('characterIntroText');
  const profile=document.getElementById(profileId);
  const scan=document.createElement('span');
  scan.className='character-profile-scan';
  scan.setAttribute('aria-hidden','true');
  const altered=window.jokerJack?.profile(name);
  const comment=document.getElementById('jokerCharacterComment');
  comment.hidden=!altered;
  comment.toggleAttribute('data-joker-featured',Boolean(altered&&name==='Hiiro'));
  comment.querySelector('h3').textContent=displayName??name;
  const commentCopy=comment.querySelector('.jack-comment-copy');
  commentCopy.replaceChildren(...(altered??[]).map(line=>{
    const p=document.createElement('p');
    p.textContent=line;
    return p;
  }));
  commentCopy.scrollTop=0;
  text.replaceChildren(profile.content.cloneNode(true),scan);
  text.scrollTop=0;
}

let characterColorInputs='';
let lastCharacterColorInput=0;

function recordCharacterDirection(direction){
  if(document.body.dataset.siteMode==='joker'){
    characterColorInputs='';
    return;
  }
  const now=performance.now();
  if(now-lastCharacterColorInput>1600)characterColorInputs='';
  lastCharacterColorInput=now;
  characterColorInputs=(characterColorInputs+direction).slice(-4);
  if(characterColorInputs==='RRLR'){
    characterScreen.closest('.charpage').classList.toggle('character-ui-inverted');
    updateCharacterPose();
    characterColorInputs='';
  }
}

window.addEventListener('hashchange',()=>{characterColorInputs='';});

function stepCharacter(offset){
  selectCharacter(offset);
  playInterfaceSound(offset<0?'previous':'next');
}

function updateCharacterTheme(){
  const {color}=characters[characterSelected];
  characterSection.style.setProperty('--character-accent',color);
}

characterSlots[0].button.setAttribute('aria-current','true');
for(const character of characters){
  const option=document.createElement('option');
  option.value=character.name.toLowerCase();
  option.textContent=character.displayName;
  galleryCharacter.append(option);
}
galleryCharacter.addEventListener('change',()=>{
  const target=characters.findIndex(character=>character.name.toLowerCase()===galleryCharacter.value);
  if(target>=0)selectCharacter(target-characterSelected);
  retroClick();
});
updateCharacterPose();
updateCharacterTheme();
drawCharacterWheel(0);
updateCharacterIntro();
route();
if(activeSection!=='music' && activeSection!=='movies')tryAutomaticBgm();
window.addEventListener('keydown',event=>{
  if(activeSection!=='characters' || !galleryArcade.hidden ||
     document.querySelector('dialog:modal') || extraWorldOverlays.some(overlay=>!overlay.hidden) ||
     event.altKey || event.ctrlKey || event.metaKey ||
     !['ArrowLeft','ArrowRight'].includes(event.key))return;
  event.preventDefault();
  const left=event.key==='ArrowLeft';
  if(!event.repeat)recordCharacterDirection(left?'L':'R');
  stepCharacter(left?-1:1);
  if(event.target.closest?.('.character-slot')){
    characterSlots[characterSelected].button.focus({preventScroll:true});
  }
});
characterWheel.addEventListener('pointerdown',event=>{
  if(!event.isPrimary || event.button!==0 || event.target===characterPoseToggle)return;
  const {pointerId,pointerType,clientX,clientY}=event;
  clearTimeout(characterDrag?.voiceTimer);
  const drag={pointerId,pointerType,clientX,clientY,horizontal:false};
  characterDrag=drag;
  const voiceSlot=event.target.closest('.character-slot[data-hold-voice]');
  if(voiceSlot){
    drag.voiceCharacter=voiceSlot.dataset.holdVoice;
    drag.voiceSelection=characterSelected;
    drag.voiceStarted=performance.now();
    drag.voiceTimer=setTimeout(()=>{
      if(characterDrag===drag)playHoldVoice(drag);
    },characterHoldDelay);
  }
});

function playHoldVoice(drag){
  const wheelBounds=characterWheel.getBoundingClientRect();
  if(characterWheel.hidden || wheelBounds.bottom<=siteHeader.offsetHeight || wheelBounds.top>=innerHeight ||
     document.hidden || document.querySelector('dialog:modal') || extraWorldOverlays.some(overlay=>!overlay.hidden) ||
     characterSelected!==drag.voiceSelection)return;
  if(!drag.voiceSrc){
    const {clips}=characterHoldVoices[drag.voiceCharacter];
    const clip=clips[Math.floor(Math.random()*clips.length)];
    drag.voiceSrc='audio/characters/'+drag.voiceCharacter.toLowerCase()+'-hold/'+clip+'.mp3?v=quieter';
  }
  playCharacterClip(drag.voiceSrc).then(()=>{drag.voicePlayed=true;}).catch(()=>{});
}

characterWheel.addEventListener('contextmenu',event=>{
  if(characterDrag?.pointerType==='touch' && characterDrag.voiceCharacter)event.preventDefault();
});

function cancelCharacterHold(){
  if(!characterDrag)return;
  clearTimeout(characterDrag.voiceTimer);
  characterDrag.voiceCharacter=undefined;
}

window.addEventListener('hashchange',cancelCharacterHold);
window.addEventListener('blur',cancelCharacterHold);

characterWheel.addEventListener('pointermove',event=>{
  if(!characterDrag || event.pointerId!==characterDrag.pointerId)return;
  const dx=event.clientX-characterDrag.clientX;
  const dy=event.clientY-characterDrag.clientY;
  if(!characterDrag.horizontal){
    if(Math.max(Math.abs(dx),Math.abs(dy))<8)return;
    if(Math.abs(dy)>=Math.abs(dx)){
      clearTimeout(characterDrag.voiceTimer);
      characterDrag=undefined;
      return;
    }
    characterDrag.horizontal=true;
    characterDrag.from=wheelTurn;
    characterDrag.stride=Math.max(80,Math.min(165,characterWheel.clientWidth*.23));
    characterWheel.setPointerCapture(event.pointerId);
    characterWheel.classList.add('is-dragging');
    cancelAnimationFrame(wheelFrame);
  }
  if(reducedCharacterMotion.matches)return;
  const offset=Math.max(-.9,Math.min(.9,-dx/characterDrag.stride));
  wheelTurn=characterDrag.from+offset;
  drawCharacterWheel(wheelTurn);
});

function finishCharacterDrag(event){
  if(!characterDrag || event.pointerId!==characterDrag.pointerId)return;
  const drag=characterDrag;
  characterDrag=undefined;
  clearTimeout(drag.voiceTimer);
  if(event.type==='pointerup' && drag.voiceCharacter && performance.now()-drag.voiceStarted>=characterHoldDelay){
    suppressCharacterClickUntil=performance.now()+450;
    // Browsers can require the pointer release to authorize delayed audio.
    if(!drag.voicePlayed && (!drag.voiceSrc || characterVoice.paused))playHoldVoice(drag);
  }
  if(!drag.horizontal)return;
  characterWheel.classList.remove('is-dragging');
  suppressCharacterClickUntil=performance.now()+450;
  const dx=event.clientX-drag.clientX;
  if(event.type==='pointerup' && !drag.voiceSrc && Math.abs(dx)>=drag.stride*.4){
    recordCharacterDirection(dx>0?'R':'L');
    stepCharacter(dx>0?-1:1);
    return;
  }
  const count=characters.length;
  settleCharacterWheel(characterSelected+Math.round((wheelTurn-characterSelected)/count)*count);
}

characterWheel.addEventListener('pointerup',finishCharacterDrag);
characterWheel.addEventListener('pointercancel',finishCharacterDrag);
characterWheel.addEventListener('lostpointercapture',event=>{
  if(event.target===characterWheel)finishCharacterDrag(event);
});
characterWheel.addEventListener('pointerleave',event=>{
  if(characterDrag && !characterDrag.horizontal)finishCharacterDrag(event);
});
