import type { Metadata } from 'next';
import React from 'react';
import { ResearchExplainerView } from '@/components/explainer/ResearchExplainerView';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';

export const metadata: Metadata = {
  title: 'Research Explainer',
  description:
    'Plain-language and student-depth walkthroughs of how immunotherapy helps T-cells recognize cancer.',
};

export default function ResearchExplainerPage() {
  return (
    <>
      <SiteHeader currentPath="/research-explainers" />
      <ResearchExplainerView />
      <SiteFooter />
    </>
  );
}
