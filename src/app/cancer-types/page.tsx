import type { Metadata } from 'next';
import Link from 'next/link';
import React from 'react';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { AccordionGroup, type AccordionItem } from '@/components/ui/Accordion';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { NeedsReviewTag } from '@/components/ui/NeedsReviewTag';

export const metadata: Metadata = {
  title: 'Breast Cancer Guide',
  description:
    'A calm, structured overview of breast cancer subtypes, biomarker testing, active research directions, and questions for your care team.',
};

const SUBTYPES = [
  {
    title: 'Hormone Receptor-Positive (ER+ / PR+)',
    titleClass: 'text-light-primary',
    description:
      'Cells carry receptors for estrogen or progesterone. Endocrine therapies work by blocking these signals or lowering hormone levels.',
    reviewReason: 'Hormone receptor subtype and endocrine therapy summary awaits clinical review.',
  },
  {
    title: 'HER2-Positive',
    titleClass: 'text-light-secondary',
    description:
      'Cells express higher levels of the HER2 growth protein. Targeted antibodies and antibody-drug conjugates are designed specifically to bind this protein.',
    reviewReason: 'HER2-targeted therapy description awaits clinical review.',
  },
  {
    title: 'Triple-Negative',
    titleClass: 'text-light-tertiary',
    description:
      'Cells lack estrogen, progesterone, and excess HER2 receptors. Current research actively explores immunotherapy and targeted DNA-repair approaches for this group.',
    reviewReason: 'Triple-negative subtype and active research summary awaits clinical review.',
  },
];

const CARE_TEAM_QUESTIONS: AccordionItem[] = [
  {
    id: 'biomarker-tests',
    question: 'Which biomarker tests were run on my biopsy?',
    defaultOpen: true,
    answer: (
      <span>
        Ask for a copy of your pathology report and whether hormone receptor, HER2, or genomic tests were included.{' '}
        <NeedsReviewTag reason="Patient care-team question guidance awaits clinical review." />
      </span>
    ),
  },
  {
    id: 'clinical-trials',
    question: 'Are there clinical trials suited to my subtype?',
    defaultOpen: false,
    answer: (
      <span>
        Clinical trials are available across all stages of care—not only as a last resort. Your oncologist can help review eligibility.{' '}
        <NeedsReviewTag reason="Clinical trial availability framing awaits clinical review." />
      </span>
    ),
  },
];

