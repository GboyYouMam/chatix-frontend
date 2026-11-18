import { memo, useState } from 'react';
import styles from './AdminEconomyControl.module.css';
import type { UserQuickActionsProps } from '../adminPanelTypes.ts';

// Mirrors the backend DTO limits on auraDelta / debtDelta.
const MAX_AMOUNT = 1_000_000;

export const AdminEconomyControl = memo(
    ({ selectedUser, onUpdateModifiers }: UserQuickActionsProps) => {
        const [amount, setAmount] = useState('');

        const parsed = Number(amount);
        const isValid =
            amount.trim() !== '' && Number.isInteger(parsed) && parsed > 0 && parsed <= MAX_AMOUNT;

        const apply = (field: 'auraDelta' | 'debtDelta', sign: 1 | -1) => {
            if (!isValid) return;
            onUpdateModifiers({ [field]: sign * parsed });
        };

        return (
            <div className={styles.controlCard}>
                <label className={styles.fieldLabel}>
                    Aura / debt amount (current: {selectedUser.aura} aura, {selectedUser.debt} debt)
                    <input
                        className={styles.textInput}
                        type="number"
                        inputMode="numeric"
                        min={1}
                        max={MAX_AMOUNT}
                        step={1}
                        value={amount}
                        onChange={(event) => setAmount(event.target.value)}
                        placeholder="how much? be generous (or evil)"
                    />
                </label>
                {amount.trim() !== '' && !isValid && (
                    <span className={styles.hint}>
                        whole number from 1 to {MAX_AMOUNT.toLocaleString('en-US')}, no funny
                        business
                    </span>
                )}
                <div className={styles.buttonGrid}>
                    <button
                        className={styles.actionBtnSafe}
                        type="button"
                        disabled={!isValid}
                        onClick={() => apply('auraDelta', 1)}
                    >
                        Bless with aura (+{isValid ? parsed : 'N'})
                    </button>
                    <button
                        className={styles.actionBtnWarning}
                        type="button"
                        disabled={!isValid}
                        onClick={() => apply('auraDelta', -1)}
                    >
                        Drain aura (-{isValid ? parsed : 'N'})
                    </button>
                    <button
                        className={styles.actionBtnWarning}
                        type="button"
                        disabled={!isValid}
                        onClick={() => apply('debtDelta', 1)}
                    >
                        Add debt (+{isValid ? parsed : 'N'})
                    </button>
                    <button
                        className={styles.actionBtnSafe}
                        type="button"
                        disabled={!isValid}
                        onClick={() => apply('debtDelta', -1)}
                    >
                        Forgive debt (-{isValid ? parsed : 'N'})
                    </button>
                </div>
            </div>
        );
    },
);
