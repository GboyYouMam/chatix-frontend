import { useState } from 'react';
import { useAdminFightLogs } from '../../hooks/admin/useAdminFightLogs.ts';
import styles from './AdminFightLogsPage.module.css';

const time = (iso: string) =>
    new Date(iso).toLocaleString(undefined, { dateStyle: 'short', timeStyle: 'medium' });

export const AdminFightLogsPage = () => {
    const { matches, download, downloading } = useAdminFightLogs();
    const [excel, setExcel] = useState(true);
    const rows = matches.data ?? [];
    const presses = rows.reduce((sum, match) => sum + match.presses, 0);

    return (
        <div className={styles.shell}>
            <header className={styles.header}>
                <div>
                    <span className={styles.eyebrow}>Research</span>
                    <h1 className={styles.title}>Fight logs</h1>
                    <p className={styles.note}>
                        Every key press of every duel: which symbol was shown, what was pressed and
                        how fast. Logs are deleted automatically after a while, so download what you
                        need.
                    </p>
                </div>
                <button
                    className={styles.button}
                    type="button"
                    onClick={() => void matches.refetch()}
                    disabled={matches.isFetching}
                >
                    {matches.isFetching ? 'Refreshing...' : 'Refresh'}
                </button>
            </header>

            <section className={styles.panel}>
                <h2 className={styles.panelTitle}>Download everything</h2>
                <p className={styles.note}>
                    The full dataset is one file with every key press of every logged match, plus
                    ready-made analysis columns (hand, keyboard row, score state, clean-sample
                    flag). The summaries are the same data already aggregated.
                </p>
                <label className={styles.toggle}>
                    <input
                        type="checkbox"
                        checked={excel}
                        onChange={(event) => setExcel(event.target.checked)}
                    />
                    Excel format (opens with a double click; untick for R, Python or SPSS)
                </label>
                <div className={styles.downloads}>
                    <button
                        className={styles.buttonPrimary}
                        type="button"
                        disabled={downloading || rows.length === 0}
                        onClick={() => void download({ kind: 'raw' }, excel)}
                    >
                        Full dataset (one CSV)
                    </button>
                    <button
                        className={styles.button}
                        type="button"
                        disabled={downloading || rows.length === 0}
                        onClick={() => void download({ kind: 'summary', by: 'symbol' }, excel)}
                    >
                        Summary by symbol
                    </button>
                    <button
                        className={styles.button}
                        type="button"
                        disabled={downloading || rows.length === 0}
                        onClick={() => void download({ kind: 'summary', by: 'player' }, excel)}
                    >
                        Summary by player
                    </button>
                </div>
            </section>

            <section className={styles.panel}>
                <h2 className={styles.panelTitle}>
                    Matches{' '}
                    <span className={styles.count}>
                        {rows.length} matches, {presses} key presses
                    </span>
                </h2>
                {matches.isError && <p className={styles.error}>Could not load the fight logs.</p>}
                {!matches.isLoading && !matches.isError && rows.length === 0 && (
                    <p className={styles.note}>No duels logged yet. Finish a fight and refresh.</p>
                )}
                {rows.length > 0 && (
                    <div className={styles.tableWrap}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>Started</th>
                                    <th>Players</th>
                                    <th>Presses</th>
                                    <th>Accuracy</th>
                                    <th>Mean reaction</th>
                                    <th />
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((match) => (
                                    <tr key={match.matchId}>
                                        <td>{time(match.startedAt)}</td>
                                        <td>{match.players.join(' vs ')}</td>
                                        <td>{match.presses}</td>
                                        <td>{Math.round((100 * match.hits) / match.presses)}%</td>
                                        <td>
                                            {match.meanHitReactionMs === null
                                                ? '-'
                                                : `${match.meanHitReactionMs} ms`}
                                        </td>
                                        <td>
                                            <button
                                                className={styles.button}
                                                type="button"
                                                disabled={downloading}
                                                onClick={() =>
                                                    void download(
                                                        { kind: 'raw', matchId: match.matchId },
                                                        excel,
                                                    )
                                                }
                                            >
                                                CSV
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
        </div>
    );
};
