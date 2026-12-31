# Digital New Year Card 2027

坪井一馬の令和九年の年賀状．スマートフォンとPC向けの静的サイトです．

## まず開く

ZIPを展開し，public/index.html をSafariやChromeで開きます．はがきか下のボタンを押すと裏返ります．写真は3秒ごとに切り替わり，写真を押すと一時停止，再度押すと次の写真から再開します．端末で視差効果の軽減を設定している場合は写真を押して開始します．

## 宛名とメッセージ

public/config.js の引用符内を書き換えます．

- recipient は中央の宛名（空欄なら手書きの表紙を表示）
- address は中央右寄りの縦書き欄
- greeting は手書き未設定時の挨拶と画像の代替テキスト
- handwriting は内容ページ下部の手書き画像のパス
- seconds は写真の表示秒数

## 素材

未年の切手には LadyofHats 作 [Sheep clipart 01.svg](https://commons.wikimedia.org/wiki/File:Sheep_clipart_01.svg)（[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)）を使用します．sh build.sh が公開時に取得し，サイト内から配信します．ZIPにSVG本体は含みません．取得前や失敗時は端末標準の 🐏 を表示します．Macでは手元でも同じコマンドで取得できます．

写真は本人提供の写真に対応するJPEGから撮影メタデータを除いたものです．CC0は羊の素材にのみ適用されます．
