# 本気英語 — Honki English

ビジネス英語テスト対策のための、4技能トレーニングアプリです。TOEIC® Listening & Reading テストと TOEIC® Speaking & Writing テストの公開されている形式（パート構成・問題数・時間）に沿って練習できます。

> TOEIC® is a registered trademark of ETS. This product is not endorsed or approved by ETS.
>
> TOEIC® は ETS の登録商標です。本アプリは ETS および国際ビジネスコミュニケーション協会（IIBC）の承認・推奨を受けたものではありません。過去問・公式問題は含みません。

## できること

| 分野 | 内容 |
|---|---|
| リスニング | Part 1〜4 の100問。米・英4人の音声、速度変更、1文ごとの聞き直し（シャドーイング）、ディクテーション |
| リーディング | Part 5〜7 の100問。全問解説つき。Part 7 は答えの根拠を本文で強調表示 |
| 単語 | 12テーマ240語。FSRS による間隔反復、例文音声、穴埋め、自分の単語の追加 |
| スピーキング | 11問×2セット。本番と同じ準備・解答時間、録音、文字起こし、お手本音声、自己採点 |
| ライティング | 8問×2セット。タイマー、機械チェック、お手本、自己採点 |
| 模試 | フル（200問）、リスニングのみ、リーディングのみ、ミニ（約50問）。中断・再開、パート別と設問タイプ別の分析 |
| 復習・記録 | 間違えた問題を2回続けて正解するまで出題。学習時間、正解率、データの書き出し |

サーバーもアカウントも不要です。学習記録はブラウザーの中にだけ保存されます。

## 使い方

**公開する**：GitHub にこのフォルダーを push し、リポジトリの Settings → Pages → Source を「GitHub Actions」にすると、`https://<ユーザー名>.github.io/<リポジトリ名>/` で動きます。スマートフォンではホーム画面に追加するとアプリのように使えます。

**手元で動かす**：

```sh
python3 -m http.server 8000   # http://localhost:8000 を開く
```

録音には HTTPS か localhost が必要です。文字起こしは、音声認識に対応したブラウザー（Chrome、Edge、Safari など）で使えます。

## 問題を直す・増やす

`content/` を編集してからビルドします。依存パッケージはありません。

```sh
node tools/build.mjs      # content/ → data/content.js と音声の台本
node tools/validate.mjs   # 根拠が本文にあるか、正解位置の偏り、問題数などを検査
```

音声の再生成は `tools/tts.py` の冒頭を見てください。詳しくは [CONTRIBUTING.md](CONTRIBUTING.md) へ。

## 知っておいてほしいこと

- 問題・解説・お手本は AI（Claude）が書き下ろしました。専門家や母語話者の監修は受けていません。誤りは Issue で知らせてください。
- 音声は合成音声です。本番にあるカナダ・オーストラリアの発音は含みません。
- 予想スコアは表示しません。難易度を多数の受験者で測っていないため、換算しても根拠のない数字になるからです。
- 本番の形式に慣れる仕上げには、公式問題集の併用をおすすめします。

## ライセンス

| 対象 | ライセンス |
|---|---|
| プログラム（`js/` `css/` `tools/` など） | [MIT](LICENSE) |
| 問題・解説・単語・音声・イラスト（`content/` `data/` `audio/` `js/scenes.js` の絵） | [CC BY 4.0](LICENSE-CONTENT.md) |
| `vendor/ts-fsrs.umd.js` | MIT © Open Spaced Repetition |

出典は [docs/SOURCES.md](docs/SOURCES.md)、著作権・商標の考え方は [docs/COPYRIGHT.md](docs/COPYRIGHT.md) にまとめています。
