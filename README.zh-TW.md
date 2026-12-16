<div align="center">
  <img src="docs/assets/img/hero-banner.webp" alt="H5 捕魚遊戲 · H5 Fishing Arcade — Cocos Creator + Python/Node 服務端" width="100%">
  <h1>H5 捕魚遊戲 · H5 Fishing Arcade</h1>
  <p><b>瀏覽器開啟即玩的 H5 捕魚遊戲原始碼｜Cocos Creator 2.4 + Python / Node.js 服務端 + 運營後臺 + MySQL / Redis</b></p>
  <p>
    <img src="https://img.shields.io/badge/client-Cocos%20Creator%202.4-blue?style=for-the-badge" alt="Cocos Creator 2.4">
    <img src="https://img.shields.io/badge/server-Python%202.7%20%2B%20Node.js-green?style=for-the-badge" alt="Python 2.7 + Node.js">
    <img src="https://img.shields.io/badge/database-MySQL%205.7%20%2B%20Redis-orange?style=for-the-badge" alt="MySQL 5.7 + Redis">
    <img src="https://img.shields.io/badge/platform-Web%20Mobile-lightgrey?style=for-the-badge" alt="Web Mobile">
    <a href="COMMERCIAL-LICENSE.md"><img src="https://img.shields.io/badge/license-Commercial-red?style=for-the-badge" alt="商業授權"></a>
    <a href="https://niubideren111.github.io/h5-fishing-arcade/"><img src="https://img.shields.io/badge/docs-online-0b9cd6?style=for-the-badge" alt="線上文件"></a>
  </p>
  <p>
    <a href="https://niubideren111.github.io/h5-fishing-arcade/">線上文件</a> ·
    <a href="https://niubideren111.github.io/h5-fishing-arcade/features.html">功能與系統</a> ·
    <a href="https://niubideren111.github.io/h5-fishing-arcade/architecture.html">架構與目錄</a> ·
    <a href="https://niubideren111.github.io/h5-fishing-arcade/deployment.html">部署指南</a> ·
    <a href="https://niubideren111.github.io/h5-fishing-arcade/faq.html">常見問題</a>
  </p>
  <p>
    <a href="https://github.com/niubideren111/h5-fishing-arcade/stargazers"><img src="https://img.shields.io/github/stars/niubideren111/h5-fishing-arcade?style=for-the-badge" alt="GitHub stars"></a>
    <a href="https://github.com/niubideren111/h5-fishing-arcade/network/members"><img src="https://img.shields.io/github/forks/niubideren111/h5-fishing-arcade?style=for-the-badge" alt="GitHub forks"></a>
    <a href="https://github.com/niubideren111/h5-fishing-arcade/issues"><img src="https://img.shields.io/github/issues/niubideren111/h5-fishing-arcade?style=for-the-badge" alt="GitHub issues"></a>
  </p>
</div>

[简体中文](README.md) | **繁體中文** | [English](README.en.md)

**相關搜尋：** H5 捕魚遊戲原始碼 · H5 捕魚遊戲 · web-fishing-game · Cocos Creator 捕魚遊戲 · Python 捕魚服務端 · Node.js 遊戲服務端 · WebSocket 實時遊戲 · 捕魚運營後臺

## 專案簡介

**H5 Fishing Arcade** 是一套瀏覽器端捕魚遊戲專案：客戶端使用 **Cocos Creator 2.4** 構建 Web Mobile，服務端使用 **Python 2.7（Twisted）+ Node.js**，資料層使用 **MySQL 5.7 + Redis**，覆蓋三魚場、9 種炮臺、技能系統、多人實時對戰、大廳系統與運營後臺。

**English overview:** H5 Fishing Arcade is a browser-based fishing game project built with Cocos Creator 2.4, Python 2.7 (Twisted), Node.js, MySQL 5.7 and Redis. This repository documents its architecture, deployment and commercial licensing scope.

> **倉庫範圍說明（請先讀）**
>
> 當前公開倉庫提供專案文件、產品截圖，以及客戶端配置與協議相關檔案的展示，用於技術瞭解、架構參考和專案評估。完整的 H5 客戶端工程、Python/Node 服務端、運營後臺、MySQL/Redis 資料、部署包和交付文件屬於商業授權版本；公開倉庫不能單獨啟動完整遊戲。

