import snapshot from '@/lib/contributions.json';
import { github } from '@/lib/data';
import CalendarScroll from './CalendarScroll';
import './Calendar.css';

const shades = ['#383838', '#606060', '#8c8c8c', '#bababa', '#ebebeb'];
const day = 86400000;
const start = Date.parse(snapshot.start + 'T00:00:00Z');
const dateAt = (offset: number) => new Date(start + day * offset);
const lastWeek = snapshot.weeks.length - 1;
const end = dateAt(lastWeek * 7 + snapshot.weeks[lastWeek].length - 1);
const endLabel = end.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export default function Calendar() {
  const svgWidth = snapshot.weeks.length * 15;
  return <div className="calendar-container">
    <CalendarScroll>
      <svg className="calendar-svg" width={svgWidth} height={120} viewBox={`0 0 ${svgWidth} 120`} role="img" aria-label={'GitHub contributions through ' + endLabel}>
        {snapshot.weeks.map((week, w) => {
          const first = dateAt(w * 7);
          return <g key={w} transform={`translate(${w * 15},0)`}>
            {first.getUTCDate() <= 7 && <text y="12" fill="currentColor" fontSize="12">{first.toLocaleString('en', {month:'short',timeZone:'UTC'})}</text>}
            {week.map(([count, level], d) => {
              const date = dateAt(w * 7 + d).toISOString().slice(0, 10);
              const label = `${count} contribution${count === 1 ? '' : 's'} on ${date}`;
              return <rect key={d} y={22 + d * 14} width="12" height="12" rx="2"
                fill={shades[level]} data-date={date} data-label={label} aria-label={label} />;
            })}
          </g>;
        })}
      </svg>
    </CalendarScroll>
    <div className="calendar-caption"><a href={github}>{snapshot.total} contributions · year ending {endLabel}</a>
      <span>Less {shades.map(fill => <i key={fill} style={{background:fill}} />)} More</span>
    </div>
  </div>;
}
