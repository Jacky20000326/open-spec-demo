import { v4 as uuidv4 } from 'uuid';
import { User, Match, JoinResponse } from './types';

class MatchingService {
  private waitingQueue: User[] = [];
  private matches: Map<string, Match> = new Map();

  /**
   * 新增用戶到佇列並嘗試配對
   * 對應 Spec: "用戶加入等待佇列"
   */
  addToQueue(): JoinResponse {
    const userId = uuidv4();
    const newUser: User = {
      userId,
      joinedAt: new Date()
    };

    // 嘗試配對：如果佇列中有等待的用戶，立即配對
    const matchResult = this.tryMatch(newUser);
    if (matchResult) {
      return matchResult;
    }

    // 沒有可配對的用戶，加入等待佇列
    this.waitingQueue.push(newUser);

    return {
      status: 'waiting',
      userId
    };
  }

  /**
   * FIFO 配對邏輯
   * 對應 Spec: "兩個用戶成功配對"
   */
  private tryMatch(newUser: User): JoinResponse | null {
    if (this.waitingQueue.length === 0) {
      return null;
    }

    // FIFO: 取出佇列中第一個等待的用戶
    const waitingUser = this.waitingQueue.shift()!;
    const roomId = uuidv4();

    // 建立配對記錄
    const match: Match = {
      roomId,
      user1Id: waitingUser.userId,
      user2Id: newUser.userId,
      createdAt: new Date()
    };
    this.matches.set(roomId, match);

    // 回傳配對成功結果
    return {
      status: 'matched',
      userId: newUser.userId,
      roomId,
      partnerId: waitingUser.userId
    };
  }

  /**
   * 從等待佇列中移除用戶
   * 對應 Spec: "用戶離開等待佇列"
   */
  removeFromQueue(userId: string): boolean {
    const initialLength = this.waitingQueue.length;
    this.waitingQueue = this.waitingQueue.filter(user => user.userId !== userId);
    return this.waitingQueue.length < initialLength;
  }

  /**
   * 查詢目前等待人數
   * 對應 Spec: "佇列狀態查詢"
   */
  getQueueStatus(): number {
    return this.waitingQueue.length;
  }
}

// 單例模式：整個應用共用一個 MatchingService 實例
export const matchingService = new MatchingService();
