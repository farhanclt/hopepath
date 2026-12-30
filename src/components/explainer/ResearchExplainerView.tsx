'use client';

import React, { useState } from 'react';
import { AccordionGroup, type AccordionItem } from '@/components/ui/Accordion';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { NeedsReviewTag } from '@/components/ui/NeedsReviewTag';

type ReadingDepth = 'plain' | 'student';

const MECHANISM_STEPS = [
  {
    badge: 'Step 1 • Recognition',
    badgeClass: 'bg-light-primary-container text-light-on-primary-container',
    title: 'Spotting surface markers',
    titleClass: 'text-light-primary',
    plainDescription:
      'Immune cells scan proteins on the surface of cells. Abnormal proteins act as signals that distinguish tumor cells from healthy neighbors.',
    studentDescription:
      'Antigen-presenting cells and T-cell receptors recognize tumor-associated or mutated peptides presented on MHC molecules on the cell surface.',
    reviewReason: 'Cellular recognition mechanism summary awaits immunology reviewer sign-off.',
  },
  {
    badge: 'Step 2 • Releasing the brake',
    badgeClass: 'bg-light-secondary-container text-light-on-secondary-container',
    title: 'Blocking checkpoint signals',
    titleClass: 'text-light-secondary',
    plainDescription:
      'Some tumors display "stop" signals to quiet nearby T-cells. Checkpoint inhibitors gently block that signal so T-cells stay active.',
    studentDescription:
      'Monoclonal antibodies against PD-1, PD-L1, or CTLA-4 disrupt inhibitory co-signaling, preventing T-cell exhaustion in the tumor microenvironment.',
    reviewReason: 'Checkpoint blockade explanation awaits clinical/immunology reviewer sign-off.',
  },
  {
    badge: 'Step 3 • Long-term memory',
    badgeClass: 'bg-accent-soft text-on-accent-soft',
    title: 'Building immune memory',
    titleClass: 'text-light-tertiary',
    plainDescription:
      'Activated memory T-cells can continue monitoring for the same markers over time, which is why researchers study durable responses.',
    studentDescription:
      'A subset of antigen-experienced effector T-cells differentiates into memory T-cells, supporting sustained immunosurveillance against recurring antigens.',
    reviewReason: 'Immune memory summary awaits immunology reviewer sign-off.',
  },
];

const GLOSSARY_TERMS: AccordionItem[] = [
  {
    id: 't-cell',
    question: 'T-cell (T-lymphocyte)',
    defaultOpen: true,
    answer: (
      <span>
        A type of white blood cell that coordinates immune responses and directly clears infected or abnormal cells.{' '}
        <NeedsReviewTag reason="Immunology glossary definition awaits medical review." />
      </span>
    ),
  },
  {
    id: 'checkpoint-inhibitor',
    question: 'Checkpoint inhibitor',
    defaultOpen: false,
    answer: (
      <span>
        A targeted antibody medicine that prevents tumor proteins from switching off nearby immune cells.{' '}
        <NeedsReviewTag reason="Checkpoint inhibitor glossary definition awaits medical review." />
      </span>
    ),
  },
  {
    id: 'car-t',
    question: 'CAR-T cell therapy',
    defaultOpen: false,
    answer: (
      <span>
        An approach where a patient&apos;s own T-cells are gently collected, equipped in a lab with a receptor that recognizes a specific tumor marker, and returned to the body.{' '}
        <NeedsReviewTag reason="CAR-T therapy glossary definition awaits clinical review." />
      </span>
    ),
  },
];

/**
 * Interactive responsive Research Explainer merging ResearchExplainerDesktop and ResearchExplainerMobile.
 */
