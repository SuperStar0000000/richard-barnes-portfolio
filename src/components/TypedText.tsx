import { useEffect, useState } from 'react';

type TypedTextProps = {
  strings: readonly string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
};

export function TypedText({
  strings,
  typingSpeed = 80,
  deletingSpeed = 40,
  pauseMs = 1400,
}: TypedTextProps) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!strings.length) return;
    const current = strings[index % strings.length];

    if (!deleting && text === current) {
      const pause = window.setTimeout(() => setDeleting(true), pauseMs);
      return () => window.clearTimeout(pause);
    }

    if (deleting && text === '') {
      setDeleting(false);
      setIndex((i) => (i + 1) % strings.length);
      return;
    }

    const delay = deleting ? deletingSpeed : typingSpeed;
    const timer = window.setTimeout(() => {
      setText((prev) =>
        deleting ? current.slice(0, prev.length - 1) : current.slice(0, prev.length + 1),
      );
    }, delay);

    return () => window.clearTimeout(timer);
  }, [strings, index, text, deleting, typingSpeed, deletingSpeed, pauseMs]);

  return (
    <span className="typed">
      {text}
      <span className="typed-cursor">|</span>
    </span>
  );
}
