/**
 * Single source of truth for the AI agent widgets shown on the home page.
 * Adding a 4th agent = add one entry here; every parametrised spec picks it up.
 * Source: exploratory session [[2026-12-17-home-page]] (build v1.94.4-stg).
 */
export interface Agent {
  /** URL slug: /iframe_widget/<slug> */
  slug: string;
  /** <iframe title="..."> on the home page — used to locate the widget. */
  iframeTitle: string;
  heading: string;
  subtitle: string;
  logo: string;
}

export const AGENTS = [
  {
    slug: 'patient_engagement',
    iframeTitle: 'Patient Engagement',
    heading: 'Keep Patients on Track — Effortlessly',
    subtitle: 'Automate appointment confirmations and scheduling to keep patients on track.',
    logo: 'patient_engagement_logo.png',
  },
  {
    slug: 'collection_assistance',
    iframeTitle: 'Collection Assistance',
    heading: 'Collect Patients Balances Faster',
    subtitle: 'Streamline copay collection and open balances to keep payments on time.',
    logo: 'collection_assistance_logo.png',
  },
  {
    slug: 'pre_op',
    iframeTitle: 'Pre-Operation Assistance',
    heading: 'Less Time on Calls, More Time for Care',
    subtitle: 'Free up your back-office team by automating patient prep for surgeries, labs, and more.',
    logo: 'pre_op_logo.png',
  },
] as const satisfies readonly Agent[];

export type AgentSlug = (typeof AGENTS)[number]['slug'];
