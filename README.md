# glutenfree_

Original character and creative worlds archive.

GitHub Pages: Settings → Pages → Deploy from a branch → main / (root).

Images and music are original supplied assets; do not redistribute without permission.


### MIDORI_OS の素材更新

- `js/midori-os-data.js` の `wallpaper`、`cats`、`privateArt` にサイト内の画像パスを指定します。画像や添付が未登録の項目から存在しないファイルは読み込みません。
- メモ・メール本文も同じファイルにあります。メールに画像を添付する場合は `attachment` に `{name, src}` を指定します。
- `voices` にメッセージのキーと音源パスを追加すると、対応する台詞の表示時に再生します。MUSIC の `track` には AUDIO ARCHIVE の曲名を指定すると、共通プレーヤーで再生します。
- OSは毎回パスコードが必要です。終了時にOS内の既読・設定などを初期化し、初回達成の記録だけ保持します。他の隠し要素の達成状態には触れません。
