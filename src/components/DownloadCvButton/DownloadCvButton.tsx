import './DownloadCvButton.css';

/** The CV is served by the Express backend at /api/cv. */
export default function DownloadCvButton() {
  return (
    <a className="cv-button" href="/api/cv" download="Nigel_Vere_CV.pdf">
      Download my CV
      <span className="cv-button__meta">PDF</span>
    </a>
  );
}
