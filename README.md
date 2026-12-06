# glutenfree_

Original character and creative worlds archive.

GitHub Pages: Settings → Pages → Deploy from a branch → main / (root).

Images and music are original supplied assets; do not redistribute without permission.


### MIDORI_OS の素材更新

- `js/midori-os-data.js` の `wallpaper`、`cats`、`privateArt` にサイト内の画像パスを指定します。画像や添付が未登録の項目から存在しないファイルは読み込みません。
- メモ・メール本文も同じファイルにあります。メールに画像を添付する場合は `attachment` に `{name, src}` を指定します。
- `voices` にメッセージのキーと音源パスを追加すると、対応する台詞の表示時に再生します。MUSIC の `track` には AUDIO ARCHIVE の曲名を指定すると、共通プレーヤーで再生します。
- OSは毎回パスコードが必要です。終了時にOS内の既読・設定などを初期化し、初回達成の記録だけ保持します。他の隠し要素の達成状態には触れません。


### JOKER JACK の素材更新

翡彩のカードは `js/joker-jack-data.js` の `cardSource` で既存の MOVIE EXTRAS の素材を指定します。並び順を変更しても、同じ画像が入口になります。カード裏面、トップのイラスト一覧（`heroSlides`）、ロゴ、肉球、ミニ化け猫、台詞、SEの設定も同じファイルから変更できます。

開始・終了画面のボイスは `voices.enter` と `voices.exit` の音声パスで差し替えられます。曲末尾の復旧ボイスは、専用曲のミックスに収録しています。専用曲は `theme` に曲名と音源パスを指定します。通常の曲一覧には追加せず、`durationMs` で設定した時間が経つと専用曲を終了して元の再生状態に戻します。乗っ取り中の表示はリロードで解除し、初回達成記録だけ保存します。

### BURGER BEAT の素材と仮譜面

AUDIO ARCHIVEで「GHOST PROTOCOL」を再生し、6.5秒以上、8秒未満で手動で一時停止すると起動します。一度起動したブラウザには専用ランチャーと成績を保存します。

- `data/burger-beat-chart.json` の `start` / `end` は曲の秒位置です。ノーツと歌詞演出の `time` は区間開始からの相対秒で、`lane` は左・下・上・右の順に0〜3です。
- 最初のサビの譜面は、音源の低域・中域・高域の立ち上がりを測って調整しています。叩く場所は主拍を中心に、一部の裏拍とサビの決めに絞っています。
- `js/burger-beat-data.js` で曲・具材・翠の表情・リザルト・SE・起動ボイスを変更できます。起動ボイス未登録時はセリフを文字で表示します。
- 既存の音楽とは別の音源としてサビを再生し、オーディオクロックを譜面と判定の基準にします。終了後は入場時の曲・再生位置・再生状態に戻ります。
- タイトルでは7人から選べます。各キャラクターの選択・S〜Dリザルトボイスは `audio/burger-beat/<キャラクターID>/` に `select.mp3`、`s.mp3`〜`d.mp3` として配置しています。効果音オフまたはミュートのときは音声なしで進行します。
