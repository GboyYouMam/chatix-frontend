import { useCallback, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { adminApi } from '../../api/admin/admin.service.ts';
import type { FightLogExport } from '../../api/admin/types.ts';
import { notify } from '../../lib/toast.ts';

const fileName = (target: FightLogExport) => {
    const stamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-');
    if (target.kind === 'summary') return `fight-summary-by-${target.by}-${stamp}.csv`;
    return target.matchId
        ? `fight-reactions-${target.matchId.slice(0, 8)}-${stamp}.csv`
        : `fight-reactions-all-${stamp}.csv`;
};

export function useAdminFightLogs() {
    const matches = useQuery({
        queryKey: ['admin', 'fight-logs', 'matches'],
        queryFn: adminApi.getFightLogMatches,
        staleTime: 15_000,
    });
    const [downloading, setDownloading] = useState(false);

    const download = useCallback(async (target: FightLogExport, excel: boolean) => {
        setDownloading(true);
        try {
            const blob = await adminApi.downloadFightLogs(target, excel);
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = fileName(target);
            link.click();
            URL.revokeObjectURL(url);
        } catch {
            notify.error('Could not download the fight logs.');
        } finally {
            setDownloading(false);
        }
    }, []);

    return { matches, download, downloading };
}
