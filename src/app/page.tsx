import Link from 'next/link';
import React from 'react';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { NeedsReviewTag } from '@/components/ui/NeedsReviewTag';

const AUDIENCE_PATHWAYS = [
  {
    href: '/cancer-types',
    title: 'Patients & Families',
    description:
      'Grounded guides on cancer types, biomarker testing, and practical questions to bring to oncology appointments.',
    cta: 'Read cancer type guides',
    icon: 'favorite',
    needsReview: true,
    reviewReason: 'Cancer type medical summaries await clinical review.',
    iconBoxClass: 'bg-light-primary-container text-light-on-primary-container',
    titleClass: 'text-light-primary',
    focusColor: 'primary' as const,
  },
  {
    href: '/research-explainers',
    title: 'Students & Educators',
    description:
      'Visual explainers on cellular mechanisms, immunotherapy pathways, and how clinical studies test new hypotheses.',
    cta: 'Explore science explainers',
    icon: 'school',
    needsReview: false,
    reviewReason: '',
    iconBoxClass: 'bg-light-secondary-container text-light-on-secondary-container',
    titleClass: 'text-light-secondary',
    focusColor: 'secondary' as const,
  },
  {
    href: '/clinical-trials',
    title: 'Clinical Trial Discovery',
    description:
      'Filter active studies by cancer type, phase, and location, with plain-language summaries of eligibility criteria.',
    cta: 'Open trial finder',
    icon: 'biotech',
    needsReview: true,
    reviewReason: 'Active trial listings are placeholder entries pending verification against ClinicalTrials.gov.',
    iconBoxClass: 'bg-accent-soft text-on-accent-soft',
    titleClass: 'text-light-tertiary',
    focusColor: 'tertiary' as const,
  },
];

