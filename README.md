# legacy site

練習用
レガシーな開発環境の再現

## 運用手順

### セットアップ

- githubからクローン
- extensionsから拡張機能を取得
- pnpm install

### gitブランチ

- main
  本番環境
- develop
  test環境
- feature
  プロジェクトブランチ

## 各種設定の詳細

### 前提環境

- windows
- proto
- node
- pnpm

### 必須拡張機能

- eslint
- prettier

### node.jsバージョン

- 22.20.0

### gulp設定

- gulp-dart-sassによるコンパイル

### prettier設定

- 文字列をシングルクォート ' ' で囲む
- 文の終わりにセミコロン ; をつける。
- インデントの幅をスペース2つにする。
- オブジェクトや配列の最後の要素にもカンマをつけるけど、ES5で有効な場所だけ。
- オブジェクトの波括弧 {} の内側にスペースを入れる。
- アロー関数の引数が1つでも括弧 () を必ずつける。
- 改行コードを LF に統一する（Mac/Linux系で標準）

### vscode設定

- タブ幅を2に設定
- タブの代わりにスペースを挿入
- 保存時に自動整形
- ESLint の自動修正を適用
- ESLintを有効にする言語
- プロジェクトの prettier 設定を優先
