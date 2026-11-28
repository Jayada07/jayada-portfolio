import { tickerItems } from '../data'

export function TechTicker() {
  const loop = [...tickerItems, ...tickerItems, ...tickerItems]
  return (
    <div className="tech-ticker" aria-label="Technology ticker">
      <div className="ticker-track">
        {loop.map((item, index) => (
          <span key={`${item}-${index}`}>
            {item}
            <i />
          </span>
        ))}
      </div>
    </div>
  )
}
