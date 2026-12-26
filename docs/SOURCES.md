# 根拠と出典

## 試験形式

- IIBC, TOEIC® Listening & Reading テストの形式 — https://www.iibc-global.org/english/toeic/test/lr/about/format.html
  - Part 1〜7 の問題数：6 / 25 / 39 / 30 / 30 / 16 / 54。リスニング約45分、リーディング75分
- ETS, TOEIC® Speaking and Writing テストの形式 — https://www.ets.org/toeic/about/speaking-writing.html
  - Speaking 11問の準備・解答時間、Writing のメール1通10分、エッセイは300語以上が目安
  - Writing の Q1〜5 の「1問あたり1分半」と Q8 の30分は、全体約60分から逆算した練習用の目安

## 学習方法

- 間隔をあけた復習：Kim, S. K., & Webb, S. (2022). The Effects of Spaced Practice on Second Language Learning: A Meta-Analysis. *Language Learning, 72*(1). 48の実験、参加者3,411人の分析
- 復習間隔の計算：FSRS（ts-fsrs 5.4.2 の既定値、目標保持率90%）

## 語彙

独自の選定です。頻度に基づく研究リストを使いたい場合：

- Browne, C., & Culligan, B. TOEIC Service List 1.2 — https://www.newgeneralservicelist.com/toeic-service-list （CC BY-SA 4.0）

## 商標・著作権

- ETS, Guidelines for the Informational Use of ETS Trademarks by Third Parties — https://www.ets.org/legal/trademarks
- 特許庁の教材「著作権制度は表現を保護し、アイデア自体は保護しない」 — https://www.jpo.go.jp/resources/report/kyozai/document/chizai_kyozai-designer-kihon/part10.pdf
- 文化審議会著作権分科会「AIと著作権に関する考え方について」（2024年3月15日） — https://www.bunka.go.jp/seisaku/bunkashingikai/chosakuken/hoseido/r05_07/pdf/94021801_03.pdf

## 品質の検査

`tools/validate.mjs` が次を確かめます：問題数、選択肢の重複、解説の有無、根拠が本文に実在すること、正解位置の分布、正解だけが長くなっていないか、音声の有無。
