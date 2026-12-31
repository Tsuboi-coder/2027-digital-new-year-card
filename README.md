# Digital New Year Card 2027

坪井一馬の令和九年の年賀状。スマートフォンとPC向けの静的サイトです。Node.jsやデータベース、APIキーは不要です。

## まず開く

ZIPを展開し、public/index.html をSafariやChromeで開きます。はがきか下のボタンを押すと裏返ります。写真は5秒ごとに切り替わり、写真下の矢印で次へ、Ⅱで一時停止できます。端末で視差効果の軽減を設定している場合は再生ボタンで開始します。

## 宛名とメッセージ

public/config.js の引用符内を書き換えます。

- recipient は中央の宛名です。初期値は「皆さまへ」です。
- address は中央右寄りの縦書き欄です。短い住所やメールアドレス等を任意で設定できます。空欄なら表示しません。
- greeting は手書き未設定時の挨拶と画像の代替テキストです。改行は \n で指定します。
- seconds は写真の表示秒数です。最短2秒です。

宛名だけを変える場合は、公開URLの末尾に #to=田中太郎様 のように敬称まで付けて送ります。最大24文字。記号を含む場合は値をURLエンコードしてください。#以降は通常のHTTPリクエストでサーバーに届きませんが、共有URLや閲覧履歴には残ります。宛名によるアクセス制御はありません。

## 直筆の挨拶を入れる

1. 白紙に濃いペンで横書き1〜2行を書きます。影が入らないよう撮影し、余白を少なめに約3対1の横長に切り取ります。
2. tools/handwriting.html を手元のブラウザで開き、JPEG、PNG、WebPのいずれかを選びます。画像は外部へ送信されません。
3. 市松模様が透過部分です。影が残るときは右、文字が薄いときは左に調整し、透過PNGを保存します。影が濃い場合はスキャンを推奨します。
4. 保存した message.png を public/ 直下に置き、public/config.js の handwriting を "message.png" に変更します。greeting も同じ文面にします。
5. public/index.html を再読み込みして確認します。公開後の変更はGitHubにpushすると再配信されます。

## GitHubとCloudflare Pages

写真を含むためGitHubはPrivateを推奨します。GitHubで空の digital-new-year-card-2027 を作成し、展開したREADMEと同じ階層で以下を実行します。YOUR_ACCOUNT は自分のユーザー名に置換します。

~~~sh
git init -b main
git add .
git commit -m "Create 2027 New Year card"
git remote add origin https://github.com/YOUR_ACCOUNT/digital-new-year-card-2027.git
git push -u origin main
~~~

CloudflareのWorkers & PagesからPagesのGit連携を選択し、対象リポジトリを接続します。

| 項目 | 値 |
| --- | --- |
| Production branch | main |
| Framework preset | None |
| Build command | sh build.sh |
| Build output directory | public |
| Root directory | 既定のリポジトリ直下 |
| 環境変数 | なし |

デプロイ後に発行されたURLをスマートフォンでも開き、両面と写真を確認します。公開対象は public のみです。Pages Functions は使いません。

**GitHubが非公開でもPagesのサイトは通常は公開されます。** noindexは閲覧制限ではありません。写真・手書き・設定値はダウンロードできます。自宅住所や非公開の連絡先は入れないでください。発表写真は個人情報を含む投影部分を除いています。元画像や下書きはリポジトリ外か private/ に保管してください。

- [Cloudflare Pages 静的HTML](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/)
- [無料枠の上限](https://developers.cloudflare.com/pages/platform/limits/)

## 素材

未年の切手には LadyofHats 作 [Sheep clipart 01.svg](https://commons.wikimedia.org/wiki/File:Sheep_clipart_01.svg)（[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)）を使用します。sh build.sh が公開時に取得し、サイト内から配信します。ZIPにSVG本体は含みません。取得前や失敗時は端末標準の 🐏 を表示します。Macでは手元でも同じコマンドで取得できます。

写真は本人提供の写真に対応するJPEGから撮影メタデータを除いたものです。CC0は羊の素材にのみ適用されます。
