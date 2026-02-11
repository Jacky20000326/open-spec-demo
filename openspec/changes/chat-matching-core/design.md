# 配對系統設計

## Context（背景）

這是一個全新的專案，我們正在建立匿名聊天室的第一個元件。目前沒有現有程式碼，我們選擇從配對核心開始，因為它是整個系統的基礎。

## Goals / Non-Goals（目標 / 非目標）

**Goals:**
- 實作簡單可靠的 FIFO 配對機制
- 提供清晰的 REST API 介面
- 使用記憶體儲存保持簡單（這階段不需要持久化）
- 為未來擴展（WebSocket、前端）預留清晰的介面

**Non-Goals:**
- 持久化儲存（暫不需要資料庫）
- 即時通訊功能（留待下一階段）
- 前端介面（本階段只做後端 API）
- 複雜的配對演算法（FIFO 就足夠）

## Decisions（決策）

### Decision 1: 技術棧選擇

**選擇：** TypeScript + Express + Node.js

**理由：**
- TypeScript 提供型別安全，減少執行時錯誤
- Express 簡單快速，適合 REST API
- Node.js 非同步特性適合處理多個併發請求
- 生態系統成熟，未來擴展容易

### Decision 2: 記憶體儲存

**選擇：** 使用簡單的陣列和 Map 儲存佇列和配對資訊

**理由：**
- 這階段重點是驗證邏輯，不需要複雜的儲存
- 記憶體儲存實作簡單，測試容易
- 未來可以輕易替換成 Redis 或資料庫
- 對於 MVP 來說效能足夠

**Trade-off（取捨）：**
- ❌ 伺服器重啟會遺失所有佇列資料
- ✅ 但實作快速，邏輯清晰

### Decision 3: API 設計

**選擇：** RESTful endpoints 回傳 JSON

**Endpoints:**
```
POST /join        → 加入佇列並嘗試配對
POST /leave       → 離開等待佇列
GET  /queue/status → 查詢佇列狀態
```

**理由：**
- REST 簡單直觀，易於測試
- 可以用 curl 或 Postman 快速驗證
- 未來升級到 WebSocket 時，這些 endpoint 仍可保留作為 fallback

## Architecture（架構）

```
┌─────────────────────────────────────┐
│         server.ts                   │
│  (Express routes + middleware)      │
└──────────────┬──────────────────────┘
               │
               ↓
┌─────────────────────────────────────┐
│    matchingService.ts               │
│  - addToQueue()                     │
│  - removeFromQueue()                │
│  - tryMatch()                       │
│  - getQueueStatus()                 │
└──────────────┬──────────────────────┘
               │
               ↓
┌─────────────────────────────────────┐
│    In-Memory Storage                │
│  - waitingQueue: User[]             │
│  - matches: Map<roomId, Match>      │
└─────────────────────────────────────┘
```

**分層說明：**
- `server.ts`: 處理 HTTP 請求/回應，路由定義
- `matchingService.ts`: 核心業務邏輯，與 HTTP 層解耦
- `types.ts`: TypeScript 型別定義，確保型別安全
