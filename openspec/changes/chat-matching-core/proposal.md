# 匿名聊天室配對核心系統

## Why（為什麼）

建立匿名聊天室的基礎配對機制，讓用戶能夠自動被媒合進行一對一聊天。這是完整聊天室系統的核心元件，先實作配對邏輯可以讓我們驗證核心流程，之後再加入即時通訊功能。

## What Changes（改變什麼）

- 新增用戶等待佇列管理系統
- 實作 FIFO（先進先出）配對演算法
- 提供 REST API endpoints 用於加入佇列、離開佇列
- 配對成功時產生唯一的房間 ID

## Capabilities（能力）

### New Capabilities
- `queue-management`: 管理等待配對的用戶佇列，支援加入和離開操作
- `user-matching`: 使用 FIFO 策略自動配對兩個等待中的用戶
- `room-creation`: 配對成功時產生唯一的聊天室識別碼

## Impact（影響）

新增檔案：
- `src/server.ts`: Express 伺服器主程式
- `src/matchingService.ts`: 配對邏輯核心
- `src/types.ts`: TypeScript 型別定義
- `package.json`: 專案依賴配置
