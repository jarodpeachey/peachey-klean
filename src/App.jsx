import { useEffect } from 'react';
import { AppStateProvider } from './context/AppState';
import { PEOPLE } from './data/people';
import { useRoute } from './lib/useRoute';
import HomePage from './pages/HomePage';
import PersonPage from './pages/PersonPage';
import BottomNav from './components/BottomNav';

const THEME_COLORS = { wife: '#F7F5F0', husband: '#0A0A0A' };

export default function App() {
  const route = useRoute();
  const person = PEOPLE[route];
  const theme = person?.theme ?? 'wife';

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
  }, [theme]);

  return (
    <AppStateProvider>
      <div className="app">
        {person ? <PersonPage key={person.id} person={person} /> : <HomePage />}
        <BottomNav route={person ? route : 'home'} />
      </div>
    </AppStateProvider>
  );
}
