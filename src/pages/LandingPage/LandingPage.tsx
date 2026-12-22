import LandingImage from '../../components/LandingImage/LandingImage';
import SiteLinks from '../../components/SiteLinks/SiteLinks';
import { landing } from '../../data/sites';
// @ts-expect-error CSS imports are handled by the bundler.
import './LandingPage.css';

export default function LandingPage() {
  return (
    <div className="landing">
      <LandingImage src={landing.image.src} alt={landing.image.alt} />
      <main className="landing__content">
        <h1 className="landing__title">{landing.title}</h1>
        <SiteLinks />
      </main>
    </div>
  );
}
