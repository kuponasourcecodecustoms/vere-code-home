import { Link } from 'react-router-dom';
import './BackLink.css';

export default function BackLink() {
  return (
    <nav className="back-link" aria-label="Site navigation">
      <Link className="back-link__anchor" to="/">
        Back to Verecode
      </Link>
    </nav>
  );
}
