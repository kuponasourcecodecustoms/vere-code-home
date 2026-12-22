import { CERTIFICATIONS_URL, certifications } from '../../data/certifications';
import Carousel from '../Carousel/Carousel';
import './Certifications.css';

export default function Certifications() {
  return (
    <section className="certifications" aria-labelledby="certifications-heading">
      <div className="certifications__header">
        <h2 className="certifications__heading" id="certifications-heading">
          Certifications
        </h2>
        <a className="certifications__all" href={CERTIFICATIONS_URL} target="_blank" rel="noopener noreferrer">
          View all on LinkedIn
          <span className="certifications__hint">(opens in a new tab)</span>
        </a>
      </div>
      <div className="certifications__carousel">
        <Carousel label="Certifications">
          {certifications.map(({ id, name, issuer, issued, url }) => (
            <article className="cert-card" key={id}>
              <p className="cert-card__issuer">{issuer}</p>
              <h3 className="cert-card__name">
                <span className="cert-card__name-desktop">{name}</span>
                <a className="cert-card__name-mobile" href={url ?? CERTIFICATIONS_URL} target="_blank" rel="noopener noreferrer">
                  {name}
                  <span className="certifications__hint">(opens in a new tab)</span>
                </a>
              </h3>
              <p className="cert-card__date">Issued {issued}</p>
              <a className="cert-card__link" href={url ?? CERTIFICATIONS_URL} target="_blank" rel="noopener noreferrer">
                View Certification
                <span className="certifications__hint">(opens in a new tab)</span>
              </a>
            </article>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
