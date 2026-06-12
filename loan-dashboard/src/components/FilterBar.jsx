import styles from './FilterBar.module.css'
import { FILTERS } from '../data'

export default function FilterBar({ active, onChange }) {
  return (
    <div className={styles.bar}>
      {FILTERS.map(f => (
        <button
          key={f.key}
          className={`${styles.btn} ${active === f.key ? styles.active : ''}`}
          onClick={() => onChange(f.key)}
        >
          {f.label}
        </button>
      ))}
    </div>
  )
}