const FEATURED_GUIDES = [
  {
    eyebrow: 'Featured Guide',
    title: 'Breast Cancer',
    description:
      'How hormone receptor and HER2 markers guide targeted therapies and personalized follow-up care.',
    reviewReason: 'Biomarker and therapy claim awaits oncology editorial review.',
    href: '/cancer-types' as string | null,
  },
  {
    eyebrow: 'Thoracic Oncology',
    title: 'Non-Small Cell Lung Cancer',
    description:
      'Understanding genomic biomarker panels, checkpoint inhibitors, and early-detection screening.',
    reviewReason: 'Thoracic oncology summary awaits clinical editorial review.',
    href: null,
  },
  {
    eyebrow: 'Hematology',
    title: 'Lymphoma & Blood Cancers',
    description:
      'An introduction to B-cell and T-cell biology, cellular therapies, and supportive monitoring.',
    reviewReason: 'Hematology summary awaits clinical editorial review.',
    href: null,
  },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader currentPath="/" />

      <main className="flex-1">
        {/* Hero Section (merges HomeDesktop 12-col split & HomeMobile stacked order) */}
        <section className="bg-light-surface border-b border-light-outline-variant">
          <div className="max-w-6xl mx-auto px-5 md:px-6 py-section-sm md:py-section grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-x-12 md:gap-y-6 items-center">
            <div className="md:col-span-7 md:col-start-1 md:row-start-1 flex flex-col gap-5 md:gap-6">
              <Chip variant="with-icon" icon="verified" className="self-start">
                Plain-language oncology education
              </Chip>

              <h1
                className="font-display text-display-lg-mobile md:text-display-lg text-light-primary text-balance"
                data-design-text-token="display-lg"
              >
                Clear answers about cancer research, built for understanding and hope.
              </h1>

              <p
                className="font-body text-body-md md:text-body-lg text-light-on-surface-variant max-w-prose text-pretty"
                data-design-text-token="body-lg"
              >
                Whether you are navigating a new diagnosis with family or studying cellular biology, explore{' '}
                <span className="inline-flex items-center gap-1">
                  peer-reviewed guides
                  <NeedsReviewTag reason="Guides have not yet undergone formal clinical peer review." />
                </span>
                , step-by-step science explainers, and{' '}
                <span className="inline-flex items-center gap-1">
                  open clinical trials
                  <NeedsReviewTag reason="Clinical trial listings are currently placeholder records requiring verification." />
                </span>{' '}
                without medical jargon.
              </p>
            </div>

            <div className="md:col-span-5 md:col-start-8 md:row-start-1 md:row-span-2 md:self-center flex flex-col gap-2">
              <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
                <img
                  src="/images/hero_research_hope.jpg"
                  alt="Sunlit botanical research atrium with calm deep blue and teal architectural accents"
                  className="w-full h-48 md:h-80 object-cover"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-light-on-surface-variant">
                <span className="font-body text-label-sm">
                  Local asset: <code className="font-mono">hero_research_hope.jpg</code>
                </span>
                <NeedsReviewTag
                  label="[UNCLEAR LICENSING]"
                  reason="Downloaded from Stitch with Google C2PA Media Services metadata and no explicit license terms."
                />
              </div>
            </div>

            <div className="md:col-span-7 md:col-start-1 md:row-start-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 md:gap-4 pt-1">
              <Button href="/clinical-trials" variant="primary" leadingIcon="search" fullWidthOnMobile>
                Search clinical trials
              </Button>
              <Button href="/research-explainers" variant="secondary" fullWidthOnMobile>
                How new therapies work
              </Button>
            </div>
          </div>
        </section>

        {/* Audience Pathways */}
        <section className="bg-light-surface-container-low border-b border-light-outline-variant">
          <div className="max-w-6xl mx-auto px-5 md:px-6 py-section-sm md:py-section">
            <div className="flex items-end justify-between gap-6 mb-6 md:mb-10">
              <div className="flex flex-col gap-1.5 md:gap-2 max-w-2xl">
                <h2
                  className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance"
                  data-design-text-token="headline-lg"
                >
                  Start where you are
                </h2>
                <p
                  className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-md"
                >
                  Choose the reading path tailored to your questions today.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-stretch">
              {AUDIENCE_PATHWAYS.map((pathway) => (
                <Card
                  key={pathway.title}
                  href={pathway.href}
                  focusColor={pathway.focusColor}
                  className="h-full flex flex-col justify-between gap-4 md:gap-6 p-5 md:p-7"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex items-center justify-center w-9 h-9 md:w-11 md:h-11 rounded-md ${pathway.iconBoxClass}`}
                      >
                        <MaterialIcon name={pathway.icon} className="text-title-md md:text-title-lg" />
                      </span>
                      <MaterialIcon
                        name="arrow_forward"
                        className={`md:hidden ${pathway.titleClass}`}
                      />
                    </div>
                    <h3
                      className={`font-headline text-headline-sm ${pathway.titleClass}`}
                      data-design-text-token="headline-sm"
                    >
                      {pathway.title}
                    </h3>
                    <p
                      className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty"
                      data-design-text-token="body-md"
                    >
                      {pathway.description}{' '}
                      {pathway.needsReview ? (
                        <NeedsReviewTag reason={pathway.reviewReason} />
                      ) : null}
                    </p>
                  </div>
                  <span
                    className={`hidden md:inline-flex items-center gap-2 font-label text-label-lg ${pathway.titleClass}`}
                    data-design-text-token="label-lg"
                  >
                    <span>{pathway.cta}</span>
                    <MaterialIcon name="arrow_forward" className="text-title-md" />
                  </span>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Cancer Type Guides + Explainer Spotlight */}
        <section className="bg-light-surface">
          <div className="max-w-6xl mx-auto px-5 md:px-6 py-section-sm md:py-section flex flex-col gap-8 md:gap-12">
            <div className="flex flex-wrap items-end justify-between gap-4 md:gap-6">
              <div className="flex flex-col gap-1.5 md:gap-2">
                <h2
                  className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface"
                  data-design-text-token="headline-lg"
                >
                  Cancer type guides
                </h2>
                <p
                  className="font-body text-body-sm md:text-body-md text-light-on-surface-variant"
                  data-design-text-token="body-md"
                >
                  Structured overviews covering biology, standard care, and active research directions.
                </p>
              </div>
              <Link
                href="/cancer-types"
                className="font-label text-label-lg text-light-primary hover:underline whitespace-nowrap"
                data-design-text-token="label-lg"
              >
                View featured guide
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-stretch">
              {FEATURED_GUIDES.map((guide) => (
                <Card
                  key={guide.title}
                  variant="elevated"
                  className="h-full flex flex-col justify-between gap-3 md:gap-4 p-5 md:p-6"
                >
                  <div className="flex flex-col gap-2.5 md:gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className="font-label text-label-md text-light-secondary"
                        data-design-text-token="label-md"
                      >
                        {guide.eyebrow}
                      </span>
                      <NeedsReviewTag reason={guide.reviewReason} />
                    </div>
                    <h3
                      className="font-headline text-headline-sm text-light-on-surface"
                      data-design-text-token="headline-sm"
                    >
                      {guide.title}
                    </h3>
                    <p
                      className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty"
                      data-design-text-token="body-md"
                    >
                      {guide.description}
                    </p>
                  </div>
                  {guide.href ? (
                    <Link
                      href={guide.href}
                      className="font-label text-label-lg text-light-primary hover:underline inline-flex items-center gap-1.5 pt-1"
                      data-design-text-token="label-lg"
                    >
                      <span>Read guide</span>
                      <MaterialIcon name="arrow_forward" className="text-body-md" />
                    </Link>
                  ) : (
                    <span
                      className="inline-flex items-center self-start px-2.5 py-1 rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-md"
                      data-design-text-token="label-md"
                    >
                      Guide coming soon
                    </span>
                  )}
                </Card>
              ))}
            </div>

            {/* Research Explainer Spotlight Banner */}
            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-5 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-center">
              <div className="md:col-span-5 flex flex-col gap-2">
                <div className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface">
                  <img
                    src="/images/explainer_immunotherapy.jpg"
                    alt="Calm scientific illustration of immune cells and cellular pathways in deep blue, teal, and warm amber"
                    className="w-full h-48 md:h-60 object-cover"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-light-on-surface-variant">
                  <span className="font-body text-label-sm">
                    Local asset: <code className="font-mono">explainer_immunotherapy.jpg</code>
                  </span>
                  <NeedsReviewTag
                    label="[UNCLEAR LICENSING]"
                    reason="Downloaded from Stitch with Google C2PA Media Services metadata and no explicit license terms."
                  />
                </div>
              </div>

              <div className="md:col-span-7 flex flex-col gap-3 md:gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Chip variant="secondary">Research Explainer</Chip>
                  <NeedsReviewTag reason="Immunotherapy educational summary awaits medical editorial review." />
                </div>
                <h3
                  className="font-headline text-headline-sm md:text-headline-md text-light-primary text-balance"
                  data-design-text-token="headline-md"
                >
                  How immunotherapy helps the body recognize cancer cells
                </h3>
                <p
                  className="font-body text-body-sm md:text-body-md text-light-on-surface-variant max-w-prose text-pretty"
                  data-design-text-token="body-md"
                >
                  Walk through the step-by-step biology of T-cell checkpoints, monoclonal antibodies, and why researchers study combination approaches.
                </p>
                <div className="pt-1 md:pt-2">
                  <Button
                    href="/research-explainers"
                    variant="primary"
                    trailingIcon="arrow_forward"
                    className="md:px-5 md:py-2.5"
                    fullWidthOnMobile
                  >
                    Read the explainer
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
