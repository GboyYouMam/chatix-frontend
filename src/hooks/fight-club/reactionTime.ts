// Milliseconds between a prompt being painted and the press, or null when the
// pair is unusable (prompt not painted yet, clocks out of order, absurd gap).
export const toReactionMs = (shownAt: number | null, pressedAt: number): number | null => {
    if (shownAt === null) return null;
    const elapsed = Math.round(pressedAt - shownAt);
    return elapsed >= 0 && elapsed <= 60_000 ? elapsed : null;
};
