export interface Certification {
  id: string;
  name: string;
  issuer: string;
  /** As shown on the card, e.g. "October 2024". */
  issued: string;
  /**
   * Link to this credential: the address behind its "Show credential" button on LinkedIn
   * (usually a Credly, Microsoft Learn or issuer page). Until it is set, the card links to the
   * LinkedIn certifications page.
   */
  url?: string;
}

export const CERTIFICATIONS_URL = 'https://www.linkedin.com/in/nvere/details/certifications/';

// Newest first. Paste each credential's link into its `url` field.
export const certifications: Certification[] = [
  { id: 'gcp-ai', name: 'Generative AI Leader Certification', issuer: 'Google Cloud', issued: 'December 2026', url: 'https://www.credly.com/badges/05168378-35ba-4128-983b-9255071ff65d' },
  { id: 'terraform', name: 'HashiCorp Certified: Terraform Associate (003)', issuer: 'HashiCorp', issued: 'October 2024', url: 'https://www.credly.com/badges/527ef307-adf2-4cc4-8251-6260122bcb9a' },
  { id: 'github-admin', name: 'GitHub Administration', issuer: 'GitHub', issued: 'May 2024', url: 'https://www.credly.com/badges/18bce14a-8819-4690-8acc-cf30b7d12a5c' },
  { id: 'github-foundations', name: 'GitHub Foundations', issuer: 'GitHub', issued: 'April 2024', url: 'https://www.credly.com/badges/7f9b244a-7beb-4aac-a450-71d9e06c5aea' },
  { id: 'foundry', name: 'Foundry Certification Exam for Data Analysts 2022', issuer: 'Palantir', issued: 'April 2024', url: 'https://verify.skilljar.com/c/e2qifxwj3xwx' },
  { id: 'foundry-dev', name: 'Palantir Foundry Application Developer Associate', issuer: 'Palantir', issued: 'April 2024', url: 'https://verify.skilljar.com/c/b8qdnevmc9c2' },
  { id: 'aws', name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', issued: 'February 2024', url: 'https://www.credly.com/badges/78de7123-0d5e-4f51-987b-59a62f685d93' },
  { id: 'azure', name: 'Microsoft Certified: Azure Fundamentals', issuer: 'Microsoft', issued: 'November 2022', url: 'https://www.credly.com/badges/da67a5ca-fa26-4198-bfdb-4cbe09af2448' },
  { id: 'vault', name: 'Vault Fundamentals', issuer: 'Thought Machine', issued: 'February 2022', url: 'https://certificates.thoughtmachine.net/34661499-ade6-43c9-b441-250c3f2a89c7#acc.AwFKrYxE' },
  { id: 'gcp', name: 'Associate Cloud Engineer', issuer: 'Google Cloud', issued: 'August 2021', url: 'https://www.credly.com/badges/9c2bf1f8-a373-451e-acc2-9ee9457868fc' },
];
