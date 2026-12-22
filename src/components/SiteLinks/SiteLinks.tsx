import { Link } from 'react-router-dom';
import { sites } from '../../data/sites';
import './SiteLinks.css';

export default function SiteLinks() {
  return (
    <ul className="site-links">
      {sites.map(({ id, label, description, href, internal }) => {
        const body = (
          <>
            <span className="site-links__name">{label}</span>
            <span className="site-links__description">{description}</span>
          </>
        );
        return (
          <li className="site-links__item" key={id}>
            {internal ? (
              <Link className="site-links__link site-links__link--primary" to={href}>
                {body}
              </Link>
            ) : (
              <a className="site-links__link" href={href} target="_blank" rel="noopener noreferrer">
                {body}
                <span className="site-links__hint">(opens in a new tab)</span>
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
