 export interface FullRoomType {
    id: string;
    name: string;
    price: number;
    isVip: boolean;
    isBusy: boolean;
    sessionId: string | null;
    sessionStartedAt?: unknown | null;
    sessionRatePerMinute?: number | null;
}