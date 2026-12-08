import { create } from 'zustand';
import type {
    DuelStatus,
    FightChallenge,
    FightState,
    StakeFilter,
} from '../api/fight-club/types.ts';

export interface DuelState {
    p1Hp: number;
    p2Hp: number;
    p1Combo: number;
    p2Combo: number;
    currentKey: string;
    promptId: string;
    matchState: FightState | null;
    status: DuelStatus;
    isStunned: boolean;
    error: string | null;
    lastHit: string;
}

interface FightClubState {
    challenges: FightChallenge[];
    stakeFilter: StakeFilter;
    maxStake: number;
    minStake: number; // Replaces the old minWinRate filter.
    duel: DuelState;
    setStakeFilter: (stakeFilter: StakeFilter) => void;
    setMaxStake: (maxStake: number) => void;
    setMinStake: (minStake: number) => void;
    addChallenge: (challenge: FightChallenge) => void;
    setChallenges: (challenges: FightChallenge[]) => void;
    removeChallenge: (matchId: string) => void;
    setDuel: (duel: Partial<DuelState>) => void;
    resetDuel: () => void;
}

export const STAKE_SLIDER_MAX = 10_000;
// Must match MAX_HP in the backend's fight-prompt.ts.
export const MAX_HP = 40;

const initialDuel: DuelState = {
    p1Hp: MAX_HP,
    p2Hp: MAX_HP,
    p1Combo: 0,
    p2Combo: 0,
    currentKey: '',
    promptId: '',
    matchState: null,
    status: 'waiting',
    isStunned: false,
    error: null,
    lastHit: 'Waiting for Project Mayhem to ring the bell.',
};

export const useFightClubStore = create<FightClubState>((set) => ({
    challenges: [],
    stakeFilter: 'all',
    maxStake: STAKE_SLIDER_MAX, // Top of the slider means "no upper limit".
    minStake: 1, // Default minimum.
    duel: initialDuel,
    setStakeFilter: (stakeFilter) => set({ stakeFilter }),
    setMaxStake: (maxStake) => set({ maxStake: Math.max(1, maxStake) }),
    setMinStake: (minStake) => set({ minStake: Math.max(1, minStake) }),
    addChallenge: (challenge) =>
        set((state) => ({
            challenges: state.challenges.some(({ id }) => id === challenge.id)
                ? state.challenges
                : [challenge, ...state.challenges],
        })),
    setChallenges: (challenges) => set({ challenges }),
    removeChallenge: (matchId) =>
        set((state) => ({ challenges: state.challenges.filter(({ id }) => id !== matchId) })),
    setDuel: (duel) => set((state) => ({ duel: { ...state.duel, ...duel } })),
    resetDuel: () => set({ duel: initialDuel }),
}));
