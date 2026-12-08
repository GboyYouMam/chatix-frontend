import type { UserData } from '../auth/types.ts';
import type { MessageData } from '../messages/types.ts';
import type { RoomDetails } from '../rooms/types.ts';

export const AdminRoomStatus = {
    active: 'active',
    checkout: 'checkout',
    banned: 'banned',
    quarantined: 'quarantined',
    rejected: 'rejected',
} as const;
export type AdminRoomStatus = (typeof AdminRoomStatus)[keyof typeof AdminRoomStatus];

export interface FightLogMatch {
    matchId: string;
    startedAt: string;
    endedAt: string;
    presses: number;
    hits: number;
    meanHitReactionMs: number | null;
    players: string[];
}

export type FightLogExport =
    { kind: 'raw'; matchId?: string } | { kind: 'summary'; by: 'player' | 'symbol' };

export interface PaginationMeta {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}

export interface PaginatedResponse<T> {
    items: T[];
    pagination: PaginationMeta;
}

export interface AdminUser {
    id: string;
    username: string;
    role: string;
    pfpUrl?: string | null;
    description?: string | null;
    aura: number;
    debt: number;
    isClown: boolean;
    isMogged: boolean;
    adminGlazeMode: boolean;
    canChangeProfile: boolean;
    bannedUntil?: string | null;
    yapCooldown?: string | null;
    createdAt?: string | Date;
    activeWarningsCount?: number;
    isAutoBanned?: boolean;
    banReason?: string | null;
    forcedTitle?: string | null;
}

export interface AdminRoom extends Omit<RoomDetails, 'creator'> {
    creator: RoomDetails['creator'] & { pfp_url?: string | null };
    status?: AdminRoomStatus;
    quarantineReason?: string | null;
    quarantinedUntil?: string | Date | null;
    messagesCount?: number;
    recentMessages?: AdminMessage[];
}

export interface AdminMessage extends MessageData {
    room?: Pick<AdminRoom, 'id' | 'title'>;
}

export interface AdminWarning {
    id: string;
    userId: string;
    adminId?: string | null;
    reason: string;
    createdAt: string | Date;
    revokedAt?: string | Date | null;
    admin?: UserData;
}

export interface AdminAuditLog {
    id: string;
    adminId?: string | null;
    action: string;
    actionKey?: string;
    method: string;
    path: string;
    targetType?: string | null;
    targetId?: string | null;
    targetLabel?: string | null;
    statusCode: number;
    success: boolean;
    durationMs: number;
    details?: Record<string, unknown>;
    createdAt: string | Date;
    admin?: UserData;
}

export interface AdminStats {
    roomsInReview: number;
    activeBans: number;
    warnsToday: number;
    autobansThisWeek: number;
}

export interface UpdateModifiersPayload {
    isClown?: boolean;
    isMogged?: boolean;
    adminGlazeMode?: boolean;
    canChangeProfile?: boolean;
    bannedUntil?: string | null;
    yapCooldown?: string | null;
    forcedTitle?: string | null;
    auraDelta?: number;
    debtDelta?: number;
    banReason?: string | null;
}
