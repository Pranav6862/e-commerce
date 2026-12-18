import "./index.css";
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { Hero } from './Hero';
export function mountHero(element: HTMLElement): () => void {
  const root = createRoot(element);
  flushSync(() => root.render(<Hero />));
  return () => root.unmount();
}
