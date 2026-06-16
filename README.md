# Swing Pendulum Simulation (ブランコ物理シミュレーション)

Node.js (Express) と HTML5 Canvas を使用した、シンプルな2D単振り子（ブランコ）の物理シミュレーションです。
<img width="822" height="696" alt="スクリーンショット 2026-06-17 051458" src="https://github.com/user-attachments/assets/5cc3a6f2-6db3-4eb1-bf55-cb62c07f729d" />

## 📌 概要

このプロジェクトは、物理学における「単振り子（Simple Pendulum）」の挙動をJavaScript上の数式で再現したシミュレータです。重力加速度、ひもの長さ、空気抵抗（摩擦）による減衰をリアルタイムに計算し、ブラウザ上に描画します。画面をクリックすることで、ブランコの後ろから力を与えて加速（漕ぐ挙動の再現）させることができます。

## 🛠️ 技術スタック

- **Backend:** Node.js, Express (静的ファイル配信)
- **Frontend:** HTML5 Canvas API, JavaScript (ES6+)
- **物理モデル:** オイラー法による運動方程式の逐次数値積分
  - 角加速度: $\alpha = -\frac{g}{L} \sin(\theta)$
  - 速度減衰: 空気抵抗係数（damping）の乗算

## 🚀 補足・環境構築

### 1. 依存パッケージのインストール
プロジェクトのルートディレクトリで以下を実行し、必要なパッケージをインストールします。

```bash
npm install
2. サーバーの起動
以下のコマンドでローカルサーバーを立ち上げます。

Bash
node server.js
起動後、ブラウザで http://localhost:3000 にアクセスしてください。

📂 ディレクトリ構造
Plaintext
.
├── node_modules/         # 外部ライブラリ（Git管理対象外）
├── public/
│   └── index.html        # シミュレータ画面＆物理演算ロジック
├── .gitignore            # Git除外設定ファイル
├── package-lock.json
├── package.json          # プロジェクト構成・依存関係定義
├── README.md             # 本ドキュメント
└── server.js             # Expressサーバーのエントリーポイント
🎮 操作方法
自動シミュレーション: 起動時、自動的に初期角度60度からスイングが開始されます。空気抵抗により、時間はかかりますが徐々に中央で停止します。

背中を押す（加速）: 画面内の任意の場所をクリックすると、ブランコが現在運動している方向に向けて瞬間的な加速度が追加され、より高く揺らすことができます。

📄 ライセンス
MIT License
