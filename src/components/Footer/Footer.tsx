import ThemeToggle from '../ThemeToggle/ThemeToggle';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer__text">© {new Date().getFullYear()} Verecode. Built by Nigel Vere.</p>
      <ThemeToggle />
    </footer>
  );
}
