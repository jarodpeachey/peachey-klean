import { useAppState } from '../context/AppState';
import { PEOPLE } from '../data/people';
import { formatLongDate } from '../lib/dates';
import PersonCard from '../components/PersonCard';
import WeekPicker from '../components/WeekPicker';
import ScheduleSettings from '../components/ScheduleSettings';

const PRINCIPLES = [
  { n: '01', title: 'A little, daily', body: 'A few small resets every day mean you never face a big mess.' },
  { n: '02', title: 'One focus a weekday', body: 'Each weekday has its own short job, so no one evening gets heavy.' },
  { n: '03', title: 'One project a week', body: 'A single deeper task, done whenever it fits. Weekends stay free.' },
];

export default function HomePage() {
  const { now, week, schedule } = useAppState();

  return (
    <main className="page page--home">
      <header className="masthead">
        <p className="eyebrow">{formatLongDate(now)}</p>
        <h1 className="masthead__title">The Home Edit</h1>
        <p className="masthead__sub">The Adulting Club</p>
        <p className="masthead__lede">A calm home, kept a little at a time, so evenings and weekends stay yours.</p>
      </header>

      <section className="home-block">
        <h2 className="home-block__title">Today</h2>
        <div className="person-grid">
          {Object.values(PEOPLE).map((p) => (
            <PersonCard key={p.id} person={p} />
          ))}
        </div>
      </section>

      <section className="home-block">
        <h2 className="home-block__title">This Week's Projects</h2>
        <WeekPicker />
        <ul className="weekly-summary">
          {Object.values(PEOPLE).map((p) => (
            <li key={p.id}>
              <span className="eyebrow">{p.label}</span>
              <span>{schedule[p.id].weeks[week].map((t) => t.text).join(' · ') || 'Nothing scheduled'}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="home-block">
        <h2 className="home-block__title">How It Works</h2>
        <ol className="principles">
          {PRINCIPLES.map((p) => (
            <li key={p.n}>
              <span className="principles__n">{p.n}</span>
              <div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="fine-print">Daily check-offs reset at midnight and weekly ones on Monday. Everything is saved on this phone only.</p>
      </section>

      <section className="home-block">
        <h2 className="home-block__title">Schedule</h2>
        <ScheduleSettings />
      </section>
    </main>
  );
}
