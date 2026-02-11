export interface User {
  userId: string;
  joinedAt: Date;
}

export interface Match {
  roomId: string;
  user1Id: string;
  user2Id: string;
  createdAt: Date;
}

export type JoinStatus = 'waiting' | 'matched';

export interface JoinResponse {
  status: JoinStatus;
  userId: string;
  roomId?: string;
  partnerId?: string;
}

export interface LeaveResponse {
  success: boolean;
  message: string;
}

export interface QueueStatusResponse {
  waitingCount: number;
}

export interface ErrorResponse {
  error: string;
}
