import { useScrollHeader } from '../hooks/useScrollHeader';

export function BackToTop() {
  const { showBackToTop } = useScrollHeader();

  return (
    <a
      href="#wrapper"
      id="back-to-top"
      className={showBackToTop ? 'show' : 'hide'}
      aria-label="Back to top"
      onClick={(e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }}
    />
  );
}
