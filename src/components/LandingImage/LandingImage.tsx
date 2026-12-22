import './LandingImage.css';

interface LandingImageProps {
  src: string;
  alt: string;
}

export default function LandingImage({ src, alt }: LandingImageProps) {
  return (
    <div className="landing-image">
      <img className="landing-image__img" src={src} alt={alt} />
    </div>
  );
}
