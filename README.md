<div align="center">
  <img src="docs/assets/img/hero-banner.webp" alt="H5 捕鱼游戏 · H5 Fishing Arcade — Cocos Creator + Python/Node 服务端" width="100%">
  <h1>H5 捕鱼游戏 · H5 Fishing Arcade</h1>
  <p><b>浏览器打开即玩的 H5 捕鱼游戏源码｜Cocos Creator 2.4 + Python / Node.js 服务端 + 运营后台 + MySQL / Redis</b></p>
  <p>
    <img src="https://img.shields.io/badge/client-Cocos%20Creator%202.4-blue?style=for-the-badge" alt="Cocos Creator 2.4">
    <img src="https://img.shields.io/badge/server-Python%202.7%20%2B%20Node.js-green?style=for-the-badge" alt="Python 2.7 + Node.js">
    <img src="https://img.shields.io/badge/database-MySQL%205.7%20%2B%20Redis-orange?style=for-the-badge" alt="MySQL 5.7 + Redis">
    <img src="https://img.shields.io/badge/platform-Web%20Mobile-lightgrey?style=for-the-badge" alt="Web Mobile">
    <a href="COMMERCIAL-LICENSE.md"><img src="https://img.shields.io/badge/license-Commercial-red?style=for-the-badge" alt="商业授权"></a>
    <a href="https://niubideren111.github.io/h5-fishing-arcade/"><img src="https://img.shields.io/badge/docs-online-0b9cd6?style=for-the-badge" alt="在线文档"></a>
  </p>
  <p>
    <a href="https://niubideren111.github.io/h5-fishing-arcade/">在线文档</a> ·
    <a href="https://niubideren111.github.io/h5-fishing-arcade/features.html">功能与系统</a> ·
    <a href="https://niubideren111.github.io/h5-fishing-arcade/architecture.html">架构与目录</a> ·
    <a href="https://niubideren111.github.io/h5-fishing-arcade/deployment.html">部署指南</a> ·
    <a href="https://niubideren111.github.io/h5-fishing-arcade/faq.html">常见问题</a>
  </p>
  <p>
    <a href="https://github.com/niubideren111/h5-fishing-arcade/stargazers"><img src="https://img.shields.io/github/stars/niubideren111/h5-fishing-arcade?style=for-the-badge" alt="GitHub stars"></a>
    <a href="https://github.com/niubideren111/h5-fishing-arcade/network/members"><img src="https://img.shields.io/github/forks/niubideren111/h5-fishing-arcade?style=for-the-badge" alt="GitHub forks"></a>
    <a href="https://github.com/niubideren111/h5-fishing-arcade/issues"><img src="https://img.shields.io/github/issues/niubideren111/h5-fishing-arcade?style=for-the-badge" alt="GitHub issues"></a>
  </p>
</div>

**简体中文** | [繁體中文](README.zh-TW.md) | [English](README.en.md)

**相关搜索：** H5 捕鱼游戏源码 · H5 捕鱼游戏 · web-fishing-game · Cocos Creator 捕鱼游戏 · Python 捕鱼服务端 · Node.js 游戏服务端 · WebSocket 实时游戏 · 捕鱼运营后台

## 项目简介

**H5 Fishing Arcade** 是一套浏览器端捕鱼游戏项目：客户端使用 **Cocos Creator 2.4** 构建 Web Mobile，服务端使用 **Python 2.7（Twisted）+ Node.js**，数据层使用 **MySQL 5.7 + Redis**，覆盖三鱼场、9 种炮台、技能系统、多人实时对战、大厅系统与运营后台。

**English overview:** H5 Fishing Arcade is a browser-based fishing game project built with Cocos Creator 2.4, Python 2.7 (Twisted), Node.js, MySQL 5.7 and Redis. This repository documents its architecture, deployment and commercial licensing scope.

> **仓库范围说明（请先读）**
>
> 当前公开仓库提供项目文档、产品截图，以及客户端配置与协议相关文件的展示，用于技术了解、架构参考和项目评估。完整的 H5 客户端工程、Python/Node 服务端、运营后台、MySQL/Redis 数据、部署包和交付文档属于商业授权版本；公开仓库不能单独启动完整游戏。

