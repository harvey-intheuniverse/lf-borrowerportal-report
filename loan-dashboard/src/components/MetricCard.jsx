import styles from './MetricCard.module.css'

export default function MetricCard({ icon, label, value, sub, accent }) {
  return (
    <div className={styles.card} style={accent ? { borderTop: `3px solid ${accent}` } : {}}>
      <p className={styles.label}>
        <i className={`ti ti-${icon}`} aria-hidden="true" />
        {label}
      </p>
      <p className={styles.value}>{value}</p>
      {sub && <p className={styles.sub}>{sub}</p>}
    </div>
  )
}
