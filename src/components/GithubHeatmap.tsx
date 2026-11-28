import { useEffect, useMemo, useState } from 'react'
import { githubUrl, githubUser } from '../data'
import { Reveal, SectionTitle } from './ui'

type Day = { date: string; count: number }

function lastYearDays(): Day[] {
  const days: Day[] = []
  const end = new Date()
  const start = new Date()
  start.setDate(end.getDate() - 363)
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    days.push({ date: d.toISOString().slice(0, 10), count: 0 })
  }
  return days
}

function level(count: number) {
  if (count <= 0) return 0
  if (count === 1) return 1
  if (count <= 3) return 2
  if (count <= 6) return 3
  return 4
}

export function GithubHeatmap() {
  const [days, setDays] = useState<Day[]>(lastYearDays)
  const [source, setSource] = useState<'live' | 'fallback'>('fallback')

  useEffect(() => {
    let cancelled = false
    fetch(`https://github-contributions-api.jogruber.de/v4/${githubUser}?y=last`)
      .then((res) => {
        if (!res.ok) throw new Error('fail')
        return res.json()
      })
      .then((data: { contributions?: { date: string; count: number }[] }) => {
        if (cancelled || !data.contributions?.length) return
        const map = new Map(data.contributions.map((d) => [d.date, d.count]))
        setDays(
          lastYearDays().map((day) => ({
            date: day.date,
            count: map.get(day.date) ?? 0,
          })),
        )
        setSource('live')
      })
      .catch(() => {
        if (!cancelled) setSource('fallback')
      })
    return () => {
      cancelled = true
    }
  }, [])

  const weeks = useMemo(() => {
    const padded: (Day | null)[] = []
    const first = new Date(`${days[0].date}T00:00:00`)
    for (let i = 0; i < first.getDay(); i++) padded.push(null)
    days.forEach((d) => padded.push(d))
    const cols: (Day | null)[][] = []
    for (let i = 0; i < padded.length; i += 7) cols.push(padded.slice(i, i + 7))
    return cols
  }, [days])

  const total = days.reduce((sum, d) => sum + d.count, 0)

  return (
    <section className="section github-section" id="github">
      <SectionTitle
        eyebrow="02B / ACTIVITY"
        title="GitHub rhythm"
        intro="A contribution-style view of the last year. Click through to the live profile for repositories and commits."
      />
      <Reveal>
        <div className="heatmap-card">
          <div className="heatmap-top">
            <div>
              <strong>{source === 'live' ? total : '—'}</strong>
              <span>
                {source === 'live'
                  ? 'contributions in the last year from GitHub'
                  : 'placeholder grid — counts appear here when GitHub data loads'}
              </span>
            </div>
            <a href={githubUrl} target="_blank" rel="noreferrer">
              github.com/{githubUser}
            </a>
          </div>
          <div className="heatmap" role="img" aria-label="GitHub contribution heatmap">
            {weeks.map((week, wi) => (
              <div className="heat-week" key={wi}>
                {week.map((day, di) => (
                  <span
                    key={`${wi}-${di}`}
                    className={`heat-day l${day ? level(day.count) : 0}`}
                    title={day ? `${day.date}: ${day.count}` : undefined}
                  />
                ))}
              </div>
            ))}
          </div>
          <div className="heat-legend">
            <span>Less</span>
            <i className="l0" />
            <i className="l1" />
            <i className="l2" />
            <i className="l3" />
            <i className="l4" />
            <span>More</span>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
