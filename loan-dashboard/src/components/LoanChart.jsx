import { useRef, useEffect } from 'react'
import {
  Chart,
  BarController, BarElement,
  LineController, LineElement, PointElement,
  CategoryScale, LinearScale,
  Tooltip, Legend,
} from 'chart.js'
import { barColor } from '../data'
import styles from './LoanChart.module.css'

Chart.register(
  BarController, BarElement,
  LineController, LineElement, PointElement,
  CategoryScale, LinearScale,
  Tooltip, Legend
)

export default function LoanChart({ data, avg, onSelect }) {
  const canvasRef = useRef(null)
  const chartRef  = useRef(null)

  useEffect(() => {
    if (!canvasRef.current) return
    if (chartRef.current) chartRef.current.destroy()

    const labels  = data.map(d => d.label)
    const counts  = data.map(d => d.count)
    const avgLine = counts.map(() => parseFloat(avg.toFixed(1)))

    chartRef.current = new Chart(canvasRef.current, {
      data: {
        labels,
        datasets: [
          {
            type: 'bar',
            label: 'Loans',
            data: counts,
            backgroundColor: counts.map(v => barColor(v, avg)),
            borderRadius: 4,
            borderSkipped: false,
            order: 2,
          },
          {
            type: 'line',
            label: `Avg (${avg.toFixed(1)})`,
            data: avgLine,
            borderColor: '#E24B4A',
            borderWidth: 1.5,
            borderDash: [5, 4],
            pointRadius: 0,
            fill: false,
            order: 1,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        onClick: (_, els) => {
          if (!els.length) return
          onSelect(data[els[0].index])
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctx =>
                ctx.dataset.type === 'line'
                  ? `Avg: ${avg.toFixed(1)}`
                  : `${ctx.parsed.y} loans`,
            },
          },
        },
        scales: {
          x: {
            ticks: { autoSkip: true, maxRotation: 45, font: { size: 11 }, color: '#9aa0aa' },
            grid: { display: false },
          },
          y: {
            beginAtZero: true,
            ticks: { stepSize: 10, font: { size: 11 }, color: '#9aa0aa' },
            grid: { color: 'rgba(128,128,128,0.1)' },
          },
        },
      },
    })

    return () => chartRef.current?.destroy()
  }, [data, avg])

  return (
    <div className={styles.wrapper}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Loan creation bar chart by date"
      >
        {data.length} days of data, peak {Math.max(...data.map(d => d.count))} loans.
      </canvas>
    </div>
  )
}