## 線上文件

| 頁面 | 內容 |
| --- | --- |
| [文件首頁](https://niubideren111.github.io/h5-fishing-arcade/) | 專案概覽、技術棧、截圖與倉庫範圍 |
| [功能與系統](https://niubideren111.github.io/h5-fishing-arcade/features.html) | 捕魚玩法、大廳系統、運營後臺 |
| [架構與目錄](https://niubideren111.github.io/h5-fishing-arcade/architecture.html) | 客戶端/服務端/資料庫分層、目錄與公開檔案說明 |
| [部署指南](https://niubideren111.github.io/h5-fishing-arcade/deployment.html) | 執行環境、服務端啟動、H5 客戶端與後臺部署 |
| [常見問題](https://niubideren111.github.io/h5-fishing-arcade/faq.html) | 倉庫範圍、商業授權、部署與技術支援 |

> 文件站透過 GitHub Pages 釋出；如果文件站暫時不可訪問，也可以直接檢視倉庫中的 [`docs/`](docs/) 靜態檔案。

## 功能與模組（完整商業版本）

### 捕魚玩法

- 三個魚場：**新手海灘**、**深海巨獸**、**幽靈船長**
- 9 種炮臺皮膚，倍率 1~1000 倍自由切換
- 技能：冰凍、鎖定、自動開炮、核彈、鐳射
- 魚種：小魚 / 中魚 / 大魚 / BOSS 魚（黃金魚、年獸）
- 掉落：金幣、鑽石、卡片、水晶、道具
- 多人同桌、實時結算、聊天、表情

### 大廳系統

- 遊客登入、賬號登入
- 商城（金幣、鑽石、道具）
- 兌換商城（勳章兌換）
- 充值（多檔位、首充雙倍）
- VIP 系統、貴族月卡
- 每日簽到、新手任務、每日任務
- 排行榜（財富榜 / 經驗榜 / 魅力榜）
- 倉庫、社交好友、聊天、活動中心、紅包

### 運營後臺

- 資料看板（線上、註冊、充值、流水）
- 使用者管理（查詢、改金幣/鑽石、封號）
- 訂單管理（查詢、補單）
- 商城配置（商品上下架、價格）
- 活動管理、公告、兌換碼
- 操作日誌

## 技術棧

| 層 | 技術 |
| --- | --- |
| 客戶端 | Cocos Creator 2.4 → Web Mobile |
| 服務端 | Python 2.7（Twisted）+ Node.js 14~16 |
| 資料庫 | MySQL 5.7 + Redis |
| 通訊 | HTTP + WebSocket/TCP |
| 部署 | Node / Nginx + frp 外網穿透 |

## 當前公開倉庫內容

| 路徑/檔案 | 說明 |
| --- | --- |
| `README.md` | 專案介紹、文件入口和授權說明 |
| `docs/` | GitHub Pages 文件站、產品截圖與 SEO 檔案 |
| `BYCannonConfig.js`、`BYFishConfig.js`、`BYGuideConfig.js`、`BYRoomTopActiveConfig.js` | 客戶端炮臺、魚種、引導、房間活動等配置示例 |
| `FishDefine.js`、`FishInit.js`、`FishMng.js`、`FishProtocol.js` | 客戶端定義、初始化、魚管理與協議模組示例 |

完整商業版本額外包含：完整 `client_h5/`、`server/trunk/`、`server/util-server/`、`server/qm2cliadmin-admin/`、`database/`、`deploy/`、`project/` 及交付文件。

```text
H5 Fishing Arcade（完整商業版本）
├── client_h5/                H5 客戶端原始碼（Cocos Creator 工程）
├── server/                   服務端原始碼
│   ├── trunk/                Python 遊戲服務
│   ├── util-server/          Node 工具服務
│   └── qm2cliadmin-admin/    運營後臺
├── database/                 資料庫備份
├── deploy/                   部署包（已構建的 web-mobile）
├── project/                  專案資料
└── docs/                     部署文件與文件站
```

## 產品截圖

<table>
  <tr>
    <td><img src="docs/assets/screenshots/h5-fishing-game-room-select.webp" alt="H5 捕魚遊戲房間選擇介面：新手海灘、深海巨獸、幽靈船長" width="380"></td>
    <td><img src="docs/assets/screenshots/h5-fishing-game-battle-2.webp" alt="H5 捕魚遊戲實時對戰畫面：炮臺、技能與魚群" width="380"></td>
  </tr>
  <tr>
    <td><img src="docs/assets/screenshots/h5-fishing-game-backpack.webp" alt="H5 捕魚遊戲揹包介面" width="380"></td>
    <td><img src="docs/assets/screenshots/h5-fishing-game-shop.webp" alt="H5 捕魚遊戲商城介面" width="380"></td>
  </tr>
  <tr>
    <td><img src="docs/assets/screenshots/h5-fishing-game-admin-dashboard.webp" alt="H5 捕魚遊戲運營後臺資料管理介面" width="380"></td>
    <td><img src="docs/assets/screenshots/h5-fishing-game-admin-users.webp" alt="H5 捕魚遊戲運營後臺列表介面" width="380"></td>
  </tr>
</table>

更多截圖與說明請見 [文件首頁](https://niubideren111.github.io/h5-fishing-arcade/)。

## 快速開始

以下內容為**完整商業版本**的部署概覽；公開倉庫只包含文件、截圖與客戶端配置/協議展示，不能單獨啟動完整工程。

### 1. 服務端

```bash
# 安裝 PyPy
cd /opt && tar xjf pypy2-v7.3.0-linux64.tar.bz2 && ln -s /opt/pypy/bin/pypy /usr/local/bin/pypy

# 安裝依賴
export PYTHONPATH=/opt/pypy/site-packages
pypy -m pip install twisted pymysql redis python-dateutil msgpack ujson cffi psutil six

# 匯入資料庫
mysql -uroot -p -e "CREATE DATABASE qmfishdb DEFAULT CHARSET utf8mb4;"
tar xzf database/db_dump.tar.gz
mysql -uroot -p qmfishdb < db_dump/qm2fishdb.sql

# 啟動 Redis 並載入配置
redis-server --port 6379 --daemonize yes
cd server/trunk/run/bin/script && bash create_redis.sh
cd server/trunk && pypy config_online/json2redis.py

# 啟動遊戲服
cd run && redis-cli set 'freetime:server' "$(cat out.server.json)"
bash bin/script/start_auto.sh
```

### 2. H5 客戶端

```bash
cd deploy/web-mobile
node ../h5-server.js
# 或
npx http-server -p 8088 .
```

瀏覽器開啟 `http://localhost:8088/`。

### 3. 運營後臺

```bash
cd server/qm2cliadmin-admin
npm install && node app.js
```

## 修改伺服器地址

H5 客戶端需要修改配置後重新構建：

| 位置 | 說明 |
| --- | --- |
| `client_h5/trunk/assets/Script/Config` | 伺服器地址、閘道器地址 |
| `deploy/web-mobile/src/settings.js` | 構建產物中的配置 |

修改完成後使用 Cocos Creator 重新構建，並覆蓋 `deploy/web-mobile/`。

## 授權與合作

本專案為**商業原始碼，非開源專案**。公開倉庫內容僅用於個人學習、技術研究與專案評估，未經書面授權不得用於商業運營、二次分發、換皮釋出或衍生商業產品；完整商業版本需另行授權交付。

- 商業授權說明：[COMMERCIAL-LICENSE.md](COMMERCIAL-LICENSE.md)
- 版權與使用限制：[LICENSE](LICENSE)
- Telegram：[@fox_lovemyself](https://t.me/fox_lovemyself)
- Email：<zyue02561@gmail.com>
- 問題反饋：[GitHub Issues](https://github.com/niubideren111/h5-fishing-arcade/issues)

商業部署前，請自行確認所在國家或地區對遊戲、支付、虛擬資產、廣告、未成年人保護與資料合規的法律法規要求。

---

<p align="center">⭐ 如果這個專案對你有幫助，歡迎 Star</p>
