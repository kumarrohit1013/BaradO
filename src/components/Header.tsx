import { useState } from 'react';
import { Leaf, ShoppingBag, Menu, X } from 'lucide-react';
import type { ActiveView } from '../types';

interface HeaderProps {
  bagCount: number;
  activeView: ActiveView;
  onNavigateHome: () => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenBag: () => void;
}

export function Header({
  bagCount,
  activeView,
  onNavigateHome,
  onNavigateSection,
  onOpenBag,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSectionClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigateSection(sectionId);
  };

  const handleHomeClick = () => {
    setMobileOpen(false);
    onNavigateHome();
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface border-b-2 border-light-on-surface">
      <div className="max-w-7xl mx-auto px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md">
        {/* Wordmark Logo */}
        <button
          type="button"
          onClick={handleHomeClick}
          className="inline-flex items-center gap-gutter-sm group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
          aria-label="BaradO home"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-accent border-2 border-light-on-surface neo-shadow-sm transition-transform duration-150 group-hover:-rotate-6">
            <Leaf className="w-5 h-5 text-on-accent" strokeWidth={2.2} aria-hidden="true" />
          </span>
          <span className="font-display text-headline-md text-light-primary tracking-tight">
            Barad<span className="italic text-light-secondary">O</span>
          </span>
        </button>

        {/* Primary Desktop Navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-gutter-xl">
          <button
            type="button"
            onClick={() => handleSectionClick('mission')}
            className="font-body text-label-lg text-light-on-surface hover:text-light-primary underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
          >
            Our Mission
          </button>
          <button
            type="button"
            onClick={() => handleSectionClick('catalog')}
            className={`font-body text-label-lg transition-colors duration-150 underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm ${
              activeView === 'storefront'
                ? 'text-light-primary underline'
                : 'text-light-on-surface hover:text-light-primary hover:underline'
            }`}
          >
            All Products
          </button>
          <button
            type="button"
            onClick={() => handleSectionClick('mission-pillars')}
            className="font-body text-label-lg text-light-on-surface hover:text-light-primary underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
          >
            Plant Standard
          </button>
        </nav>

        {/* Bag Trigger + Mobile Menu Toggle */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex items-center justify-center gap-gutter-sm px-4 sm:px-gutter-lg py-2.5 rounded-full bg-light-primary text-light-on-primary border-2 border-light-on-surface neo-shadow hover:-translate-y-0.5 active:translate-y-0 transition-transform duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={2.2} aria-hidden="true" />
            <span className="font-body text-label-lg">Bag</span>
            <span className="font-label text-label-md px-2 py-0.5 rounded-full bg-accent text-on-accent tabular-nums">
              {bagCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest text-light-on-surface border-2 border-light-on-surface neo-shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Nav */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden border-t-2 border-light-on-surface bg-light-surface-container-low px-page-margin py-gutter-md flex flex-col gap-gutter-sm"
        >
          <button
            type="button"
            onClick={() => handleSectionClick('mission')}
            className="text-left py-2.5 font-body text-label-lg text-light-on-surface hover:text-light-primary border-b border-light-outline-variant cursor-pointer"
          >
            Our Mission
          </button>
          <button
            type="button"
            onClick={() => handleSectionClick('catalog')}
            className="text-left py-2.5 font-body text-label-lg text-light-on-surface hover:text-light-primary border-b border-light-outline-variant cursor-pointer"
          >
            All Products
          </button>
          <button
            type="button"
            onClick={() => handleSectionClick('mission-pillars')}
            className="text-left py-2.5 font-body text-label-lg text-light-on-surface hover:text-light-primary cursor-pointer"
          >
            Plant Standard
          </button>
        </nav>
      )}
    </header>
  );
}