export default function CancerTypeArticlePage() {
  return (
    <>
      <SiteHeader currentPath="/cancer-types" />

      <main className="flex-1">
        {/* Article Header */}
        <section className="bg-light-surface-container-low border-b border-light-outline-variant">
          <div className="max-w-6xl mx-auto px-5 md:px-6 py-8 md:py-12 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center">
            <div className="md:col-span-7 flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <Chip variant="secondary">Cancer Type Guide</Chip>
                <span
                  className="font-body text-body-sm text-light-on-surface-variant inline-flex flex-wrap items-center gap-1.5"
                  data-design-text-token="body-sm"
                >
                  <span>Reviewed for patients, families &amp; students</span>
                  <NeedsReviewTag reason="Medical editorial review has not yet been completed." />
                </span>
              </div>

              <h1
                className="font-display text-display-lg-mobile md:text-display-lg text-light-primary text-balance"
                data-design-text-token="display-lg"
              >
                Understanding Breast Cancer
              </h1>

              <p
                className="font-body text-body-md md:text-body-lg text-light-on-surface-variant max-w-prose text-pretty"
                data-design-text-token="body-lg"
              >
                A calm, structured overview of breast cancer subtypes, how biomarker testing informs care decisions, and where ongoing research is focused today.
              </p>

              <div
                role="note"
                aria-label="Medical disclaimer and reference source"
                className="p-4 rounded-lg bg-light-surface border border-light-outline-variant flex flex-col gap-2 text-body-sm text-light-on-surface-variant"
              >
                <p className="font-body text-body-sm text-light-on-surface">
                  <strong className="font-semibold">Not medical advice:</strong> This guide is for general educational purposes only and is not medical advice, diagnosis, or treatment guidance. Always consult a qualified healthcare professional about your individual care.
                </p>
                <p className="font-body text-body-sm flex flex-wrap items-center gap-1.5">
                  <span>Reference source:</span>
                  <a
                    href="https://www.cancer.gov/types/breast"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-light-primary font-medium underline hover:text-light-on-primary-container"
                  >
                    National Cancer Institute (NCI) — Breast Cancer
                  </a>
                  <NeedsReviewTag reason="Page text has not yet been verified against the NCI source by a clinical reviewer." />
                </p>
              </div>
            </div>

            <div className="md:col-span-5 flex flex-col gap-2">
              <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface">
                <img
                  src="/images/article_care_guide.jpg"
                  alt="Open notebook and tea cup on a sunlit oak table representing calm preparation for care conversations"
                  className="w-full h-44 md:h-64 object-cover"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-light-on-surface-variant">
                <span className="font-body text-label-sm">
                  Local asset: <code className="font-mono">article_care_guide.jpg</code>
                </span>
                <NeedsReviewTag
                  label="[UNCLEAR LICENSING]"
                  reason="Downloaded from Stitch with Google C2PA Media Services metadata and no explicit license terms."
                />
              </div>
            </div>
          </div>
        </section>

        {/* Article Body + Sticky Sidebar TOC */}
        <section className="bg-light-surface">
          <div className="max-w-6xl mx-auto px-5 md:px-6 py-section-sm md:py-section grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
            {/* Desktop Sticky Sidebar TOC & Trial Card */}
            <aside className="hidden md:flex md:col-span-4 md:sticky md:top-28 flex-col gap-6">
              <div className="p-6 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-4">
                <h2 className="font-title text-title-md text-light-on-surface" data-design-text-token="title-md">
                  In this guide
                </h2>
                <nav aria-label="Article sections" className="flex flex-col gap-2.5">
                  <a
                    href="#overview"
                    className="font-body text-body-sm text-light-primary font-normal hover:underline"
                    data-design-text-token="body-sm"
                  >
                    1. Overview &amp; biology
                  </a>
                  <a
                    href="#subtypes"
                    className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
                    data-design-text-token="body-sm"
                  >
                    2. Key subtypes &amp; biomarkers
                  </a>
                  <a
                    href="#research"
                    className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
                    data-design-text-token="body-sm"
                  >
                    3. Active research directions
                  </a>
                  <a
                    href="#questions"
                    className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
                    data-design-text-token="body-sm"
                  >
                    4. Questions for your care team
                  </a>
                </nav>
              </div>

              <div className="p-6 rounded-lg bg-light-surface border border-light-outline-variant flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center px-2.5 py-1 rounded-full bg-accent-soft text-on-accent-soft font-label text-label-md"
                    data-design-text-token="label-md"
                  >
                    Related studies
                  </span>
                  <NeedsReviewTag reason="Trial finder data source is pending ClinicalTrials.gov integration." />
                </div>
                <h3 className="font-title text-title-md text-light-on-surface" data-design-text-token="title-md">
                  Explore open breast cancer trials
                </h3>
                <p
                  className="font-body text-body-sm text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-sm"
                >
                  Filter recruiting studies by phase, location, and hormone receptor status.
                </p>
                <Link
                  href="/clinical-trials"
                  className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:underline pt-1"
                  data-design-text-token="label-lg"
                >
                  <span>Search trials</span>
                  <MaterialIcon name="arrow_forward" className="text-body-md" />
                </Link>
              </div>
            </aside>

            {/* Main Article Column */}
            <article className="md:col-span-8 flex flex-col gap-8 md:gap-12">
              <section id="overview" className="flex flex-col gap-3 md:gap-4 scroll-mt-24">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2
                    className="font-headline text-headline-sm md:text-headline-md text-light-primary"
                    data-design-text-token="headline-md"
                  >
                    1. Overview &amp; biology
                  </h2>
                  <NeedsReviewTag reason="Biological overview awaits clinical review." />
                </div>
                <p
                  className="font-body text-body-md text-light-on-surface max-w-prose text-pretty"
                  data-design-text-token="body-md"
                >
                  Breast cancer begins when cells in the breast—most often in the milk ducts or lobules—accumulate genetic changes that cause them to grow and divide more rapidly than normal. Rather than being a single condition, breast cancer is a family of distinct subtypes that behave differently and respond to different therapies.
                </p>
                <p
                  className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty"
                  data-design-text-token="body-md"
                >
                  Modern oncology focuses on understanding the specific biology of each person&apos;s tumor so that treatment plans can be tailored as thoughtfully and gently as possible.
                </p>
              </section>

              <section id="subtypes" className="flex flex-col gap-4 md:gap-5 scroll-mt-24">
                <h2
                  className="font-headline text-headline-sm md:text-headline-md text-light-primary"
                  data-design-text-token="headline-md"
                >
                  2. Key subtypes &amp; biomarkers
                </h2>
                <p
                  className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty"
                  data-design-text-token="body-md"
                >
                  Pathology teams test biopsy tissue for three primary markers to classify the subtype and guide treatment choices:
                </p>
                <div className="grid grid-cols-1 gap-3 md:gap-4">
                  {SUBTYPES.map((subtype) => (
                    <Card
                      key={subtype.title}
                      variant="elevated"
                      className="p-5 md:p-6 bg-light-surface-container-low md:bg-light-surface flex flex-col gap-1.5 md:gap-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3
                          className={`font-title text-title-md text-balance ${subtype.titleClass}`}
                          data-design-text-token="title-md"
                        >
                          {subtype.title}
                        </h3>
                        <NeedsReviewTag reason={subtype.reviewReason} />
                      </div>
                      <p
                        className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty"
                        data-design-text-token="body-md"
                      >
                        {subtype.description}
                      </p>
                    </Card>
                  ))}
                </div>
              </section>

              <section id="research" className="flex flex-col gap-4 scroll-mt-24">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2
                    className="font-headline text-headline-sm md:text-headline-md text-light-primary"
                    data-design-text-token="headline-md"
                  >
                    3. Active research directions
                  </h2>
                  <NeedsReviewTag reason="Active research directions summary awaits clinical review." />
                </div>
                <p
                  className="font-body text-body-md text-light-on-surface max-w-prose text-pretty"
                  data-design-text-token="body-md"
                >
                  Researchers are studying liquid biopsies (detecting circulating tumor DNA in blood samples), gentler targeted combinations, and personalized vaccine strategies designed to help the immune system recognize residual cells.
                </p>
                <div className="p-5 md:p-6 rounded-lg bg-light-secondary-container text-light-on-secondary-container flex items-start gap-4">
                  <MaterialIcon name="science" className="text-title-lg mt-0.5 shrink-0" />
                  <div className="flex flex-col gap-1">
                    <span className="font-title text-title-md" data-design-text-token="title-md">
                      Want to see the underlying cellular science?
                    </span>
                    <p className="font-body text-body-sm text-balance" data-design-text-token="body-sm">
                      Read our step-by-step Research Explainer on how targeted antibodies and immune checkpoints work.
                    </p>
                    <Link
                      href="/research-explainers"
                      className="font-label text-label-lg underline self-start pt-1"
                      data-design-text-token="label-lg"
                    >
                      Open Research Explainer
                    </Link>
                  </div>
                </div>
              </section>

              <section id="questions" className="flex flex-col gap-4 scroll-mt-24">
                <h2
                  className="font-headline text-headline-sm md:text-headline-md text-light-primary"
                  data-design-text-token="headline-md"
                >
                  4. Questions for your care team
                </h2>
                <AccordionGroup items={CARE_TEAM_QUESTIONS} />
              </section>

              {/* Mobile-only bottom Clinical Trial Finder callout */}
              <div className="md:hidden p-5 rounded-lg bg-light-secondary-container text-light-on-secondary-container flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-title text-title-md" data-design-text-token="title-md">
                    Explore open breast cancer trials
                  </h3>
                  <NeedsReviewTag reason="Trial finder data source is pending ClinicalTrials.gov integration." />
                </div>
                <p className="font-body text-body-sm" data-design-text-token="body-sm">
                  Filter recruiting studies by phase and location.
                </p>
                <Button href="/clinical-trials" variant="primary" className="w-full py-2.5">
                  Open Clinical Trial Finder
                </Button>
              </div>
            </article>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
