import express, { Request, Response, NextFunction } from "express";
import { matchingService } from "./matchingService";
import { ErrorResponse, LeaveResponse, QueueStatusResponse } from "./types";

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

/**
 * POST /join - 加入佇列並嘗試配對
 * 對應 Spec: "用戶加入等待佇列" 的所有場景
 */
app.post("/join", (req: Request, res: Response) => {
  try {
    const result = matchingService.addToQueue();
    res.json(result);
  } catch (error) {
    res.status(500).json({
      error: "配對系統錯誤",
    } as ErrorResponse);
  }
});

/**
 * POST /leave - 離開等待佇列
 * 對應 Spec: "用戶離開等待佇列"
 */
app.post("/leave", (req: Request, res: Response) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({
        error: "缺少 userId 參數",
      } as ErrorResponse);
    }

    const removed = matchingService.removeFromQueue(userId);

    if (!removed) {
      // 對應 Spec: "離開不存在的佇列" - 404 錯誤
      return res.status(404).json({
        error: "用戶不在等待佇列中",
      } as ErrorResponse);
    }

    res.json({
      success: true,
      message: "已離開等待佇列",
    } as LeaveResponse);
  } catch (error) {
    res.status(500).json({
      error: "系統錯誤",
    } as ErrorResponse);
  }
});

/**
 * GET /queue/status - 查詢佇列狀態
 * 對應 Spec: "佇列狀態查詢"
 */
app.get("/queue/status", (req: Request, res: Response) => {
  try {
    const waitingCount = matchingService.getQueueStatus();
    res.json({
      waitingCount,
    } as QueueStatusResponse);
  } catch (error) {
    res.status(500).json({
      error: "系統錯誤",
    } as ErrorResponse);
  }
});

/**
 * 錯誤處理 Middleware
 */
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error("未處理的錯誤:", err);
  res.status(500).json({
    error: "伺服器內部錯誤",
  } as ErrorResponse);
});

/**
 * 404 處理
 */
app.use((req: Request, res: Response) => {
  res.status(404).json({
    error: "API endpoint 不存在",
  } as ErrorResponse);
});

// 啟動伺服器
app.listen(PORT, () => {
  console.log(`🚀 配對系統伺服器運行於 http://localhost:${PORT}`);
  console.log("可用的 endpoints:");
  console.log("  POST /join        - 加入佇列並配對");
  console.log("  POST /leave       - 離開等待佇列");
  console.log("  GET  /queue/status - 查詢佇列狀態");
});

export default app;
