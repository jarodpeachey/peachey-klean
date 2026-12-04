import { useEffect, useState } from 'react';

const read = () => window.location.hash.replace(/^#\/?/, '') || 'home';

/** Tiny hash router: #/ → home, #/alexandria, #/jarod */
export function useRoute() {
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const onChange = () => {
      setRoute(read());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

export const href = (route) => (route === 'home' ? '#/' : `#/${route}`);
