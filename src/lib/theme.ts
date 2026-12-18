// Appearance: dark by default (students study late), a light daytime colourway, or follow the device.
// index.html applies the stored choice before the first paint; this keeps it in step afterwards.
import { useCallback, useEffect, useState } from 'react';

export type Appearance = 'dark' | 'light' | 'system';
const KEY = 'papersolve-appearance';

export function storedAppearance(): Appearance {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'light' || v === 'system' ? v : 'dark';
  } catch {
    return 'dark';
  }
}

export function applyAppearance(pick: Appearance) {
  const dark = pick === 'system' ? !window.matchMedia('(prefers-color-scheme: light)').matches : pick === 'dark';
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
}

export function useAppearance() {
  const [appearance, setState] = useState<Appearance>(storedAppearance);

  useEffect(() => {
    applyAppearance(appearance);
    if (appearance !== 'system') return;
    const query = window.matchMedia('(prefers-color-scheme: light)');
    const follow = () => applyAppearance('system');
    query.addEventListener('change', follow);
    return () => query.removeEventListener('change', follow);
  }, [appearance]);

  const setAppearance = useCallback((pick: Appearance) => {
    try { localStorage.setItem(KEY, pick); } catch { /* private mode: the choice lasts this visit */ }
    setState(pick);
  }, []);

  return { appearance, setAppearance };
}
