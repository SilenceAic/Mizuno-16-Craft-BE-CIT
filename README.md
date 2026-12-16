<div align="center">

![Minecraft Version](https://img.shields.io/badge/Minecraft_Bedrock-26.70+-green.svg)
![Version](https://img.shields.io/badge/版本-1.2.0-blue.svg)
![License](https://img.shields.io/badge/許可證-MIT-yellow.svg)

[項目簡介](#項目簡介) • [功能特性](#功能特性) • [開發指南](#開發指南) • [貢獻](#貢獻)

</div>

---

<a id="項目簡介"></a>

## 📖 項目簡介

**Mizuno 16 Craft BE CIT** 是基於 Java 版 Mizuno 16 Craft 1.20.1 CIT 的基岩版移植項目。本項目透過 TypeScript 和腳本 API 實現了自訂物品紋理（CIT）功能，讓基岩版玩家也能享受到 Java 版的精美紋理體驗。

<a id="功能特性"></a>

### ✨ 功能特性

- 🎨 **自訂物品紋理（CIT）**：支援基於物品屬性的動態紋理切換
- 🌳 **豐富的方塊變體**：包含多種植物、方塊的隨機紋理變體
- ✨ **光線追蹤支援**：兼容 RTX 光線追蹤渲染
---

## 🎯 適用版本

- **Minecraft 國際基岩版**：26.70 起，已在 26.71 專用伺服器上驗證。使用穩定版 `@minecraft/server 2.12.0`，無需開啟 Beta API。
- [26.70 / 26.71 升級記錄、相容性及配方變更](docs/bedrock-26.71.md)
- **平台支援**: Windows 10/11, Xbox, PlayStation, Android, iOS, Nintendo Switch

---

<a id="開發指南"></a>

## 🛠️ 開發指南

### 前置要求

在開始之前，請確保已安裝以下工具：

- [Node.js](https://nodejs.org/)（使用 24 LTS 驗證）
- 在專案根目錄執行 `npm ci`，安裝鎖定的 TypeScript 與 Minecraft 依賴。

### 可用的 NPM 命令

```bash
# 構建項目
npm run build

# 監視模式（自動編譯和部署）
npm run 1

# 生成生產版本
npm run build:production

# 建立 .mcaddon 檔案
npm run mcaddon

# 建立生產版 .mcaddon 檔案
npm run 2

# 檢查 TypeScript、執行期 JavaScript、資源定義與 ESLint
npm run check

# 清理構建檔案
npm run clean
```

---

## 👥 作者與貢獻者

- **@Mizuno** - 原作者（Java 版）
- **@LingAic** - 基岩版移植
- **@TBQ4416** - 前輩
- **@Fallen.** - 資源包貢獻

### 相關連結

- Mizuno作品页：[https://mizunomcmemo.blogspot.com/](https://mizunomcmemo.blogspot.com/)
- B站主頁: [https://space.bilibili.com/487185196](https://space.bilibili.com/487185196?spm_id_from=333.337.0.0)

---

## 📄 許可證

本項目採用 MIT 許可證 - 查看 [LICENSE](LICENSE) 檔案了解詳情

---

## 🐛 問題回饋

如果你遇到任何問題或有建議，請：

1. 在 [Issues](https://github.com/SilenceAic/Mizuno-16-Craft-BE-CIT/issues) 頁面建立新問題
2. 提供詳細的問題描述和複現步驟
3. 附上你的 Minecraft 版本和裝置資訊

---

## 📚 相關資源

- [Minecraft 基岩版腳本 API 文件](https://learn.microsoft.com/minecraft/creator/)
- [基岩版開發 Wiki](https://wiki.bedrock.dev/)
- [TypeScript 官方文件](https://www.typescriptlang.org/docs/)

---

## ⚠️ 注意事項

- 正式發佈請使用 `npm run 2`，檔案位於 `dist/packages/Mizuno 16 Craft BE CIT.mcaddon`。開發構建保留玩家身分調試訊息。

## 🌟 致謝

感謝所有為本項目做出貢獻的開發者和測試人員，以及 Minecraft 基岩版社群的支援！

如果這個項目對你有幫助，歡迎給個 ⭐ Star！

---

<div align="center">

**Made with ❤️ for Minecraft Community**

</div>
