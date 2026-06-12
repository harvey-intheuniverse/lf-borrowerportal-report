import { useState, useMemo } from 'react'
import { filterData, calcStats, barColor } from './data'
import MetricCard from './components/MetricCard'
import FilterBar  from './components/FilterBar'
import LoanChart  from './components/LoanChart'
import DetailPanel from './components/DetailPanel'
import TopTable   from './components/TopTable'
import styles from './App.module.css'

export default function App() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selected, setSelected] = useState(null)

  const data  = useMemo(() => filterData(activeFilter), [activeFilter])
  const stats = useMemo(() => calcStats(data), [data])

  function handleFilter(key) {
    setActiveFilter(key)
    setSelected(null)
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>

        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>Loan creation dashboard</h1>
            <p className={styles.subtitle}>
              <i className="ti ti-calendar-stats" aria-hidden="true" />
              17 Apr 2026 — 03 Jun 2026 · Borrower portal
            </p>
          </div>
          <FilterBar active={activeFilter} onChange={handleFilter} />
        </header>

        <div className={styles.metrics}>
          <MetricCard
            icon="file-text"
            label="Total loans"
            value={stats.total.toLocaleString()}
            sub={`across ${data.length} days`}
            accent="#185FA5"
          />
          <MetricCard
            icon="chart-bar"
            label="Daily average"
            value={stats.avg.toFixed(1)}
            sub="loans per day"
            accent="#378ADD"
          />
          <MetricCard
            icon="arrow-up"
            label="Peak day"
            value={stats.max.count}
            sub={stats.max.label + '/2026'}
            accent="#27500A"
          />
          <MetricCard
            icon="arrow-down"
            label="Lowest day"
            value={stats.min.count}
            sub={stats.min.label + '/2026'}
            accent="#E24B4A"
          />
        </div>

        <section className={styles.card}>
          <div className={styles.cardHeader}>
            <div>
              <h2 className={styles.cardTitle}>Loans per day</h2>
              <p className={styles.cardSub}>Click a bar to inspect that day</p>
            </div>
            <div className={styles.legend}>
              <span className={styles.legendItem}>
                <span className={styles.dot} style={{ background: '#185FA5' }} />≥ 50
              </span>
              <span className={styles.legendItem}>
                <span className={styles.dot} style={{ background: '#378ADD' }} />Above avg
              </span>
              <span className={styles.legendItem}>
                <span className={styles.dot} style={{ background: '#B5D4F4' }} />Below avg
              </span>
              <span className={styles.legendItem}>
                <span className={styles.dashLine} />Avg
              </span>
            </div>
          </div>

          <LoanChart data={data} avg={stats.avg} onSelect={setSelected} />
          <DetailPanel selected={selected} avg={stats.avg} />
        </section>

        <section className={styles.card}>
          <div className={styles.cardHeader}>
            <div>
              <h2 className={styles.cardTitle}>Top & bottom days</h2>
              <p className={styles.cardSub}>Ranked by loan volume for selected period</p>
            </div>
          </div>
          <TopTable data={data} avg={stats.avg} />
        </section>

        <footer className={styles.footer}>
          <span>Source: moso-aid borrower portal trackings</span>
          <span>1,621 total loans · 48 days</span>
        </footer>

      </div>
    </div>
  )
}
