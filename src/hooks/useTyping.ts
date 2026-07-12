import { useEffect, useState } from 'react';

export function useTyping(words: string[], active: boolean) {
  const [text, setText] = useState('');

  useEffect(() => {
    if (!active) return;
    let rIdx = 0;
    let cIdx = 0;
    let deleting = false;
    let timeout: ReturnType<typeof setTimeout>;

    const tick = () => {
      const word = words[rIdx];
      if (!deleting) {
        cIdx++;
        setText(word.slice(0, cIdx));
        if (cIdx === word.length) {
          deleting = true;
          timeout = setTimeout(tick, 1400);
          return;
        }
      } else {
        cIdx--;
        setText(word.slice(0, cIdx));
        if (cIdx === 0) {
          deleting = false;
          rIdx = (rIdx + 1) % words.length;
        }
      }
      timeout = setTimeout(tick, deleting ? 35 : 65);
    };

    timeout = setTimeout(tick, 200);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  return text;
}
