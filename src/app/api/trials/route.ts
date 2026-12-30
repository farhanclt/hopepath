import { NextRequest, NextResponse } from 'next/server';
import {
  MAX_CONDITION_LENGTH,
  MAX_LOCATION_LENGTH,
  MAX_PAGE_TOKEN_LENGTH,
  normalizeStudyRecord,
  type RawStudyRecord,
  type TrialPhaseFilter,
  type TrialSearchRequest,
  type TrialStatusFilter,
} from '@/lib/clinicalTrials';
import { InMemoryRateLimiter } from '@/lib/rateLimit';

const CLINICAL_TRIALS_V2_ENDPOINT = 'https://clinicaltrials.gov/api/v2/studies';

const MAX_BODY_BYTES = 2048;

const perClientRateLimiter = new InMemoryRateLimiter(30, 60_000);
const globalRateLimiter = new InMemoryRateLimiter(120, 60_000);

const VALID_STATUSES = new Set<TrialStatusFilter>([
  'RECRUITING',
  'NOT_YET_RECRUITING',
  'ACTIVE_NOT_RECRUITING',
  'ALL',
]);

const VALID_PHASES = new Set<TrialPhaseFilter>(['ALL', 'PHASE1', 'PHASE2', 'PHASE3']);

const REQUESTED_FIELDS = [
  'NCTId',
  'BriefTitle',
  'OfficialTitle',
  'OverallStatus',
  'Phase',
  'BriefSummary',
  'MinimumAge',
  'MaximumAge',
  'Sex',
  'EligibilityCriteria',
  'LocationCity',
  'LocationState',
  'LocationCountry',
  'LocationFacility',
].join(',');

function isRunningOnVercel(): boolean {
  return process.env.VERCEL === '1';
}

function getClientKey(request: NextRequest): string {
  // Never trust forwarded IP headers unless running behind Vercel's trusted proxy.
  if (!isRunningOnVercel()) {
    return 'shared-local-bucket';
  }

  const realIp = request.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;

  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }

  return 'vercel-unknown-ip';
}

function noStoreHeaders(extra?: Record<string, string>): Record<string, string> {
  return {
    'Cache-Control': 'no-store',
    ...extra,
  };
}

/**
 * Stateless proxy to ClinicalTrials.gov API v2.
 * Enforces a global request cap plus per-client (or single shared off-Vercel) rate limit
 * and strict input length limits without logging or storing searches.
 */
