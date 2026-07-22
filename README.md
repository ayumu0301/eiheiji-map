# 永平寺町福祉マップ Prototype

## 使い方
1. `index.html` をブラウザで開く。
2. 地図が表示されない場合は、インターネット接続を確認する。Leaflet と OpenStreetMap のCDNを使用している。

## ファイル構成
- `index.html`: 画面構造
- `style.css`: デザイン
- `data.js`: 施設データ
- `app.js`: 地図・検索・絞り込み処理

## 次にやること
- `data.js` のサンプル施設を正式データに置き換える。
- 住所から緯度経度を確認する。
- Supabase を接続してログインと管理画面を実装する。
