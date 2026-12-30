'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { InputField } from '@/components/ui/InputField';
import { MaterialIcon } from '@/components/ui/MaterialIcon';
import { NeedsReviewTag } from '@/components/ui/NeedsReviewTag';
import {
  MAX_CONDITION_LENGTH,
  MAX_LOCATION_LENGTH,
  type ClinicalTrialItem,
  type TrialPhaseFilter,
  type TrialSearchResponse,
  type TrialStatusFilter,
} from '@/lib/clinicalTrials';

const PHASE_OPTIONS: { value: TrialPhaseFilter; label: string }[] = [
  { value: 'ALL', label: 'All phases' },
  { value: 'PHASE1', label: 'Phase I' },
  { value: 'PHASE2', label: 'Phase II' },
  { value: 'PHASE3', label: 'Phase III' },
];

const STATUS_OPTIONS: { value: TrialStatusFilter; label: string }[] = [
  { value: 'RECRUITING', label: 'Recruiting' },
  { value: 'NOT_YET_RECRUITING', label: 'Not yet recruiting' },
  { value: 'ACTIVE_NOT_RECRUITING', label: 'Active, not recruiting' },
  { value: 'ALL', label: 'All statuses' },
];

function summarizeText(text: string, maxChars = 240): string {
  if (text.length <= maxChars) return text;
  const trimmed = text.slice(0, maxChars).trimEnd();
  return `${trimmed}…`;
}

/**
 * Responsive Clinical Trial Finder backed by live ClinicalTrials.gov API v2 data.
 * Search inputs stay strictly in component state (never persisted or logged).
 */
