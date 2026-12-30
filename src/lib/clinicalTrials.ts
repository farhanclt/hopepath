export const MAX_CONDITION_LENGTH = 120;
export const MAX_LOCATION_LENGTH = 100;
export const MAX_PAGE_TOKEN_LENGTH = 200;

export type TrialStatusFilter =
  | 'RECRUITING'
  | 'NOT_YET_RECRUITING'
  | 'ACTIVE_NOT_RECRUITING'
  | 'ALL';

export type TrialPhaseFilter = 'ALL' | 'PHASE1' | 'PHASE2' | 'PHASE3';

export interface TrialSearchRequest {
  condition: string;
  location: string;
  status: TrialStatusFilter;
  phase: TrialPhaseFilter;
  pageToken?: string;
}

export interface ClinicalTrialItem {
  nctId: string;
  officialUrl: string;
  title: string;
  overallStatus: string;
  statusLabel: string;
  phases: string[];
  phaseLabel: string;
  briefSummary: string;
  locationLabel: string;
  locationCount: number;
  ageSexLabel: string;
  eligibilityCriteria: string;
}

export interface TrialSearchResponse {
  studies: ClinicalTrialItem[];
  totalCount: number | null;
  nextPageToken: string | null;
}

const STATUS_LABELS: Record<string, string> = {
  RECRUITING: 'Recruiting',
  NOT_YET_RECRUITING: 'Not yet recruiting',
  ACTIVE_NOT_RECRUITING: 'Active, not recruiting',
  ENROLLING_BY_INVITATION: 'Enrolling by invitation',
  COMPLETED: 'Completed',
  SUSPENDED: 'Suspended',
  TERMINATED: 'Terminated',
  WITHDRAWN: 'Withdrawn',
  UNKNOWN: 'Unknown status',
};

const PHASE_LABELS: Record<string, string> = {
  EARLY_PHASE1: 'Early Phase I',
  PHASE1: 'Phase I',
  PHASE2: 'Phase II',
  PHASE3: 'Phase III',
  PHASE4: 'Phase IV',
  NA: 'Not applicable',
};

export function formatStatusLabel(status?: string): string {
  if (!status) return 'Status unlisted';
  return STATUS_LABELS[status] ?? status.replaceAll('_', ' ').toLowerCase();
}

export function formatPhaseLabel(phases?: string[]): string {
  if (!phases || phases.length === 0) return '';
  return phases.map((p) => PHASE_LABELS[p] ?? p).join(' / ');
}

interface RawLocation {
  city?: string;
  state?: string;
  country?: string;
  facility?: string;
}

export interface RawStudyRecord {
  protocolSection?: {
    identificationModule?: {
      nctId?: string;
      briefTitle?: string;
      officialTitle?: string;
    };
    statusModule?: {
      overallStatus?: string;
    };
    designModule?: {
      phases?: string[];
    };
    descriptionModule?: {
      briefSummary?: string;
    };
    eligibilityModule?: {
      minimumAge?: string;
      maximumAge?: string;
      sex?: string;
      eligibilityCriteria?: string;
    };
    contactsLocationsModule?: {
      locations?: RawLocation[];
    };
  };
}

function formatLocation(locations?: RawLocation[]): { label: string; count: number } {
  if (!locations || locations.length === 0) {
    return { label: 'Location not listed in registry', count: 0 };
  }

  const first = locations[0];
  const parts = [first.city, first.state, first.country].filter(Boolean);
  const base = parts.length > 0 ? parts.join(', ') : first.facility || 'Participating center';
  const extraCount = locations.length - 1;

  if (extraCount > 0) {
    return {
      label: `${base} & ${extraCount} other ${extraCount === 1 ? 'center' : 'centers'}`,
      count: locations.length,
    };
  }

  return { label: base, count: locations.length };
}

function formatAgeSex(elig?: {
  minimumAge?: string;
  maximumAge?: string;
  sex?: string;
}): string {
  const parts: string[] = [];
  if (elig?.minimumAge && elig?.maximumAge) {
    parts.push(`Ages ${elig.minimumAge}–${elig.maximumAge}`);
  } else if (elig?.minimumAge) {
    parts.push(`Ages ${elig.minimumAge}+`);
  } else if (elig?.maximumAge) {
    parts.push(`Up to ${elig.maximumAge}`);
  }

  if (elig?.sex) {
    const sexMap: Record<string, string> = {
      ALL: 'All sexes',
      FEMALE: 'Female',
      MALE: 'Male',
    };
    parts.push(sexMap[elig.sex] ?? elig.sex);
  }

  return parts.length > 0 ? parts.join(' • ') : 'See official record for eligibility';
}

export function normalizeStudyRecord(raw: RawStudyRecord): ClinicalTrialItem | null {
  const ps = raw.protocolSection;
  const nctId = ps?.identificationModule?.nctId;
  if (!nctId) return null;

  const title =
    ps?.identificationModule?.briefTitle ||
    ps?.identificationModule?.officialTitle ||
    nctId;

  const overallStatus = ps?.statusModule?.overallStatus || 'UNKNOWN';
  const phases = ps?.designModule?.phases ?? [];
  const loc = formatLocation(ps?.contactsLocationsModule?.locations);

  return {
    nctId,
    officialUrl: `https://clinicaltrials.gov/study/${encodeURIComponent(nctId)}`,
    title,
    overallStatus,
    statusLabel: formatStatusLabel(overallStatus),
    phases,
    phaseLabel: formatPhaseLabel(phases),
    briefSummary:
      ps?.descriptionModule?.briefSummary?.trim() ||
      'No plain-language summary provided in the registry record.',
    locationLabel: loc.label,
    locationCount: loc.count,
    ageSexLabel: formatAgeSex(ps?.eligibilityModule),
    eligibilityCriteria:
      ps?.eligibilityModule?.eligibilityCriteria?.trim() ||
      'Full eligibility criteria are available on the official ClinicalTrials.gov record.',
  };
}
