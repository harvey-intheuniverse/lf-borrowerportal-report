import styles from './TopTable.module.css'

function Badge({ val, avg }) {
  if (val >= 50)       return <span className={`${styles.badge} ${styles.high}`}>High</span>
  if (val >= avg)      return <span className={`${styles.badge} ${styles.above}`}>Above avg</span>
  return                      <span className={`${styles.badge} ${styles.below}`}>Below avg</span>
}

export default function TopTable({ data, avg }) {
  const sorted  = [...data].sort((a, b) => b.count - a.count)
  const top3    = sorted.slice(0, 3)
  const bottom2 = sorted.slice(-2).reverse()

  const Row = ({ item, dimmed }) => {
    const diff = item.count - avg
    const sign = diff >= 0 ? '+' : ''
    return (
      <div className={`${styles.row} ${dimmed ? styles.dimmed : ''}`}>
        <span className={styles.date}>{item.label}/2026</span>
        <Badge val={item.count} avg={avg} />
        <span className={styles.count}>{item.count}</span>
        <span className={`${styles.diff} ${diff >= 0 ? styles.pos : styles.neg}`}>
          {sign}{diff.toFixed(1)}
        </span>
      </div>
    )
  }

  return (
    <div className={styles.table}>
      <div className={styles.head}>
        <span>Date</span><span>Level</span>
        <span style={{ textAlign: 'right' }}>Loans</span>
        <span style={{ textAlign: 'right' }}>vs avg</span>
      </div>
      {top3.map(d => <Row key={d.date} item={d} />)}
      <div className={styles.divider}>
        <span>Lowest days</span>
      </div>
      {bottom2.map(d => <Row key={d.date} item={d} dimmed />)}
    </div>
  )
}
