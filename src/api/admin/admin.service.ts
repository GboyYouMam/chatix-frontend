import { api } from '../client.ts';
import type { FightLogExport, FightLogMatch, UpdateModifiersPayload } from './types.ts';

export const adminApi = {
    getUser: async <T>(userId: string): Promise<T> =>
        (await api.get<T>(`/admin/users/${encodeURIComponent(userId)}`)).data,

    getRoom: async <T>(roomId: string): Promise<T> =>
        (await api.get<T>(`/admin/rooms/${encodeURIComponent(roomId)}`)).data,

    vaporizeUser: async (userId: string) =>
        (await api.delete(`/admin/users/${encodeURIComponent(userId)}/vaporize`)).data,

    updateModifier: (userId: string, data: UpdateModifiersPayload) =>
        api
            .patch(`/admin/users/${encodeURIComponent(userId)}/modifiers`, data)
            .then((response) => response.data),

    deleteMessage: async (messageId: string) =>
        (await api.delete(`/admin/messages/${encodeURIComponent(messageId)}`)).data,

    addWarning: (userId: string, reason: string) =>
        api
            .post(`/admin/users/${encodeURIComponent(userId)}/warnings`, { reason })
            .then((response) => response.data),

    getFightLogMatches: async () =>
        (await api.get<FightLogMatch[]>('/admin/fight-logs/matches')).data,

    // The export needs the auth header, so it is fetched as a blob instead of
    // being a plain link.
    downloadFightLogs: async (target: FightLogExport, excel: boolean) => {
        const path = target.kind === 'raw' ? 'export.csv' : 'summary.csv';
        const params =
            target.kind === 'raw' ? { matchId: target.matchId, excel } : { by: target.by, excel };
        return (await api.get<Blob>(`/admin/fight-logs/${path}`, { params, responseType: 'blob' }))
            .data;
    },

    revokeWarning: (userId: string, warningId: string) =>
        api
            .delete(
                `/admin/users/${encodeURIComponent(userId)}/warnings/${encodeURIComponent(warningId)}`,
            )
            .then((response) => response.data),
};
