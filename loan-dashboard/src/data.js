export const RAW_DATA = [
  { date: '2026-04-17', label: '04/17', count: 25 },
  { date: '2026-04-18', label: '04/18', count: 22 },
  { date: '2026-04-19', label: '04/19', count: 20 },
  { date: '2026-04-20', label: '04/20', count: 56 },
  { date: '2026-04-21', label: '04/21', count: 47 },
  { date: '2026-04-22', label: '04/22', count: 53 },
  { date: '2026-04-23', label: '04/23', count: 44 },
  { date: '2026-04-24', label: '04/24', count: 32 },
  { date: '2026-04-25', label: '04/25', count: 20 },
  { date: '2026-04-26', label: '04/26', count: 25 },
  { date: '2026-04-27', label: '04/27', count: 42 },
  { date: '2026-04-28', label: '04/28', count: 47 },
  { date: '2026-04-29', label: '04/29', count: 35 },
  { date: '2026-04-30', label: '04/30', count: 48 },
  { date: '2026-05-01', label: '05/01', count: 36 },
  { date: '2026-05-02', label: '05/02', count: 23 },
  { date: '2026-05-03', label: '05/03', count: 21 },
  { date: '2026-05-04', label: '05/04', count: 49 },
  { date: '2026-05-05', label: '05/05', count: 38 },
  { date: '2026-05-06', label: '05/06', count: 49 },
  { date: '2026-05-07', label: '05/07', count: 27 },
  { date: '2026-05-08', label: '05/08', count: 35 },
  { date: '2026-05-09', label: '05/09', count: 18 },
  { date: '2026-05-10', label: '05/10', count: 13 },
  { date: '2026-05-11', label: '05/11', count: 27 },
  { date: '2026-05-12', label: '05/12', count: 45 },
  { date: '2026-05-13', label: '05/13', count: 37 },
  { date: '2026-05-14', label: '05/14', count: 45 },
  { date: '2026-05-15', label: '05/15', count: 36 },
  { date: '2026-05-16', label: '05/16', count: 23 },
  { date: '2026-05-17', label: '05/17', count: 28 },
  { date: '2026-05-18', label: '05/18', count: 41 },
  { date: '2026-05-19', label: '05/19', count: 54 },
  { date: '2026-05-20', label: '05/20', count: 38 },
  { date: '2026-05-21', label: '05/21', count: 25 },
  { date: '2026-05-22', label: '05/22', count: 36 },
  { date: '2026-05-23', label: '05/23', count: 21 },
  { date: '2026-05-24', label: '05/24', count: 15 },
  { date: '2026-05-25', label: '05/25', count: 22 },
  { date: '2026-05-26', label: '05/26', count: 32 },
  { date: '2026-05-27', label: '05/27', count: 49 },
  { date: '2026-05-28', label: '05/28', count: 41 },
  { date: '2026-05-29', label: '05/29', count: 48 },
  { date: '2026-05-30', label: '05/30', count: 23 },
  { date: '2026-05-31', label: '05/31', count: 22 },
  { date: '2026-06-01', label: '06/01', count: 37 },
  { date: '2026-06-02', label: '06/02', count: 44 },
  { date: '2026-06-03', label: '06/03', count: 7  },
]

export const FILTERS = [
  { key: 'all', label: 'All time' },
  { key: 'apr', label: 'April' },
  { key: 'may', label: 'May' },
  { key: 'jun', label: 'June' },
]

export function filterData(key) {
  if (key === 'all') return RAW_DATA
  if (key === 'apr') return RAW_DATA.filter(d => d.date.startsWith('2026-04'))
  if (key === 'may') return RAW_DATA.filter(d => d.date.startsWith('2026-05'))
  if (key === 'jun') return RAW_DATA.filter(d => d.date.startsWith('2026-06'))
  return RAW_DATA
}

export function calcStats(data) {
  const total = data.reduce((s, d) => s + d.count, 0)
  const avg   = total / data.length
  const max   = data.reduce((a, b) => b.count > a.count ? b : a)
  const min   = data.reduce((a, b) => b.count < a.count ? b : a)
  return { total, avg, max, min }
}

export function barColor(val, avg) {
  if (val >= 50)  return '#185FA5'
  if (val >= avg) return '#378ADD'
  return '#B5D4F4'
}
