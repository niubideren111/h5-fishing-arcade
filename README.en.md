<div align="center">
  <img src="docs/assets/img/hero-banner.webp" alt="H5 Fishing Arcade — Cocos Creator + Python/Node server" width="100%">
  <h1>H5 Fishing Arcade</h1>
  <p><b>Browser-based fishing game source code｜Cocos Creator 2.4 + Python / Node.js server + operations admin + MySQL / Redis</b></p>
  <p>
    <img src="https://img.shields.io/badge/client-Cocos%20Creator%202.4-blue?style=for-the-badge" alt="Cocos Creator 2.4">
    <img src="https://img.shields.io/badge/server-Python%202.7%20%2B%20Node.js-green?style=for-the-badge" alt="Python 2.7 + Node.js">
    <img src="https://img.shields.io/badge/database-MySQL%205.7%20%2B%20Redis-orange?style=for-the-badge" alt="MySQL 5.7 + Redis">
    <img src="https://img.shields.io/badge/platform-Web%20Mobile-lightgrey?style=for-the-badge" alt="Web Mobile">
    <a href="COMMERCIAL-LICENSE.md"><img src="https://img.shields.io/badge/license-Commercial-red?style=for-the-badge" alt="Commercial license"></a>
    <a href="https://niubideren111.github.io/h5-fishing-arcade/"><img src="https://img.shields.io/badge/docs-online-0b9cd6?style=for-the-badge" alt="Documentation"></a>
  </p>
  <p>
    <a href="https://niubideren111.github.io/h5-fishing-arcade/">Documentation</a> ·
    <a href="https://niubideren111.github.io/h5-fishing-arcade/features.html">Features</a> ·
    <a href="https://niubideren111.github.io/h5-fishing-arcade/architecture.html">Architecture</a> ·
    <a href="https://niubideren111.github.io/h5-fishing-arcade/deployment.html">Deployment</a> ·
    <a href="https://niubideren111.github.io/h5-fishing-arcade/faq.html">FAQ</a>
  </p>
</div>

[简体中文](README.md) | [繁體中文](README.zh-TW.md) | **English**

## Overview

**H5 Fishing Arcade** is a browser-based fishing game project. The client is built with **Cocos Creator 2.4 → Web Mobile**; the server uses **Python 2.7 (Twisted) + Node.js**; data is stored in **MySQL 5.7 + Redis**. The complete commercial edition includes three fishing rooms, nine cannon skins, skill systems, real-time multiplayer, a lobby and an operations admin.

> **Repository scope**
>
> This public repository provides project documentation, product screenshots and selected client configuration/protocol sample files for technical evaluation and architecture reference. The complete commercial edition — full H5 client project, Python/Node server, operations admin, MySQL/Redis data and deployment package — is delivered under a separate commercial license. The public repository cannot run the complete game by itself.

## Documentation

| Page | Content |
| --- | --- |
| [Documentation home](https://niubideren111.github.io/h5-fishing-arcade/) | Overview, stack, screenshots and repository scope |
| [Features](https://niubideren111.github.io/h5-fishing-arcade/features.html) | Gameplay, lobby systems and operations admin |
| [Architecture](https://niubideren111.github.io/h5-fishing-arcade/architecture.html) | Client/server/database layers and repository structure |
| [Deployment](https://niubideren111.github.io/h5-fishing-arcade/deployment.html) | Runtime requirements, server, H5 build and admin |
| [FAQ](https://niubideren111.github.io/h5-fishing-arcade/faq.html) | Repository scope, licensing, deployment and support |

The main documentation is in Simplified Chinese; this README summarizes the project for English readers.

## Complete commercial edition

- Three fishing rooms: Starter Beach, Deep Sea Behemoth and Ghost Captain
- Nine cannon skins and multiplier switching from 1× to 1000×
- Skills: freeze, lock, auto-fire, nuclear bomb and laser
- Fish tiers and drops: coins, diamonds, cards, crystals and items
- Real-time multiplayer, settlement, chat and emotes
- Lobby: guest/account login, shop, VIP, monthly pass, daily sign-in, missions, leaderboards, inventory, friends, chat and events
- Operations admin: dashboard, user management, order query, shop configuration, announcements and audit logs

## Technology stack

| Layer | Technology |
| --- | --- |
| Client | Cocos Creator 2.4 → Web Mobile |
| Server | Python 2.7 (Twisted) + Node.js 14–16 |
| Database | MySQL 5.7 + Redis |
| Communication | HTTP + WebSocket/TCP |
| Deployment | Node / Nginx + frp |

## Public repository contents

The current public repository includes documentation, product screenshots, and selected client configuration/protocol sample files such as `BYCannonConfig.js`, `BYFishConfig.js`, `FishDefine.js`, `FishInit.js`, `FishMng.js` and `FishProtocol.js`.

The complete commercial edition additionally contains the `client_h5/`, `server/trunk/`, `server/util-server/`, `server/qm2cliadmin-admin/`, `database/`, `deploy/` and `project/` directories.

## License and contact

This is **commercial source code, not an open-source project**. Public content is provided for personal study, technical research and project evaluation only. Commercial use, redistribution, white-label publishing or derivative commercial products require prior written permission.

- [Commercial license](COMMERCIAL-LICENSE.md)
- [Copyright and usage terms](LICENSE)
- Telegram: [@fox_lovemyself](https://t.me/fox_lovemyself)
- Email: <zyue02561@gmail.com>
- GitHub Issues: [niubideren111/h5-fishing-arcade](https://github.com/niubideren111/h5-fishing-arcade/issues)

Before commercial deployment, verify applicable local laws and regulations for games, payments, virtual assets, advertising, minors and data protection.

---

<p align="center">⭐ If this project helps you, please consider starring the repository.</p>
