import { useTheme } from '../../theme/ThemeContext';
import './ThemeToggle.css';

const common = { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': true } as const;

export default function ThemeToggle() {
  const { preference, toggle } = useTheme();
  const toDark = preference === 'light';

  return (
    <button type="button" className="theme-toggle" onClick={toggle}>
      {toDark ? (
        <svg {...common}>
          <path d="M21 14.5A9 9 0 0 1 9.5 3 9 9 0 1 0 21 14.5Z" />
        </svg>
      ) : (
        <svg {...common}>
          <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0-5h1v3h-2V2h1Zm0 17h1v3h-2v-3h1ZM2 11h3v2H2v-2Zm17 0h3v2h-3v-2ZM4.9 3.5l2.1 2.1-1.4 1.4-2.1-2.1 1.4-1.4Zm13.5 13.5 2.1 2.1-1.4 1.4-2.1-2.1 1.4-1.4ZM3.5 19.1 5.6 17l1.4 1.4-2.1 2.1-1.4-1.4ZM17 5.6l2.1-2.1 1.4 1.4-2.1 2.1L17 5.6Z" />
        </svg>
      )}
      {toDark ? 'Dark mode' : 'Light mode'}
    </button>
  );
}
