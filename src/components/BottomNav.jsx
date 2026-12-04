import { PEOPLE } from '../data/people';
import { href } from '../lib/useRoute';

const TABS = [{ id: 'home', label: 'Home' }, ...Object.values(PEOPLE).map((p) => ({ id: p.id, label: p.label }))];

export default function BottomNav({ route }) {
  return (
    <nav className="bottom-nav" aria-label="Main">
      {TABS.map((t) => (
        <a key={t.id} href={href(t.id)} className={`bottom-nav__tab${route === t.id ? ' is-active' : ''}`} aria-current={route === t.id ? 'page' : undefined}>
          {t.label}
        </a>
      ))}
    </nav>
  );
}