export function ClinicalTrialFinderView() {
  const [condition, setCondition] = useState('cancer');
  const [location, setLocation] = useState('');
  const [status, setStatus] = useState<TrialStatusFilter>('RECRUITING');
  const [phase, setPhase] = useState<TrialPhaseFilter>('ALL');

  const [studies, setStudies] = useState<ClinicalTrialItem[]>([]);
  const [totalCount, setTotalCount] = useState<number | null>(null);
  const [nextPageToken, setNextPageToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [expandedEligibility, setExpandedEligibility] = useState<Record<string, boolean>>({});

  const abortRef = useRef<AbortController | null>(null);

  const runSearch = useCallback(
    async (opts: {
      condition: string;
      location: string;
      status: TrialStatusFilter;
      phase: TrialPhaseFilter;
      pageToken?: string;
      append?: boolean;
    }) => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      if (opts.append) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }
      setErrorMessage(null);

      try {
        const res = await fetch('/api/trials', {
          method: 'POST',
          cache: 'no-store',
          signal: controller.signal,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            condition: opts.condition,
            location: opts.location,
            status: opts.status,
            phase: opts.phase,
            pageToken: opts.pageToken,
          }),
        });

        const data = (await res.json()) as Partial<TrialSearchResponse> & { error?: string };

        if (!res.ok) {
          throw new Error(data.error || `Request failed with status ${res.status}.`);
        }

        const nextStudies = data.studies ?? [];
        setStudies((prev) => (opts.append ? [...prev, ...nextStudies] : nextStudies));
        setTotalCount(typeof data.totalCount === 'number' ? data.totalCount : null);
        setNextPageToken(data.nextPageToken ?? null);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        const message =
          err instanceof Error
            ? err.message
            : 'Unable to load studies from ClinicalTrials.gov right now.';
        setErrorMessage(message);
        if (!opts.append) {
          setStudies([]);
          setTotalCount(null);
          setNextPageToken(null);
        }
      } finally {
        if (opts.append) {
          setLoadingMore(false);
        } else {
          setLoading(false);
        }
      }
    },
    [],
  );

  useEffect(() => {
    void runSearch({
      condition: 'cancer',
      location: '',
      status: 'RECRUITING',
      phase: 'ALL',
    });
    return () => abortRef.current?.abort();
  }, [runSearch]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void runSearch({ condition, location, status, phase });
  }

  function handleStatusChange(nextStatus: TrialStatusFilter) {
    setStatus(nextStatus);
    void runSearch({ condition, location, status: nextStatus, phase });
  }

  function handlePhaseChange(nextPhase: TrialPhaseFilter) {
    setPhase(nextPhase);
    void runSearch({ condition, location, status, phase: nextPhase });
  }

  function handleReset() {
    setCondition('cancer');
    setLocation('');
    setStatus('RECRUITING');
    setPhase('ALL');
    setExpandedEligibility({});
    void runSearch({
      condition: 'cancer',
      location: '',
      status: 'RECRUITING',
      phase: 'ALL',
    });
  }

  function toggleEligibility(nctId: string) {
    setExpandedEligibility((prev) => ({ ...prev, [nctId]: !prev[nctId] }));
  }

  const countHeading = loading
    ? 'Searching ClinicalTrials.gov…'
    : errorMessage
      ? 'Unable to load studies'
      : totalCount !== null
        ? `Showing ${studies.length} of ${totalCount.toLocaleString()} matching ${totalCount === 1 ? 'study' : 'studies'}`
        : `Showing ${studies.length} matching ${studies.length === 1 ? 'study' : 'studies'}`;

  return (
    <main className="flex-1">
      {/* Page Intro + Search Controls */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-6xl mx-auto px-5 md:px-6 py-8 md:py-12 flex flex-col gap-5 md:gap-8">
          <div className="flex flex-col gap-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <Chip variant="secondary">Clinical Trial Finder</Chip>
              <NeedsReviewTag reason="Registry study interpretation and plain-language guidance should be reviewed with a clinician." />
            </div>
            <h1
              className="font-display text-display-lg-mobile md:text-display-lg text-light-primary text-balance"
              data-design-text-token="display-lg"
            >
              Find open research studies
            </h1>
            <p
              className="font-body text-body-sm md:text-body-lg text-light-on-surface-variant text-pretty"
              data-design-text-token="body-lg"
            >
              Search live studies from ClinicalTrials.gov by condition, location, recruiting status, and phase to discuss with your care team.
            </p>

            <div
              role="note"
              aria-label="Medical disclaimer and privacy notice"
              className="p-4 rounded-lg bg-light-surface border border-light-outline-variant flex flex-col gap-1.5 text-body-sm text-light-on-surface-variant"
            >
              <p className="font-body text-body-sm text-light-on-surface">
                <strong className="font-semibold">Not medical advice — talk to your doctor:</strong> Registry listings do not determine personal eligibility or replace medical guidance. Always review potential trials with your oncologist or care team.
              </p>
              <p className="font-body text-body-sm">
                <strong className="font-semibold text-light-on-surface">Privacy:</strong> HopePath&apos;s app does not save your searches. Search terms are sent to{' '}
                <a
                  href="https://clinicaltrials.gov/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-light-primary underline hover:text-light-on-primary-container"
                >
                  ClinicalTrials.gov
                </a>
                , and hosting services may keep technical logs.
              </p>
            </div>
          </div>

          {/* Search & Filter Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-4 md:p-6 rounded-lg bg-light-surface border border-light-outline-variant flex flex-col gap-4 md:gap-5"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              <div className="md:col-span-5">
                <InputField
                  id="trial-search"
                  type="search"
                  label="Cancer type or condition"
                  icon="search"
                  maxLength={MAX_CONDITION_LENGTH}
                  placeholder="e.g., Breast cancer, Lung cancer, Lymphoma"
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                />
              </div>

              <div className="md:col-span-4">
                <InputField
                  id="trial-location"
                  type="text"
                  label="City, state, or country"
                  maxLength={MAX_LOCATION_LENGTH}
                  placeholder="All participating centers"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>

              <div className="md:col-span-3 flex flex-col sm:flex-row gap-2">
                <Button
                  type="submit"
                  variant="primary"
                  leadingIcon="search"
                  disabled={loading}
                  className="w-full py-2.5 md:px-4"
                >
                  {loading ? 'Searching…' : 'Search'}
                </Button>
                <Button
                  type="button"
                  variant="tertiary"
                  onClick={handleReset}
                  className="w-full sm:w-auto py-2.5 md:px-4 whitespace-nowrap"
                >
                  Reset
                </Button>
              </div>
            </div>

            {/* Recruiting Status Chips */}
            <div className="flex flex-wrap items-center gap-2 pt-1" role="group" aria-label="Filter by recruiting status">
              <span className="font-label text-label-md text-light-on-surface-variant mr-1" data-design-text-token="label-md">
                Status:
              </span>
              {STATUS_OPTIONS.map((opt) => {
                const selected = status === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => handleStatusChange(opt.value)}
                    className={
                      selected
                        ? 'inline-flex items-center px-3.5 md:px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md transition-colors duration-state-change'
                        : 'inline-flex items-center px-3.5 md:px-4 py-1.5 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low transition-colors duration-state-change'
                    }
                  >
                    <span data-design-text-token="label-md">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Phase Filter Chips */}
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by study phase">
              <span className="font-label text-label-md text-light-on-surface-variant mr-1" data-design-text-token="label-md">
                Phase:
              </span>
              {PHASE_OPTIONS.map((opt) => {
                const selected = phase === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => handlePhaseChange(opt.value)}
                    className={
                      selected
                        ? 'inline-flex items-center px-3.5 md:px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md transition-colors duration-state-change'
                        : 'inline-flex items-center px-3.5 md:px-4 py-1.5 rounded-full border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low transition-colors duration-state-change'
                    }
                  >
                    <span data-design-text-token="label-md">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </form>
        </div>
      </section>

      {/* Results Section */}
      <section className="bg-light-surface">
        <div className="max-w-6xl mx-auto px-5 md:px-6 py-section-sm md:py-section flex flex-col gap-5 md:gap-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id="results-count"
              className="font-headline text-headline-sm text-light-on-surface"
              data-design-text-token="headline-sm"
            >
              {countHeading}
            </h2>
            <span className="font-body text-body-sm text-light-on-surface-variant" data-design-text-token="body-sm">
              Source: ClinicalTrials.gov v2
            </span>
          </div>

          {/* Loading State */}
          {loading ? (
            <div
              role="status"
              aria-live="polite"
              className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6"
            >
              {[1, 2, 3, 4].map((skeleton) => (
                <div
                  key={skeleton}
                  className="p-5 md:p-6 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-4 animate-pulse"
                >
                  <div className="flex justify-between gap-4">
                    <div className="h-6 w-36 rounded-full bg-light-surface-container-high" />
                    <div className="h-5 w-24 rounded bg-light-surface-container-high" />
                  </div>
                  <div className="h-6 w-4/5 rounded bg-light-surface-container-high" />
                  <div className="h-16 w-full rounded bg-light-surface-container-high" />
                  <div className="h-9 w-full rounded bg-light-surface-container-high" />
                </div>
              ))}
              <span className="sr-only">Loading clinical trials from ClinicalTrials.gov…</span>
            </div>
          ) : null}

          {/* API Error State */}
          {!loading && errorMessage ? (
            <div
              role="alert"
              className="p-6 md:p-8 rounded-lg bg-light-surface-container-low border border-error text-center flex flex-col items-center gap-3"
            >
              <MaterialIcon name="error_outline" className="text-headline-md text-error" />
              <p className="font-title text-title-md text-light-on-surface" data-design-text-token="title-md">
                Could not fetch clinical trials
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant max-w-md" data-design-text-token="body-sm">
                {errorMessage}
              </p>
              <Button
                type="button"
                variant="primary"
                onClick={() => void runSearch({ condition, location, status, phase })}
                className="py-2.5"
              >
                Try again
              </Button>
            </div>
          ) : null}

          {/* No Results State */}
          {!loading && !errorMessage && studies.length === 0 ? (
            <div
              id="no-results"
              className="p-6 md:p-8 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-center flex flex-col items-center gap-3"
            >
              <MaterialIcon name="search_off" className="text-headline-sm md:text-headline-md text-light-primary" />
              <p className="font-title text-title-md text-light-on-surface" data-design-text-token="title-md">
                No studies match those filters
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant max-w-md" data-design-text-token="body-sm">
                Try broadening your condition, clearing the location field, or selecting &ldquo;All statuses&rdquo; and &ldquo;All phases&rdquo;.
              </p>
              <Button type="button" variant="tertiary" onClick={handleReset}>
                Reset filters
              </Button>
            </div>
          ) : null}

          {/* Study Results Grid */}
          {!loading && !errorMessage && studies.length > 0 ? (
            <>
              <div id="trials-grid" className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 items-stretch">
                {studies.map((trial) => {
                  const isPhaseOne = trial.phases.includes('PHASE1') || trial.phases.includes('EARLY_PHASE1');
                  const badgeStyle = isPhaseOne
                    ? 'bg-accent-soft text-on-accent-soft'
                    : 'bg-light-secondary-container text-light-on-secondary-container';
                  const badgeLabel = trial.phaseLabel
                    ? `${trial.statusLabel} • ${trial.phaseLabel}`
                    : trial.statusLabel;
                  const isExpanded = Boolean(expandedEligibility[trial.nctId]);

                  return (
                    <Card
                      key={trial.nctId}
                      variant="action"
                      className="h-full flex flex-col justify-between gap-4 md:gap-6 p-5 md:p-6"
                    >
                      <div className="flex flex-col gap-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full font-label text-label-md ${badgeStyle}`}
                            data-design-text-token="label-md"
                          >
                            {badgeLabel}
                          </span>
                          <a
                            href={trial.officialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-mono-sm text-light-primary underline hover:text-light-on-primary-container"
                            data-design-text-token="mono-sm"
                          >
                            {trial.nctId}
                          </a>
                        </div>

                        <h3
                          className="font-title text-title-md md:text-title-lg text-light-primary"
                          data-design-text-token="title-lg"
                        >
                          {trial.title}
                        </h3>

                        <p
                          className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty"
                          data-design-text-token="body-md"
                        >
                          {summarizeText(trial.briefSummary)}
                        </p>

                        <div className="flex flex-wrap items-center gap-3 pt-1 text-light-on-surface-variant">
                          <span
                            className="inline-flex items-center gap-1.5 font-body text-body-sm"
                            data-design-text-token="body-sm"
                          >
                            <MaterialIcon name="location_on" className="text-body-md text-light-secondary shrink-0" />
                            <span>{trial.locationLabel}</span>
                          </span>
                        </div>

                        {isExpanded ? (
                          <div className="mt-1 p-4 rounded-md bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-2">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-label text-label-md text-light-on-surface">
                                Registry Eligibility Criteria
                              </span>
                              <NeedsReviewTag reason="Discuss full inclusion and exclusion criteria directly with your oncology care team." />
                            </div>
                            <p className="font-body text-body-sm text-light-on-surface-variant whitespace-pre-line max-h-48 overflow-y-auto">
                              {trial.eligibilityCriteria}
                            </p>
                          </div>
                        ) : null}
                      </div>

                      <footer className="flex flex-wrap items-center justify-between gap-3 pt-3 md:pt-4 border-t border-light-outline-variant">
                        <span
                          className="font-body text-body-sm text-light-on-surface-variant"
                          data-design-text-token="body-sm"
                        >
                          {trial.ageSexLabel}
                        </span>
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            onClick={() => toggleEligibility(trial.nctId)}
                            className="px-3.5 py-2 rounded border border-light-outline-variant bg-light-surface text-light-primary font-label text-label-md md:text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change"
                          >
                            {isExpanded ? 'Hide eligibility' : 'Review eligibility'}
                          </button>
                          <a
                            href={trial.officialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md md:text-label-lg hover:bg-light-on-primary-container transition-colors duration-state-change"
                          >
                            <span>Official record</span>
                            <MaterialIcon name="open_in_new" className="text-body-sm" />
                          </a>
                        </div>
                      </footer>
                    </Card>
                  );
                })}
              </div>

              {nextPageToken ? (
                <div className="flex justify-center pt-2">
                  <Button
                    type="button"
                    variant="secondary"
                    disabled={loadingMore}
                    onClick={() =>
                      void runSearch({
                        condition,
                        location,
                        status,
                        phase,
                        pageToken: nextPageToken,
                        append: true,
                      })
                    }
                  >
                    {loadingMore ? 'Loading more studies…' : 'Load more studies'}
                  </Button>
                </div>
              ) : null}
            </>
          ) : null}
        </div>
      </section>
    </main>
  );
}
