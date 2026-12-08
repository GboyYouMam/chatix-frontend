import { memo } from 'react';
import clsx from 'clsx';
import type { FightChallenge } from '../../api/fight-club/types.ts';
import styles from '../../pages/Fight-Club/Lobby.module.css';

interface FightChallengeCardProps {
    challenge: FightChallenge;
    isOwn: boolean;
    onStart: (challenge: FightChallenge) => void;
}

export const FightChallengeCard = memo(({ challenge, isOwn, onStart }: FightChallengeCardProps) => {
    return (
        <article className={styles.card}>
            <div className={styles.cardTop}>
                <span className={styles.creator}>
                    @{challenge.creator}
                    {isOwn && ' (you)'}
                </span>
                <span
                    className={clsx(
                        styles.badge,
                        challenge.stakeType === 'debt' && styles.debtBadge,
                    )}
                >
                    {challenge.stakeType}
                </span>
            </div>

            <h3>{challenge.title}</h3>

            <div className={styles.cardStats}>
                <span>
                    {challenge.stakeAmount} {challenge.stakeType}
                </span>
                <span className={styles.searching}>
                    {isOwn ? 'waiting for a challenger' : 'looking for an opponent'}
                </span>
            </div>

            <button className={styles.cardCta} onClick={() => onStart(challenge)}>
                {isOwn ? 'back to your basement' : 'beat his ahh'}
            </button>
        </article>
    );
});
