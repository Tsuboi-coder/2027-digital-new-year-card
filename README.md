# 2027-digital-new-year-card

坪井一馬の令和九年の年賀状．スマートフォンとPC向けの静的サイトです．

## 公開ページリンク

Cloudflareにおいてデプロイ・公開されているリンクは https://2027-digital-new-year-card.chem-tsuboi.workers.dev/ になります．こちらからご覧ください．以下は開発に関する事項です．

## Cloudflareへのデプロイ前に手元で確認する

見た目をすぐに確認するには，`public/index.html` をSafariやChromeで開きます．ZIPで入手した場合は先に展開してください．

### ローカルサーバーで確認する（推奨）

Python 3が使える環境で，このREADMEがあるディレクトリから次のコマンドを実行します．

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory public
```

ターミナルを開いたまま，同じPCのブラウザで [http://127.0.0.1:8000/](http://127.0.0.1:8000/) にアクセスします．ファイルを編集したら保存してページを再読み込みします．確認が終わったらターミナルで `Ctrl+C` を押して停止します．

羊の切手も公開時と同じ素材で確認するには，事前に `sh build.sh` を実行してSVGを取得します．取得前はひつじのイラスト 🐏 が表示されます．PythonのサーバーではCloudflare Pagesの `public/_headers` は適用されません．

## 宛名とメッセージの制御

public/config.js の引用符内を書き換えます．

- recipient は中央の宛名（空欄なら手書きの表紙を表示）
- address は中央右寄りの縦書き欄
- greeting は手書き未設定時の挨拶と画像の代替テキスト
- handwriting は内容ページ下部の手書き画像のパス
- seconds は写真の表示秒数

## 素材

未年の切手には LadyofHats 様 [Sheep clipart 01.svg](https://commons.wikimedia.org/wiki/File:Sheep_clipart_01.svg)（[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)）を使用しております．sh build.sh が公開時に取得し，サイト内から配信します．取得前や失敗時は端末標準のひつじのイラスト 🐏 を表示します．Macでは手元でも同じコマンドで取得できます．
