import { profile } from '../../data/profile';
import DownloadCvButton from '../DownloadCvButton/DownloadCvButton';
import SocialLinks from '../SocialLinks/SocialLinks';
import Trace from './Trace';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-name">
      <div className="hero__body">
        <h1 className="hero__name" id="hero-name">
          {profile.name}
        </h1>
        <p className="hero__role">
          {profile.role}, {profile.location}
        </p>
        <p className="hero__summary">{profile.summary}</p>
        <div className="hero__actions">
          <DownloadCvButton />
          <SocialLinks />
        </div>
      </div>
      <Trace />
    </section>
  );
}
