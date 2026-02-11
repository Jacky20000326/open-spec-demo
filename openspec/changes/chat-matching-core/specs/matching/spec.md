# 配對系統規格

## ADDED Requirements

### Requirement: 用戶加入等待佇列

當用戶請求加入配對系統時，系統應該將其加入等待佇列並嘗試配對。

#### Scenario: 單一用戶加入佇列

- **WHEN** 用戶 A 呼叫 `/join` endpoint
- **THEN** 用戶 A 被加入等待佇列
- **AND** 回傳狀態為 `waiting`
- **AND** 提供唯一的 `userId`

#### Scenario: 兩個用戶成功配對

- **WHEN** 用戶 A 已在佇列中等待
- **AND** 用戶 B 呼叫 `/join` endpoint
- **THEN** 系統配對用戶 A 和用戶 B
- **AND** 產生唯一的 `roomId`
- **AND** 兩個用戶都收到 `matched` 狀態
- **AND** 回傳結果包含 `roomId` 和 `partnerId`
- **AND** 兩個用戶從等待佇列中移除

#### Scenario: 三個用戶依序加入

- **WHEN** 用戶 A 加入佇列（等待中）
- **AND** 用戶 B 加入佇列（與 A 配對）
- **AND** 用戶 C 加入佇列
- **THEN** 用戶 C 處於等待狀態
- **AND** 用戶 A 和 B 已配對離開佇列

### Requirement: 用戶離開等待佇列

用戶在等待配對時可以選擇離開。

#### Scenario: 等待中的用戶離開佇列

- **WHEN** 用戶在等待佇列中
- **AND** 用戶呼叫 `/leave` endpoint 並提供其 `userId`
- **THEN** 用戶從等待佇列中移除
- **AND** 回傳成功狀態

#### Scenario: 離開不存在的佇列

- **WHEN** 用戶呼叫 `/leave` 但其 `userId` 不在佇列中
- **THEN** 回傳錯誤訊息
- **AND** HTTP 狀態碼為 404

### Requirement: 佇列狀態查詢

系統應提供查詢目前等待人數的功能。

#### Scenario: 查詢佇列狀態

- **WHEN** 呼叫 `/queue/status` endpoint
- **THEN** 回傳目前等待中的用戶數量
