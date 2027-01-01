import { useState } from 'react'
import type { Day } from '../api/kanji'
import Button from './Button'
import './Calendar.css'

const pad = (n: number) => String(n).padStart(2, '0')

function Calendar({ days, today }: { days: Day[]; today: string }) {
  const [offset, setOffset] = useState(0)
  const [year, month] = today.split('-').map(Number)
  const first = new Date(year, month - 1 + offset, 1)
  const prefix = `${first.getFullYear()}-${pad(first.getMonth() + 1)}`
  const length = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate()
  const title = first.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  const byDate = new Map(days.map((d) => [d.date, d]))

  return (
    <div className="calendar">
      <div className="actions">
        <Button variant="secondary" onClick={() => setOffset(offset - 1)}>Previous month</Button>
        <Button variant="secondary" disabled={offset === 0} onClick={() => setOffset(offset + 1)}>Next month</Button>
      </div>
      <h3>{title}</h3>
      <div className="calendar__grid">
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => <strong key={d}>{d}</strong>)}
        {Array.from({ length: first.getDay() }, (_, i) => <span key={`blank-${i}`} />)}
        {Array.from({ length }, (_, i) => {
          const date = `${prefix}-${pad(i + 1)}`
          const count = byDate.get(date)?.reviews ?? 0
          const label = `${date}: ${count} reviews`
          return (
            <span key={date} role="img" aria-label={label} title={label}
              className={`calendar__day${count ? ' calendar__day--active' : ''}${date === today ? ' calendar__day--today' : ''}`}>
              {i + 1}
              <small>{count || ''}</small>
            </span>
          )
        })}
      </div>
    </div>
  )
}

export default Calendar
