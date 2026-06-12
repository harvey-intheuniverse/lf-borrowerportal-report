import styles from './DetailPanel.module.css'

export default function DetailPanel({ selected, avg }) {
  if (!selected) {
    return (
      <div className={styles.panel}>
        <p className={styles.hint}>
          <i className="ti ti-hand-click" aria-hidden="true" />
          Click on any bar to see that day's details
        </p>
      </div>
    )
  }

  const diff = selected.count - avg
  const pct  = ((diff / avg) * 100).toFixed(1)
  const sign = diff >= 0 ? '+' : ''

  let tier, tierClass
  if (selected.count >= 50)       { tier = 'High volume';    tierClass = styles.high }
  else if (selected.count >= avg) { tier = 'Above average';  tierClass = styles.above }
  else                            { tier = 'Below average';  tierClass = styles.below }

  return (
    <div className={styles.panel}>
      <div className={styles.row}>
        <div className={styles.dateBlock}>
          <i className="ti ti-calendar" aria-hidden="true" />
          <span className={styles.dateVal}>{selected.label}/2026</span>
        </div>
        <div className={styles.countBlock}>
          <span className={styles.count}>{selected.count}</span>
          <span className={styles.countLabel}>loans created</span>
        </div>
        <div className={styles.diffBlock}>
          <span className={`${styles.diff} ${diff >= 0 ? styles.pos : styles.neg}`}>
            {sign}{diff.toFixed(1)}
          </span>
          <span className={styles.diffLabel}>vs avg ({sign}{pct}%)</span>
        </div>
        <div className={`${styles.badge} ${tierClass}`}>{tier}</div>
      </div>
    </div>
  )
}
