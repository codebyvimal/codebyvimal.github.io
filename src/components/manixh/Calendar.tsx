import snapshot from '@/lib/contributions.json';
import { github } from '@/lib/data';
import './Calendar.css';

const shades = ['#383838', '#606060', '#8c8c8c', '#bababa', '#ebebeb'];
const day = 86400000;
const start = Date.parse(snapshot.start + 'T00:00:00Z');
const dateAt = (offset: number) => new Date(start + day * offset);
const lastWeek = snapshot.weeks.length - 1;
const end = dateAt(lastWeek * 7 + snapshot.weeks[lastWeek].length - 1);
const endLabel = end.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export default function Calendar() {
  return <div className="calendar-container">
    <div className="calendar-scroll" tabIndex={0} role="region" aria-label="Scroll GitHub contribution calendar">
      <svg width={snapshot.weeks.length * 15} height={120} role="img" aria-label={'GitHub contributions through ' + endLabel}>
        {snapshot.weeks.map((week, w) => {
          const first = dateAt(w * 7);
          return <g key={w} transform={`translate(${w * 15},0)`}>
            {first.getUTCDate() <= 7 && <text y="12" fill="currentColor" fontSize="12">{first.toLocaleString('en', {month:'short',timeZone:'UTC'})}</text>}
            {week.map(([count, level], d) => <rect key={d} y={22 + d * 14} width="12" height="12" rx="2"
              fill={shades[level]} data-date={dateAt(w * 7 + d).toISOString().slice(0,10)}>
              <title>{`${count} contributions on ${dateAt(w * 7 + d).toISOString().slice(0,10)}`}</title>
            </rect>)}
          </g>;
        })}
      </svg>
    </div>
    <div className="calendar-caption"><a href={github}>{snapshot.total} contributions · year ending {endLabel}</a>
      <span>Less {shades.map(fill => <i key={fill} style={{background:fill}} />)} More</span>
    </div>
  </div>;
}
