import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import AppRouter from './router';
import ThemeProvider from './theme/ThemeProvider';
import './styles/global.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppRouter>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </AppRouter>
  </StrictMode>,
);
