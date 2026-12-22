import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import type { CatalogFilter } from '../types';

interface FooterProps {
  onNavigateSection: (sectionId: string, filter?: CatalogFilter) => void;
  subscribedEmail: string | null;
  onSubscribe: (email: string) => void;
}

export function Footer({ onNavigateSection, subscribedEmail, onSubscribe }: FooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@') || !trimmed.includes('.')) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    onSubscribe(trimmed);
    setEmail('');
  };

  return (
    <footer className="bg-light-primary text-light-on-primary border-t-2 border-light-on-surface">
      <div className="max-w-7xl mx-auto px-page-margin py-section grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
        <div className="md:col-span-5 flex flex-col gap-gutter-md">
          <span className="font-display text-display-md-mobile md:text-display-md text-accent">
            Barad<span className="italic">O</span>
          </span>
          <p className="font-body text-body-md text-light-on-primary-container max-w-prose">
            100% plant-based protein bars and shakes crafted for Gen Z. Zero whey, zero chalk,
            maximum flavor.
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-gutter-sm">
          <p className="font-label text-label-md text-accent uppercase">Explore</p>
          <button
            type="button"
            onClick={() => onNavigateSection('mission')}
            className="text-left font-body text-body-md text-light-on-primary hover:text-accent transition-colors w-fit cursor-pointer"
          >
            Our Mission
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('catalog', 'bar')}
            className="text-left font-body text-body-md text-light-on-primary hover:text-accent transition-colors w-fit cursor-pointer"
          >
            Protein Bars
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('catalog', 'powder')}
            className="text-left font-body text-body-md text-light-on-primary hover:text-accent transition-colors w-fit cursor-pointer"
          >
            Protein Powders
          </button>
        </div>

        <div className="md:col-span-4 flex flex-col gap-gutter-sm">
          <p className="font-label text-label-md text-accent uppercase">Join the Flavor Club</p>
          <p className="font-body text-body-md text-light-on-primary-container">
            Early access to limited-batch plant drops.
          </p>
          {subscribedEmail ? (
            <div className="mt-gutter-xs inline-flex items-center gap-2 px-gutter-md py-2.5 rounded-full bg-light-primary-container border border-accent text-accent font-label text-label-md w-fit">
              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">You&apos;re on the list! ({subscribedEmail})</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-gutter-sm mt-gutter-xs"
              noValidate
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="you@domain.com"
                className="flex-1 min-w-0 px-gutter-md py-2.5 rounded-full bg-light-surface text-light-on-surface border-2 border-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <button
                type="submit"
                className="px-gutter-lg py-2.5 rounded-full bg-accent text-on-accent border-2 border-light-on-surface font-body text-label-lg hover:-translate-y-0.5 transition-transform duration-150 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Join
              </button>
            </form>
          )}
          {error && <p className="font-label text-label-sm text-accent">{error}</p>}
        </div>
      </div>

      <div className="border-t border-light-primary-container">
        <div className="max-w-7xl mx-auto px-page-margin py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-light-on-primary-container font-label text-label-sm">
          <span>© 2026 BaradO Plant Foods</span>
          <span>100% Plant-Based · Plastic-Neutral Fulfillment</span>
        </div>
      </div>
    </footer>
  );
}