export function ResearchExplainerView() {
  const [depth, setDepth] = useState<ReadingDepth>('plain');

  return (
    <main className="flex-1">
      {/* Explainer Hero */}
      <section className="bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-6xl mx-auto px-5 md:px-6 py-8 md:py-12 flex flex-col gap-5 md:gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Chip variant="secondary">Research Explainer • Cellular Immunology</Chip>

            {/* Interactive Reading Level Toggle */}
            <div
              className="inline-flex self-start items-center gap-1 md:gap-2 p-1 rounded-full bg-light-surface-container border border-light-outline-variant"
              role="tablist"
              aria-label="Reading depth"
            >
              <button
                type="button"
                id="tab-plain"
                role="tab"
                aria-selected={depth === 'plain'}
                onClick={() => setDepth('plain')}
                className={
                  depth === 'plain'
                    ? 'px-3.5 md:px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md transition-colors duration-state-change'
                    : 'px-3.5 md:px-4 py-1.5 rounded-full text-light-on-surface-variant hover:text-light-primary font-label text-label-md transition-colors duration-state-change'
                }
              >
                <span data-design-text-token="label-md">Patients &amp; Families</span>
              </button>
              <button
                type="button"
                id="tab-student"
                role="tab"
                aria-selected={depth === 'student'}
                onClick={() => setDepth('student')}
                className={
                  depth === 'student'
                    ? 'px-3.5 md:px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md transition-colors duration-state-change'
                    : 'px-3.5 md:px-4 py-1.5 rounded-full text-light-on-surface-variant hover:text-light-primary font-label text-label-md transition-colors duration-state-change'
                }
              >
                <span className="md:hidden" data-design-text-token="label-md">
                  Students
                </span>
                <span className="hidden md:inline" data-design-text-token="label-md">
                  Students &amp; Educators
                </span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center pt-1 md:pt-2">
            <div className="md:col-span-6 flex flex-col gap-4">
              <h1
                className="font-display text-display-lg-mobile md:text-display-lg text-light-primary text-balance"
                data-design-text-token="display-lg"
              >
                How immunotherapy teaches T-cells to recognize cancer
              </h1>

              {depth === 'plain' ? (
                <p
                  id="explainer-intro-plain"
                  className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-lg"
                >
                  Our immune system naturally patrols the body for abnormal cells. Immunotherapy helps remove the &ldquo;brakes&rdquo; that some tumors use to stay hidden, allowing immune cells to respond clearly.{' '}
                  <NeedsReviewTag reason="Plain-language immunotherapy summary awaits clinical review." />
                </p>
              ) : (
                <p
                  id="explainer-intro-student"
                  className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-lg"
                >
                  Immune checkpoint inhibitors block inhibitory receptor-ligand pairs (such as PD-1/PD-L1 and CTLA-4) on T-lymphocytes, restoring cytotoxic T-cell activation against tumor-associated antigens.{' '}
                  <NeedsReviewTag reason="Immunology checkpoint pathway explanation awaits scientific review." />
                </p>
              )}

              <p className="font-body text-body-sm text-light-on-surface-variant">
                Educational overview only — not medical advice.
              </p>
            </div>

            <div className="md:col-span-6 flex flex-col gap-2">
              <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
                <img
                  src="/images/explainer_immunotherapy.jpg"
                  alt="Clean scientific diagram of immune cells and cellular pathways in deep blue, teal, and warm amber"
                  className="w-full h-48 md:h-72 object-cover"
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
          </div>
        </div>
      </section>

      {/* Step-by-Step Mechanism Cards */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-6xl mx-auto px-5 md:px-6 py-section-sm md:py-section">
          <div className="flex flex-col gap-1.5 md:gap-2 mb-6 md:mb-10 max-w-2xl">
            <h2
              className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface"
              data-design-text-token="headline-lg"
            >
              Three steps in the immune response
            </h2>
            <p
              className="font-body text-body-sm md:text-body-md text-light-on-surface-variant"
              data-design-text-token="body-md"
            >
              Follow how researchers design therapies to support each stage of recognition.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-stretch">
            {MECHANISM_STEPS.map((step) => (
              <Card
                key={step.badge}
                variant="elevated"
                className="h-full p-5 md:p-7 flex flex-col gap-2.5 md:gap-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center px-2.5 md:px-3 py-1 rounded-full font-label text-label-md ${step.badgeClass}`}
                    data-design-text-token="label-md"
                  >
                    {step.badge}
                  </span>
                  <NeedsReviewTag reason={step.reviewReason} />
                </div>
                <h3
                  className={`font-headline text-headline-sm ${step.titleClass}`}
                  data-design-text-token="headline-sm"
                >
                  {step.title}
                </h3>
                <p
                  className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty"
                  data-design-text-token="body-md"
                >
                  {depth === 'plain' ? step.plainDescription : step.studentDescription}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Key Terms Glossary Accordion */}
      <section className="bg-light-surface">
        <div className="max-w-4xl mx-auto px-5 md:px-6 py-section-sm md:py-section flex flex-col gap-4 md:gap-6">
          <div className="flex flex-col gap-1.5 md:gap-2">
            <h2
              className="font-headline text-headline-sm md:text-headline-md text-light-primary"
              data-design-text-token="headline-md"
            >
              Key terms in plain language
            </h2>
            <p
              className="font-body text-body-sm md:text-body-md text-light-on-surface-variant"
              data-design-text-token="body-md"
            >
              Helpful definitions for patients reading lab notes and students reviewing immunology.
            </p>
          </div>

          <AccordionGroup items={GLOSSARY_TERMS} />
        </div>
      </section>
    </main>
  );
}
