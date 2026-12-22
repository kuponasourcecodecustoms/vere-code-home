import { socials } from '../../data/profile';
import { icons } from './icons';
import './SocialLinks.css';

export default function SocialLinks() {
  return (
    <ul className="social-links" aria-label="Find me online">
      {socials.map(({ id, label, href }) => {
        const external = href.startsWith('http');
        return (
          <li key={id}>
            <a
              className="social-links__pad"
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {icons[id]}
              {label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
