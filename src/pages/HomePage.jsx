import { useAppState } from '../context/AppState';
import { PEOPLE } from '../data/people';
import { DAY_THEMES, DEEP_CLEAN } from '../data/days';
import { DAY_NAMES, formatLongDate } from '../lib/dates';
import PersonCard from '../components/PersonCard';
import ScheduleSettings from '../components/ScheduleSettings';
import EveningCheck from '../components/EveningCheck';
import Reminders from '../components/Reminders';

const WEEK_ORDER = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const PRINCIPLES = [
  { n: '01', title: 'A little, daily', body: 'Small resets every day so a big mess never builds up.' },
  { n: '02', title: 'One room each weekday', body: '15-20 minutes each on one room' },
  { n: '03', title: 'Saturday refresh', body: 'One monthly deep clean each week.' },
  { n: '04', title: 'A slow Sunday', body: 'Five to ten minutes to get ready for Monday, then rest.' },
];

export default function HomePage() {
  const { now, week } = useAppState();
  const todayName = DAY_NAMES[now.getDay()];
  const today = DAY_THEMES[todayName];

  return (
    <main className="page page--home">
      <EveningCheck />

      <header className="masthead">
        <p className="eyebrow">{formatLongDate(now)}</p>
        <h1 className="masthead__title">Peachey Klean</h1>
        <p className="masthead__sub">A Cleaning Checklist</p>
        <p className="masthead__lede">Because you deserve a place that feels like home.</p>
      </header>

      <section className="home-block">
        <p className="eyebrow">Today</p>
        <h2 className="home-block__title">{today.name}</h2>
        <p className="home-block__note">Time goal: {today.time}</p>
        <div className="person-grid">
          {Object.values(PEOPLE).map((p) => (
            <PersonCard key={p.id} person={p} />
          ))}
        </div>
        <Reminders />
      </section>

      <section className="home-block">
        <h2 className="home-block__title">The Week</h2>
        <ul className="week-list">
          {WEEK_ORDER.map((d) => (
            <li key={d} className={d === todayName ? 'is-today' : undefined}>
              <span className="swatch" style={{ background: DAY_THEMES[d].color }} />
              <span className="week-list__day">{d}</span>
              <span className="week-list__name">{DAY_THEMES[d].name}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="home-block">
        <h2 className="home-block__title">Monthly Deep Clean</h2>
        <p className="home-block__note">One a month on each of the first four Saturdays. The current one is pinned all week.</p>
        <ul className="week-list">
          {[1, 2, 3, 4].map((w) => (
            <li key={w} className={w === week ? 'is-today' : undefined}>
              <span className="swatch" style={{ background: DEEP_CLEAN[w].color }} />
              <span className="week-list__day">Week {w}</span>
              <span className="week-list__name">{DEEP_CLEAN[w].name}</span>
            </li>
          ))}
        </ul>
        {!week && <p className="fine-print">This is a 5th-Saturday week, so it's free for catching up.</p>}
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
        <p className="fine-print">Daily check-offs reset at midnight and deep-clean ones on Monday. Everything is saved on this phone only.</p>
      </section>

      <section className="home-block">
        <h2 className="home-block__title">Schedule</h2>
        <ScheduleSettings />
      </section>
    </main>
  );
}
