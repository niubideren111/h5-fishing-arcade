# h5-fishing-arcade|H5 捕鱼电玩城完整源码：

浏览器打开即玩，无需下载。Cocos Creator 客户端 + Python/Node 服务端 + 运营后台 + 数据库。含三个鱼场、9种炮台、技能系统、商城充值、兑奖、VIP、签到、任务、排行榜、 好友、聊天。附完整部署文档，可与原生 App 版共用服务端。
<h1 align="center">H5 捕鱼电玩城 · H5 Fishing Arcade</h1>

<p align="center">
  <b>浏览器打开即玩的捕鱼游戏 · 完整源码</b><br/>
  Cocos Creator 客户端 · Python/Node 服务端 · 运营后台 · 数据库
</p>

<p align="center">
  <img src="https://img.shields.io/badge/client-Cocos%20Creator%202.4-blue" />
  <img src="https://img.shields.io/badge/server-Python%202.7%20%2B%20Node.js-green" />
  <img src="https://img.shields.io/badge/db-MySQL%20%2B%20Redis-orange" />
  <img src="https://img.shields.io/badge/platform-Web%20%2F%20Mobile-lightgrey" />
  <img src="https://img.shields.io/badge/license-Commercial-red" />
</p>

---

## 这是什么

一套**可直接上线运营的 H5 捕鱼游戏完整源码**。

与原生 App 版最大的区别：**用户不用下载**，点开链接就能玩，手机/平板/电脑全兼容。

适合：
- 想快速搭捕鱼类网页游戏的团队
- 需要 H5 引流页/试玩版的项目
- 学习 H5 游戏 + 服务端架构的开发者
- 已有 App 版，想补一个 H5 入口的团队

---

## 为什么选 H5

| 对比 | H5 版 | 原生 App |
|---|---|---|
| 用户获取 | 点链接即玩 | 需下载安装 |
| 更新 | 发布即生效 | 需重新发版 |
| 跨平台 | 全设备兼容 | 分 Android/iOS |
| 分享传播 | 链接可分享 | 需应用商店 |
| 包体 | 无 | 50-100 MB |

---

## 游戏截图

> 建议放 5-8 张：大厅、三个鱼场、商城、兑奖、后台

| 大厅 | 鱼场 | 小游戏 |
|---|---|---|
| ![大厅](docs/screenshots/222222.png) | ![背包](docs/screenshots/3333.png) | ![商城](docs/screenshots/4444.png) |![兑换](docs/screenshots/5555.png) |![渔场](docs/screenshots/6666.png) |![渔场](docs/screenshots/7777.png) 
|![后台](docs/screenshots/88888.png) |![后台](docs/screenshots/99999.png) 
---

## 功能清单

### 捕鱼玩法
- 三个鱼场：**新手海滩**（1倍炮）、**深海巨兽**（30倍炮）、**幽灵船长**（300倍炮）
- 9 种炮台皮肤，倍率 1~1000 倍自由切换
- 技能：冰冻、锁定、自动开炮、核弹、激光
- 鱼种：小鱼 / 中鱼 / 大鱼 / BOSS 鱼（黄金鱼、年兽）
- 掉落：金币、钻石、卡片、水晶、道具
- 多人同桌、实时结算、聊天、表情

### 大厅系统
- 游客登录、账号登录
- 商城（买金币、买钻石、买道具）
- 兑奖商城（勋章兑换话费卡、京东卡）
- 充值（多档位、首充双倍）
- VIP 系统、贵族月卡
- 每日签到、新手任务、每日任务
- 排行榜（财富榜 / 经验榜 / 魅力榜）
- 仓库、社交好友、聊天、活动中心、红包

### 运营后台
- 数据看板（在线、注册、充值、输赢）
- 用户管理（查询、改金币/钻石、封号）
- 充值管理（订单查询、补单）
- 商城配置（商品上下架、价格）
- 活动管理、公告、兑换码
- 操作日志

---

## 技术栈

| 层 | 技术 |
|---|---|
| 客户端 | Cocos Creator 2.4 → Web Mobile |
| 服务端 | Python 2.7（Twisted）+ Node.js 14~16 |
| 数据库 | MySQL 5.7 + Redis |
| 通信 | HTTP + WebSocket/TCP |
| 部署 | Node / nginx + frp 外网穿透 |

---

## 项目结构

```
├── client_h5/                H5 客户端源码（Cocos Creator 工程）
├── server/                   服务端源码
│   ├── trunk/                Python 游戏服务
│   ├── util-server/          Node 工具服务
│   └── qm2cliadmin-admin/    运营后台
├── database/                 数据库备份（4 个库）
├── deploy/                   部署包（已构建的 web-mobile）
├── project/                  项目资料（产品/设计/美观）
└── docs/                     六份部署文档
```

---

## 快速开始

### 1. 服务端

```bash
# 装 PyPy
cd /opt && tar xjf pypy2-v7.3.0-linux64.tar.bz2 && ln -s /opt/pypy/bin/pypy /usr/local/bin/pypy

# 装依赖
export PYTHONPATH=/opt/pypy/site-packages
pypy -m pip install twisted pymysql redis python-dateutil msgpack ujson cffi psutil six

# 导入数据库
mysql -uroot -p -e "CREATE DATABASE qmfishdb DEFAULT CHARSET utf8mb4;"
tar xzf database/db_dump.tar.gz
mysql -uroot -p qmfishdb < db_dump/qm2fishdb.sql

# 启动 Redis
redis-server --port 6379 --daemonize yes
cd server/trunk/run/bin/script && bash create_redis.sh

# 载入配置
cd server/trunk && pypy config_online/json2redis.py

# 启动游戏服（34 进程）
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

浏览器打开 `http://localhost:8088/`

### 3. 运营后台

```bash
cd server/qm2cliadmin-admin
npm install && node app.js

```

---

## 改服务器地址

H5 客户端需要改配置后**重新构建**：

| 位置 | 说明 |
|---|---|
| `client_h5/trunk/assets/Script/Config` | 服务器地址、网关地址 |
| `deploy/web-mobile/src/settings.js` | 构建产物中的配置 |

改完用 Cocos Creator 重新构建 → 覆盖 `deploy/web-mobile/`。

---
---

## 授权与合作

本仓库为**商业源码**，非开源项目。购买/授权请联系：
- 邮箱：your@email.com
- 微信：your_wechat

仅供学习研究使用，禁止未授权商用、二次分发。

---

<p align="center">⭐ 如果这个项目对你有帮助，欢迎 Star</p>
