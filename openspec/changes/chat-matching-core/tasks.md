# 實作任務清單

## 1. 專案初始化

- [x] 1.1 建立 `package.json` 並設定 TypeScript 和 Express 依賴
- [x] 1.2 建立 `tsconfig.json` 配置 TypeScript 編譯選項
- [x] 1.3 建立專案目錄結構 `src/`

## 2. 型別定義

- [x] 2.1 建立 `src/types.ts` 定義核心型別（User, Match, JoinResponse 等）

## 3. 配對服務核心

- [x] 3.1 建立 `src/matchingService.ts` 並實作 `addToQueue()` 方法
- [x] 3.2 實作 `tryMatch()` 方法（FIFO 配對邏輯）
- [x] 3.3 實作 `removeFromQueue()` 方法
- [x] 3.4 實作 `getQueueStatus()` 方法

## 4. API Server

- [x] 4.1 建立 `src/server.ts` 並設定 Express 應用
- [x] 4.2 實作 `POST /join` endpoint
- [x] 4.3 實作 `POST /leave` endpoint
- [x] 4.4 實作 `GET /queue/status` endpoint
- [x] 4.5 新增錯誤處理 middleware

## 5. 驗證與測試

- [ ] 5.1 手動測試：單一用戶加入佇列
- [ ] 5.2 手動測試：兩個用戶成功配對
- [ ] 5.3 手動測試：用戶離開佇列
- [ ] 5.4 手動測試：查詢佇列狀態