export async function POST(request: NextRequest) {
  const globalRate = globalRateLimiter.check('global');
  if (!globalRate.allowed) {
    return NextResponse.json(
      { error: 'Service is temporarily busy. Please wait a moment and try again.' },
      {
        status: 429,
        headers: noStoreHeaders({
          'Retry-After': String(globalRate.retryAfterSeconds),
          'X-RateLimit-Remaining': '0',
        }),
      },
    );
  }

  const clientKey = getClientKey(request);
  const clientRate = perClientRateLimiter.check(clientKey);
  if (!clientRate.allowed) {
    return NextResponse.json(
      { error: 'Too many search requests. Please wait a moment and try again.' },
      {
        status: 429,
        headers: noStoreHeaders({
          'Retry-After': String(clientRate.retryAfterSeconds),
          'X-RateLimit-Remaining': '0',
        }),
      },
    );
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return NextResponse.json(
      { error: 'Invalid search request payload.' },
      { status: 400, headers: noStoreHeaders() },
    );
  }

  if (rawText.length > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: `Request payload exceeds the ${MAX_BODY_BYTES}-byte limit.` },
      { status: 413, headers: noStoreHeaders() },
    );
  }

  let body: Partial<TrialSearchRequest>;
  try {
    body = JSON.parse(rawText) as Partial<TrialSearchRequest>;
  } catch {
    return NextResponse.json(
      { error: 'Invalid search request payload.' },
      { status: 400, headers: noStoreHeaders() },
    );
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json(
      { error: 'Invalid search request payload.' },
      { status: 400, headers: noStoreHeaders() },
    );
  }

  if (body.condition !== undefined && typeof body.condition !== 'string') {
    return NextResponse.json(
      { error: 'Condition must be a text string.' },
      { status: 400, headers: noStoreHeaders() },
    );
  }
  if (body.location !== undefined && typeof body.location !== 'string') {
    return NextResponse.json(
      { error: 'Location must be a text string.' },
      { status: 400, headers: noStoreHeaders() },
    );
  }
  if (body.pageToken !== undefined && typeof body.pageToken !== 'string') {
    return NextResponse.json(
      { error: 'Page token must be a text string.' },
      { status: 400, headers: noStoreHeaders() },
    );
  }

  const rawCondition = (body.condition ?? '').trim();
  const rawLocation = (body.location ?? '').trim();
  const rawPageToken = (body.pageToken ?? '').trim();

  if (rawCondition.length > MAX_CONDITION_LENGTH) {
    return NextResponse.json(
      { error: `Condition must be ${MAX_CONDITION_LENGTH} characters or fewer.` },
      { status: 400, headers: noStoreHeaders() },
    );
  }
  if (rawLocation.length > MAX_LOCATION_LENGTH) {
    return NextResponse.json(
      { error: `Location must be ${MAX_LOCATION_LENGTH} characters or fewer.` },
      { status: 400, headers: noStoreHeaders() },
    );
  }
  if (rawPageToken.length > MAX_PAGE_TOKEN_LENGTH) {
    return NextResponse.json(
      { error: `Page token must be ${MAX_PAGE_TOKEN_LENGTH} characters or fewer.` },
      { status: 400, headers: noStoreHeaders() },
    );
  }

  const condition = rawCondition || 'cancer';
  const status: TrialStatusFilter =
    body.status && VALID_STATUSES.has(body.status) ? body.status : 'RECRUITING';
  const phase: TrialPhaseFilter =
    body.phase && VALID_PHASES.has(body.phase) ? body.phase : 'ALL';

  const params = new URLSearchParams({
    'query.cond': condition,
    countTotal: 'true',
    pageSize: '12',
    fields: REQUESTED_FIELDS,
  });

  if (rawLocation) {
    params.set('query.locn', rawLocation);
  }

  if (status !== 'ALL') {
    params.set('filter.overallStatus', status);
  }

  if (phase !== 'ALL') {
    params.set('filter.advanced', `AREA[Phase]${phase}`);
  }

  if (rawPageToken) {
    params.set('pageToken', rawPageToken);
  }

  try {
    const upstream = await fetch(`${CLINICAL_TRIALS_V2_ENDPOINT}?${params.toString()}`, {
      method: 'GET',
      cache: 'no-store',
      headers: {
        Accept: 'application/json',
      },
    });

    if (!upstream.ok) {
      return NextResponse.json(
        { error: `ClinicalTrials.gov API returned status ${upstream.status}.` },
        { status: 502, headers: noStoreHeaders() },
      );
    }

    const payload = (await upstream.json()) as {
      studies?: RawStudyRecord[];
      totalCount?: number;
      nextPageToken?: string;
    };

    const studies = (payload.studies ?? [])
      .map(normalizeStudyRecord)
      .filter((item): item is NonNullable<typeof item> => item !== null);

    return NextResponse.json(
      {
        studies,
        totalCount: typeof payload.totalCount === 'number' ? payload.totalCount : null,
        nextPageToken: typeof payload.nextPageToken === 'string' ? payload.nextPageToken : null,
      },
      {
        status: 200,
        headers: noStoreHeaders({
          'X-RateLimit-Remaining': String(Math.min(globalRate.remaining, clientRate.remaining)),
        }),
      },
    );
  } catch {
    return NextResponse.json(
      { error: 'Unable to reach ClinicalTrials.gov API v2 right now. Please try again.' },
      { status: 502, headers: noStoreHeaders() },
    );
  }
}
