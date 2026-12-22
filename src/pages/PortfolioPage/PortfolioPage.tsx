import BackLink from '../../components/BackLink/BackLink';
import Certifications from '../../components/Certifications/Certifications';
import Hero from '../../components/Hero/Hero';
import Skills from '../../components/Skills/Skills';
import './PortfolioPage.css';

export default function PortfolioPage() {
  return (
    <main className="portfolio">
      <BackLink />
      <Hero />
      <Skills />
      <Certifications />
    </main>
  );
}
