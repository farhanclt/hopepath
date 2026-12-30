import type { Metadata } from 'next';
import React from 'react';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { ClinicalTrialFinderView } from '@/components/trials/ClinicalTrialFinderView';

export const metadata: Metadata = {
  title: 'Clinical Trial Finder',
  description:
    'Search live ClinicalTrials.gov API v2 studies by cancer condition, location, recruiting status, and phase.',
};

export default function ClinicalTrialFinderPage() {
  return (
    <>
      <SiteHeader currentPath="/clinical-trials" />
      <ClinicalTrialFinderView />
      <SiteFooter />
    </>
  );
}
