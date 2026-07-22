import { useEffect, useState } from 'react';

export function Preloader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setHidden(true), 700);
    return () => window.clearTimeout(timer);
  }, []);

  if (hidden) return null;

  return (
    <div id="preloader">
      <div className="s1">
        <span />
        <span />
      </div>
    </div>
  );
}
