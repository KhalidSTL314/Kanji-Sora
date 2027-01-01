import { useState, type FormEvent } from 'react'
import { saveDailyGoal, statusLabel, useApi, type Rating, type Stats } from '../api/kanji'
import Button from '../components/Button'
import Calendar from '../components/Calendar'

const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
const ratingLabels: [Rating, string][] = [['AGAIN', 'Again'], ['HARD', 'Hard'], ['GOOD', 'Good'], ['EASY', 'Easy']]
const percent = (part: number, whole: number) => (whole ? Math.round((part / whole) * 100) : 0)

function Bar({ label, value, max }: { label: string; value: number; max: number }) {
  return (
    <label className="bar">
      <span>{label}: {value}</span>
      <progress value={Math.min(value, max || 1)} max={max || 1} />
    </label>
  )
}

function Goal({ goal, done, onSaved }: { goal: number; done: number; onSaved: () => void }) {
  const [value, setValue] = useState(String(goal))
  const [message, setMessage] = useState('')

  async function save(event: FormEvent) {
    event.preventDefault()
    setMessage('')
    try {
      await saveDailyGoal(Number(value))
      onSaved()
    } catch {
      setMessage('Your goal was not saved. Try again.')
    }
  }

  return (
    <section>
      <h2>Daily goal</h2>
      <Bar label={`Kanji reviewed today (goal ${goal})`} value={done} max={goal} />
      {done >= goal && <p>Goal complete for today.</p>}
      <form className="actions" onSubmit={save}>
        <label>
          Kanji per day <input type="number" min="1" max="100" step="1" required value={value} onChange={(e) => setValue(e.target.value)} />
        </label>
        <Button type="submit">Save goal</Button>
      </form>
      {message && <p role="alert">{message}</p>}
    </section>
  )
}

function Dashboard({ stats, reload }: { stats: Stats; reload: () => void }) {
  const { activity, mastery, totalKanji } = stats
  const studied = totalKanji - mastery.NEW
  const remembered = activity.totalReviews - activity.ratings.AGAIN

  return (
    <>
      <section>
        <h2>Study activity</h2>
        <p>Current streak: {activity.currentStreak} days</p>
        <p>Longest streak: {activity.longestStreak} days</p>
        <p>Today: {activity.today.reviews} reviews</p>
        <Calendar days={activity.days} today={activity.today.date} />
      </section>
      <Goal goal={stats.dailyGoal} done={activity.today.kanji} onSaved={reload} />
      <section>
        <h2>Review performance</h2>
        <p>Total reviews: {activity.totalReviews}</p>
        <p>Recalled (Hard, Good or Easy): {percent(remembered, activity.totalReviews)}%</p>
        {ratingLabels.map(([rating, label]) => (
          <Bar key={rating} label={label} value={activity.ratings[rating]} max={activity.totalReviews} />
        ))}
      </section>
      <section>
        <h2>Kanji mastery</h2>
        <Bar label="New" value={mastery.NEW} max={totalKanji} />
        {(['LEARNING', 'REVIEWING', 'LEARNED'] as const).map((status) => (
          <Bar key={status} label={statusLabel[status]} value={mastery[status]} max={totalKanji} />
        ))}
      </section>
      <section>
        <h2>Collection completion</h2>
        <Bar label={`Studied, of ${totalKanji}`} value={studied} max={totalKanji} />
        <p>{percent(studied, totalKanji)}% studied, {percent(mastery.LEARNED, totalKanji)}% learned</p>
      </section>
    </>
  )
}

function Progress() {
  const { data, error, loading, reload } = useApi<Stats>(`/api/stats?zone=${encodeURIComponent(zone)}`)
  // Keep showing the last figures while they refresh, so the calendar does not reset.
  const [last, setLast] = useState<Stats>()
  if (data && data !== last) setLast(data)
  const stats = data ?? last

  return (
    <>
      <h1>My progress</h1>
      {loading && !stats && <p role="status">Loading progress…</p>}
      {error && (
        <>
          <p role="alert">{error}</p>
          <Button onClick={reload}>Try again</Button>
        </>
      )}
      {stats && <Dashboard stats={stats} reload={reload} />}
    </>
  )
}

export default Progress
