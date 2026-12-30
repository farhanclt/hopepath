import Link from 'next/link';
import React from 'react';
import { MaterialIcon } from '../ui/MaterialIcon';
import { NeedsReviewTag } from '../ui/NeedsReviewTag';

/**
 * Unified responsive footer merging Stitch HomeDesktop and HomeMobile footers.
 */
export function SiteFooter() {
  return (
    <footer className="bg-light-surface-container-low border-t border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-5 md:px-6 py-8 md:py-12 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
        <div className="md:col-span-5 flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-7 h-7 md:w-8 md:h-8 rounded-md bg-light-secondary-container text-light-on-secondary-container">
              <MaterialIcon name="eco" className="text-body-md md:text-title-md" />
            </span>
            <span
              className="font-headline text-title-md md:text-title-lg text-light-primary"
              data-design-text-token="title-lg"
            >
              HopePath
            </span>
          </div>
          <p
            className="font-body text-body-sm text-light-on-surface-variant max-w-sm text-pretty"
            data-design-text-token="body-sm"
          >
            Calm, evidence-based cancer research education for patients, families, and students. Information here supports—and never replaces—conversations with your care team.
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-2.5">
          <h4 className="font-label text-label-lg text-light-on-surface" data-design-text-token="label-lg">
            Explore
          </h4>
          <Link
            href="/"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
            data-design-text-token="body-sm"
          >
            Home
          </Link>
          <Link
            href="/cancer-types"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
            data-design-text-token="body-sm"
          >
            Cancer Type Guides
          </Link>
          <Link
            href="/research-explainers"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
            data-design-text-token="body-sm"
          >
            Research Explainers
          </Link>
          <Link
            href="/clinical-trials"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary"
            data-design-text-token="body-sm"
          >
            Clinical Trial Finder
          </Link>
        </div>

        <div className="md:col-span-4 flex flex-col gap-2.5">
          <h4 className="font-label text-label-lg text-light-on-surface" data-design-text-token="label-lg">
            Editorial Standards
          </h4>
          <p className="font-body text-body-sm text-light-on-surface-variant text-pretty" data-design-text-token="body-sm">
            Written in plain language and{' '}
            <span className="inline-flex items-center gap-1">
              reviewed for scientific clarity <NeedsReviewTag reason="Scientific/medical editorial review has not been completed yet." />
            </span>
            . No speculative projections or unverified statistics.
          </p>
        </div>
      </div>

      <div className="border-t border-light-outline-variant">
        <div className="max-w-6xl mx-auto px-5 md:px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-light-on-surface-variant">
          <span className="font-body text-body-sm" data-design-text-token="body-sm">
            HopePath Cancer Research Portal
          </span>
          <span className="font-body text-body-sm" data-design-text-token="body-sm">
            Educational Resource
          </span>
        </div>
      </div>
    </footer>
  );
}