## 在线文档

| 页面 | 内容 |
| --- | --- |
| [文档首页](https://niubideren111.github.io/h5-fishing-arcade/) | 项目概览、技术栈、截图与仓库范围 |
| [功能与系统](https://niubideren111.github.io/h5-fishing-arcade/features.html) | 捕鱼玩法、大厅系统、运营后台 |
| [架构与目录](https://niubideren111.github.io/h5-fishing-arcade/architecture.html) | 客户端/服务端/数据库分层、目录与公开文件说明 |
| [部署指南](https://niubideren111.github.io/h5-fishing-arcade/deployment.html) | 运行环境、服务端启动、H5 客户端与后台部署 |
| [常见问题](https://niubideren111.github.io/h5-fishing-arcade/faq.html) | 仓库范围、商业授权、部署与技术支持 |

> 文档站通过 GitHub Pages 发布；如果文档站暂时不可访问，也可以直接查看仓库中的 [`docs/`](docs/) 静态文件。

## 功能与模块（完整商业版本）

### 捕鱼玩法

- 三个鱼场：**新手海滩**、**深海巨兽**、**幽灵船长**
- 9 种炮台皮肤，倍率 1~1000 倍自由切换
- 技能：冰冻、锁定、自动开炮、核弹、激光
- 鱼种：小鱼 / 中鱼 / 大鱼 / BOSS 鱼（黄金鱼、年兽）
- 掉落：金币、钻石、卡片、水晶、道具
- 多人同桌、实时结算、聊天、表情

### 大厅系统

- 游客登录、账号登录
- 商城（金币、钻石、道具）
- 兑换商城（勋章兑换）
- 充值（多档位、首充双倍）
- VIP 系统、贵族月卡
- 每日签到、新手任务、每日任务
- 排行榜（财富榜 / 经验榜 / 魅力榜）
- 仓库、社交好友、聊天、活动中心、红包

### 运营后台

- 数据看板（在线、注册、充值、流水）
- 用户管理（查询、改金币/钻石、封号）
- 订单管理（查询、补单）
- 商城配置（商品上下架、价格）
- 活动管理、公告、兑换码
- 操作日志

## 技术栈

| 层 | 技术 |
| --- | --- |
| 客户端 | Cocos Creator 2.4 → Web Mobile |
| 服务端 | Python 2.7（Twisted）+ Node.js 14~16 |
| 数据库 | MySQL 5.7 + Redis |
| 通信 | HTTP + WebSocket/TCP |
| 部署 | Node / Nginx + frp 外网穿透 |

## 当前公开仓库内容

| 路径/文件 | 说明 |
| --- | --- |
| `README.md` | 项目介绍、文档入口和授权说明 |
| `docs/` | GitHub Pages 文档站、产品截图与 SEO 文件 |
| `BYCannonConfig.js`、`BYFishConfig.js`、`BYGuideConfig.js`、`BYRoomTopActiveConfig.js` | 客户端炮台、鱼种、引导、房间活动等配置示例 |
| `FishDefine.js`、`FishInit.js`、`FishMng.js`、`FishProtocol.js` | 客户端定义、初始化、鱼管理与协议模块示例 |

完整商业版本额外包含：完整 `client_h5/`、`server/trunk/`、`server/util-server/`、`server/qm2cliadmin-admin/`、`database/`、`deploy/`、`project/` 及交付文档。

```text
H5 Fishing Arcade（完整商业版本）
├── client_h5/                H5 客户端源码（Cocos Creator 工程）
├── server/                   服务端源码
│   ├── trunk/                Python 游戏服务
│   ├── util-server/          Node 工具服务
│   └── qm2cliadmin-admin/    运营后台
├── database/                 数据库备份
├── deploy/                   部署包（已构建的 web-mobile）
├── project/                  项目资料
└── docs/                     部署文档与文档站
```

## 产品截图

<table>
  <tr>
    <td><img src="docs/assets/screenshots/h5-fishing-game-room-select.webp" alt="H5 捕鱼游戏房间选择界面：新手海滩、深海巨兽、幽灵船长" width="380"></td>
    <td><img src="docs/assets/screenshots/h5-fishing-game-battle-2.webp" alt="H5 捕鱼游戏实时对战画面：炮台、技能与鱼群" width="380"></td>
  </tr>
  <tr>
    <td><img src="docs/assets/screenshots/h5-fishing-game-backpack.webp" alt="H5 捕鱼游戏背包界面" width="380"></td>
    <td><img src="docs/assets/screenshots/h5-fishing-game-shop.webp" alt="H5 捕鱼游戏商城界面" width="380"></td>
  </tr>
  <tr>
    <td><img src="docs/assets/screenshots/h5-fishing-game-admin-dashboard.webp" alt="H5 捕鱼游戏运营后台数据管理界面" width="380"></td>
    <td><img src="docs/assets/screenshots/h5-fishing-game-admin-users.webp" alt="H5 捕鱼游戏运营后台列表界面" width="380"></td>
  </tr>
</table>

更多截图与说明请见 [文档首页](https://niubideren111.github.io/h5-fishing-arcade/)。

## 快速开始

以下内容为**完整商业版本**的部署概览；公开仓库只包含文档、截图与客户端配置/协议展示，不能单独启动完整工程。

### 1. 服务端

```bash
# 安装 PyPy
cd /opt && tar xjf pypy2-v7.3.0-linux64.tar.bz2 && ln -s /opt/pypy/bin/pypy /usr/local/bin/pypy

# 安装依赖
export PYTHONPATH=/opt/pypy/site-packages
pypy -m pip install twisted pymysql redis python-dateutil msgpack ujson cffi psutil six

# 导入数据库
mysql -uroot -p -e "CREATE DATABASE qmfishdb DEFAULT CHARSET utf8mb4;"
tar xzf database/db_dump.tar.gz
mysql -uroot -p qmfishdb < db_dump/qm2fishdb.sql

# 启动 Redis 并载入配置
redis-server --port 6379 --daemonize yes
cd server/trunk/run/bin/script && bash create_redis.sh
cd server/trunk && pypy config_online/json2redis.py

# 启动游戏服
cd run && redis-cli set 'freetime:server' "$(cat out.server.json)"
bash bin/script/start_auto.sh
```

### 2. H5 客户端

```bash
cd deploy/web-mobile
node ../h5-server.js
# 或
npx http-server -p 8088 .
```

浏览器打开 `http://localhost:8088/`。

### 3. 运营后台

```bash
cd server/qm2cliadmin-admin
npm install && node app.js
```

## 修改服务器地址

H5 客户端需要修改配置后重新构建：

| 位置 | 说明 |
| --- | --- |
| `client_h5/trunk/assets/Script/Config` | 服务器地址、网关地址 |
| `deploy/web-mobile/src/settings.js` | 构建产物中的配置 |

修改完成后使用 Cocos Creator 重新构建，并覆盖 `deploy/web-mobile/`。

## 授权与合作

本项目为**商业源码，非开源项目**。公开仓库内容仅用于个人学习、技术研究与项目评估，未经书面授权不得用于商业运营、二次分发、换皮发布或衍生商业产品；完整商业版本需另行授权交付。

- 商业授权说明：[COMMERCIAL-LICENSE.md](COMMERCIAL-LICENSE.md)
- 版权与使用限制：[LICENSE](LICENSE)
- Telegram：[@fox_lovemyself](https://t.me/fox_lovemyself)
- Email：<zyue02561@gmail.com>
- 问题反馈：[GitHub Issues](https://github.com/niubideren111/h5-fishing-arcade/issues)

商业部署前，请自行确认所在国家或地区对游戏、支付、虚拟资产、广告、未成年人保护与数据合规的法律法规要求。

---

<p align="center">⭐ 如果这个项目对你有帮助，欢迎 Star</p>
