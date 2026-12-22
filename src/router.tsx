import type { ReactNode } from 'react';
import { BrowserRouter, MemoryRouter } from 'react-router-dom';

/**
 * Real URLs by default. Setting VITE_ROUTER_MODE=memory (used only for the
 * sandboxed preview, which has no server-side routing) keeps navigation in memory.
 */
export default function AppRouter({ children }: { children: ReactNode }) {
  return import.meta.env.VITE_ROUTER_MODE === 'memory' ? (
    <MemoryRouter>{children}</MemoryRouter>
  ) : (
    <BrowserRouter>{children}</BrowserRouter>
  );
}
