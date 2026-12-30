'use client';

import Link from 'next/link';
import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { MaterialIcon } from '../ui/MaterialIcon';

export type NavRoute = '/' | '/cancer-types' | '/research-explainers' | '/clinical-trials';

interface SiteHeaderProps {
  currentPath: NavRoute;
}

const NAV_ITEMS: { href: NavRoute; label: string }[] = [
  { href: '/', label: 'Home' },
  { href: '/cancer-types', label: 'Cancer Types' },
  { href: '/research-explainers', label: 'Research Explainers' },
  { href: '/clinical-trials', label: 'Clinical Trials' },
];

/**
 * Unified responsive header merging Stitch HomeDesktop and HomeMobile headers.
 */
export function SiteHeader({ currentPath }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-5 md:px-6 h-16 md:h-20 flex items-center justify-between gap-4 md:gap-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 md:gap-3 text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 md:w-9 md:h-9 rounded-md bg-light-secondary-container text-light-on-secondary-container">
            <MaterialIcon name="eco" className="text-title-md md:text-title-lg" />
          </span>
          <span
            className="font-headline text-title-md md:text-title-lg text-light-primary whitespace-nowrap"
            data-design-text-token="title-lg"
          >
            HopePath
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPath === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={
                  isActive
                    ? 'font-label text-label-lg text-light-primary border-b-2 border-light-primary py-1 whitespace-nowrap'
                    : 'font-label text-label-lg text-light-on-surface-variant hover:text-light-primary py-1 whitespace-nowrap transition-colors duration-state-change'
                }
                data-design-text-token="label-lg"
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Button href="/clinical-trials" variant="primary" className="md:px-5 md:py-2.5 whitespace-nowrap">
            Find a trial
          </Button>
        </div>

        <Button
          variant="icon"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden"
        >
          <MaterialIcon name={menuOpen ? 'close' : 'menu'} className="text-title-lg" />
        </Button>
      </div>

      <nav
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        hidden={!menuOpen}
        className="md:hidden px-5 pb-5 pt-2 border-t border-light-outline-variant bg-light-surface flex flex-col gap-2"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = currentPath === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => setMenuOpen(false)}
              className={
                isActive
                  ? 'px-3 py-2.5 rounded bg-light-primary-container text-light-on-primary-container font-label text-label-lg'
                  : 'px-3 py-2.5 rounded text-light-on-surface hover:bg-light-surface-container-low font-label text-label-lg transition-colors duration-state-change'
              }
              data-design-text-token="label-lg"
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
