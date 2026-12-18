# 國際基岩版 26.71 升級記錄

核對日期為 2026-12-16。起點是 GitHub `MainDev` 的 [0c1f5f7](https://github.com/SilenceAic/Mizuno-16-Craft-BE-CIT/commit/0c1f5f78407e8b3b0253b19683c833121b1a979f)（2026-09-11）。當時最低引擎為 1.26.40，Script API 為 2.9.0。

**專案版本為 2.0.0，目標遊戲版本為 26.71，最低引擎與內容基線為 1.26.70。** 26.71 是 12 月 15 日的修補版，沿用 26.70 的穩定 API 及定義格式。兩個包的 UUID 保持不變。清單、模組和互相依賴的 `version` 跟隨 `package.json`，本次為 `[2, 0, 0]`。`min_engine_version` 保持 `[1, 26, 70]`。不需要開啟實驗功能。首次套用到既有世界時，建議先在世界副本測試。

## 自上次提交以來的官方變更

下表按 [正式版更新列表](https://feedback.minecraft.net/hc/en-us/sections/360001186971-Release-Changelogs) 整理與裝飾包有關的變更。版本欄連到各版原文。新增能力不代表本包都已啟用。

| 正式版 | 穩定 Script API | 方塊、實體及內容格式 |
| --- | --- | --- |
| [26.50 · 9 月 15 日](https://feedback.minecraft.net/hc/en-us/articles/48826825649933-Minecraft-Bedrock-Edition-26-50-Changelog-Wilderness-Bound) | server 2.10.0、server-ui 2.2.0。Dimension.getBlocks 採用 BlockQueryOptions，增加方塊體積距離查詢、相機震動、潛行事件和方塊動態屬性。 | 水平多方塊正式可用，填充 API 也處理多方塊。實體的 instant_despawn 等元件驗證更嚴格。 |
| [26.60 · 10 月 27 日](https://feedback.minecraft.net/hc/en-us/articles/49852828563853-Minecraft-Bedrock-Edition-26-60-Changelog) | server 2.11.0、server-ui 2.3.0。WorldClock、時間標記、音效控制、spawnXp 及表單提示功能轉正。 | 碰撞盒的物件形式需改用陣列。強化多個實體元件的結構檢查，包括計時、物品欄與效果。 |
| [26.70 · 12 月 8 日](https://feedback.minecraft.net/hc/en-us/articles/50315932701837-Minecraft-Bedrock-Edition-26-70-Changelog) | server 2.12.0、server-ui 2.4.0。開放具名方塊排程、振動屬性查詢、多按鈕列。上下方塊搜尋改用 BlockSearchOptions，射線長度加強範圍檢查。 | 碰撞盒陣列改用 min/max，最多 32 個。挖掘時間欄位改名。鄰居更新、振動元件轉正。實體 trail 和投射物定義有更新。 |
| [26.71 · 12 月 15 日](https://feedback.minecraft.net/hc/en-us/articles/51139845580557-Minecraft-Bedrock-Edition-26-71-Hotfix-Changelog) | 沿用 2.12.0。 | 修復部分世界範本未啟用資源包、堆肥桶及雙箱顯示等問題。 |

中間修補版包括 [26.51](https://feedback.minecraft.net/hc/en-us/articles/48915928859789-Minecraft-Bedrock-Edition-26-51-Hotfix-Changelog) 的密集連接方塊崩潰、[26.52](https://feedback.minecraft.net/hc/en-us/articles/49175370527501-Minecraft-Bedrock-Edition-26-52-Hotfix-Changelog) 的物品顯示與平台穩定性、[26.62](https://feedback.minecraft.net/hc/en-us/articles/50159598275725-Minecraft-Bedrock-Edition-26-62-Hotfix-Changelog) 的方塊選取妨礙實體互動，以及 [26.63](https://feedback.minecraft.net/hc/en-us/articles/50306516691853-Minecraft-Bedrock-Edition-26-63-Hotfix-Changelog) 的啟動與多人連線修復。這些修補版均未要求本包更換 Script API 版本。

## 本包如何遷移

- **腳本**。npm 鎖定 `@minecraft/server 2.12.0`、`@minecraft/server-ui 2.4.0`、`@minecraft/vanilla-data 1.26.70`、`@minecraft/math 2.4.1`。行為包只有直接載入 server，未額外宣告 UI 依賴。同步根目錄的型別快照，更新方塊查詢、床鋪騎乘、輸入權限與天氣 API。睡眠中斷線可在重連時還原輸入權限。舊版雙層方塊的實作保留為匯出，當前無引用，故不註冊。
- **186 個方塊**。根元件及排列均按新座標轉換碰撞盒。既有 [26.20 格式規則](https://feedback.minecraft.net/hc/en-us/articles/45400537384333-Minecraft-Bedrock-Edition-26-20-Changelog) 也一併處理，包括標籤和環境遮蔽。將 51 個越界碰撞子盒和 57 個越界選取框裁至合法範圍，4 個零體積碰撞改為停用，外觀模型未縮放。側向放置明列四個水平方向。床鋪補齊預設幾何，依[挖掘元件文件](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/blockreference/examples/blockcomponents/minecraftblock_destructible_by_mining) 將 0.4 秒換成 8 ticks。
- **210 個行為實體、3 個物品**。使用 1.26.70。按照 [pushable 的拆分規則](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/entityreference/examples/entitycomponents/minecraftcomponent_pushable?view=minecraft-bedrock-stable) 保留活塞推動設定。更新座椅、旋轉與穿透參數，修復 bone_1a 結構、potato_1 點選框和 paper_0 負寬度。保留舊 ID `cit:raw_porkchop_4.geo` 並補上客戶端映射。床的隱形座椅無需渲染，其餘 209 個實體均對應客戶端定義。
- **配方和資源包**。保留伺服器可讀的 172 個配方，配方、模型、動畫及客戶端定義各自沿用支援的格式。橡樹苗加花盆直排合成 `cit:oak_sapling_0`，橫排合成 `cit:oak_sapling_2`。移除 14 個無法合成的空氣佔位配方，未新增自訂材料規則。四種活板門、木桶 0–2、製圖台 0–2、燈籠 0–3 仍可透過指令取得。執行 `node scripts/generate-recipes.js` 可列出缺少配方的方塊。

執行 `npm run 1` 時，缺少的配方草稿會生成到 `dist/recipe-drafts/`，不會載入遊戲。將草稿中的 `TODO` 替換為實際材料，完成設計後移入行為包的 `recipes/`。草稿屬於建置輸出，執行 `npm run clean` 前請保存編輯成果。

## 建置與驗證

在專案根目錄執行 `npm ci` 和 `npm run 2`。正式打包前會自動執行 `npm run check`，包含 TypeScript、行為包 JavaScript、JSON 語法、清單依賴、碰撞盒、實體與幾何引用及 ESLint 等檢查。原始行為包仍保有可獨立使用的入口，打包時只收錄一次編譯後的 `scripts/main.js`，並排除開發用玩家身分輸出。

本次在 Windows [Bedrock Dedicated Server](https://www.minecraft.net/en-us/download/server/bedrock) 1.26.71.1 的獨立測試世界載入生產包。解包後在測試副本加入探針，逐一放置並讀回 186 個方塊的 ID、放置面及標籤。另在未加探針的世界中逐一召喚 210 個實體。兩組均全數通過。這些檢查未覆蓋所有排列或玩家操作。

客戶端回歸測試應優先檢查斜視角選取、牆面與天花板吸附、製圖台半透明材質、床鋪睡眠中重連、多人同步與既有世界升級。專用伺服器無法驗證實際畫面、RTX 或玩家輸入。
