import { useCallback, useEffect, useMemo, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore.ts';
import { useFightClubStore } from '../../store/fightClubStore.ts';
import { PATH } from '../../utils/pathList.ts';
import { useFightDuelSocket } from './useFightClubSocket.ts';
import { toHitKey } from './qteKey.ts';
import { toReactionMs } from './reactionTime.ts';
import type { HitSource } from '../../api/fight-club/types.ts';

export const useFightDuel = () => {
    const navigate = useNavigate();
    const [params] = useSearchParams();
    const token = useAuthStore((state) => state.token);
    const user = useAuthStore((state) => state.user);
    const duel = useFightClubStore((state) => state.duel);
    const setDuel = useFightClubStore((state) => state.setDuel);
    const resetDuel = useFightClubStore((state) => state.resetDuel);

    const matchId = params.get('matchId') ?? '';
    const matchState = duel.matchState;

    const players = useMemo(
        () => ({
            me: {
                name: matchState?.you.username ?? user?.username ?? 'YOU',
                hp: duel.p1Hp,
                combo: duel.p1Combo,
            },
            enemy: {
                name: matchState?.opponent?.username ?? 'Waiting for opponent',
                hp: duel.p2Hp,
                combo: duel.p2Combo,
            },
        }),
        [duel.p1Combo, duel.p1Hp, duel.p2Combo, duel.p2Hp, matchState, user?.username],
    );

    const socketRef = useFightDuelSocket({
        token,
        matchId,
        userId: user?.id,
        resetDuel,
        setDuel,
    });

    // When the current prompt actually reached the screen, for the reaction
    // time sent with each press. rAF fires right before the paint that shows it.
    const promptShownAtRef = useRef<number | null>(null);
    useEffect(() => {
        promptShownAtRef.current = null;
        if (!duel.promptId) return;
        const frame = requestAnimationFrame((time) => {
            promptShownAtRef.current = time;
        });
        return () => cancelAnimationFrame(frame);
    }, [duel.promptId]);

    const hit = useCallback(
        (key: string, src: HitSource = 'key', pressedAt = performance.now()) => {
            if (duel.status !== 'fighting' || !matchId || !duel.promptId) return;
            const rt = toReactionMs(promptShownAtRef.current, pressedAt);
            socketRef.current?.emit('fight:hit', {
                matchId,
                promptId: duel.promptId,
                k: key,
                src,
                ...(rt === null ? {} : { rt }),
            });
        },
        [duel.promptId, duel.status, matchId, socketRef],
    );

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            const key = toHitKey(event);
            if (key) hit(key, 'key', event.timeStamp);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [hit]);

    const goLobby = useCallback(() => navigate(PATH.fightClub.lobby), [navigate]);

    return {
        duel,
        players,
        matchId,
        stakeType: matchState?.stakeType ?? 'aura',
        stakeAmount: matchState?.stakeAmount ?? 0,
        hit,
        goLobby,
    };
};
