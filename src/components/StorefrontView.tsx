import { ArrowRight, ShoppingBag } from 'lucide-react';
import type { CatalogFilter, Product } from '../types';
import { HERO_SPREAD_IMAGE, MISSION_STATS, PLANT_PILLARS, PRODUCTS } from '../data/products';
import { ProductImage } from './ProductImage';

interface StorefrontViewProps {
  filter: CatalogFilter;
  onChangeFilter: (filter: CatalogFilter) => void;
  onInspectProduct: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
}

const FILTER_OPTIONS: { id: CatalogFilter; label: string }[] = [
  { id: 'all', label: 'All Drops' },
  { id: 'bar', label: 'Protein Bars' },
  { id: 'powder', label: 'Protein Powder' },
];

export function StorefrontView({
  filter,
  onChangeFilter,
  onInspectProduct,
  onQuickAdd,
}: StorefrontViewProps) {
  const filteredProducts =
    filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.kind === filter);

  return (
    <div id="top" className="flex flex-col">
      {/* Campaign Hero */}
      <section className="bg-light-primary text-light-on-primary border-b-2 border-light-on-surface">
        <div className="max-w-7xl mx-auto px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <span className="font-label text-label-md text-accent uppercase tracking-wider">
              Small-Batch Botanical Protein
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
              Zero whey. Zero chalk. All flavor.
            </h1>
            <p className="font-body text-body-lg text-light-on-primary-container max-w-prose">
              Plant-based protein bars and shakes crafted with ceremonial Uji matcha, Sicilian
              pistachio, Alphonso mango, and Ceylon cinnamon.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <button
                type="button"
                onClick={() => onInspectProduct('matcha-yuzu-bar')}
                className="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-full bg-accent text-on-accent border-2 border-light-on-surface neo-shadow hover:-translate-y-0.5 transition-transform duration-150 font-body text-label-lg cursor-pointer whitespace-nowrap"
              >
                <span>Explore Matcha Yuzu</span>
                <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-full bg-light-primary-container text-light-on-primary border-2 border-accent hover:bg-light-surface hover:text-light-on-surface transition-colors duration-150 font-body text-label-lg whitespace-nowrap"
              >
                Shop All Drops
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden border-2 border-light-on-surface neo-shadow-accent aspect-[16/10] bg-light-primary-container">
              <ProductImage
                src={HERO_SPREAD_IMAGE}
                alt="BaradO plant-based protein bars and iced oat shake spread"
                label="BaradO Plant Drops"
                fallbackTint="from-[#154D2E] to-[#00351B]"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section id="catalog" className="max-w-7xl w-full mx-auto px-page-margin py-section">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div>
            <span className="font-label text-label-md text-light-secondary uppercase">
              Current Drop Lineup
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface mt-gutter-xs text-balance">
              All BaradO Drops
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-gutter-xs"
            role="group"
            aria-label="Filter products"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeFilter(opt.id)}
                  aria-pressed={active}
                  className={`px-4 py-2 rounded-full border-2 border-light-on-surface font-label text-label-sm uppercase transition-all duration-150 cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-accent text-on-accent neo-shadow-sm'
                      : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {filteredProducts.map((item) => (
            <article
              key={item.id}
              className="flex flex-col rounded-xl bg-light-surface-container-lowest border-2 border-light-on-surface neo-shadow overflow-hidden hover:-translate-y-0.5 transition-transform duration-150"
            >
              <button
                type="button"
                onClick={() => onInspectProduct(item.id)}
                className="relative aspect-square w-full overflow-hidden border-b-2 border-light-on-surface bg-light-surface-container-low cursor-pointer block text-left"
              >
                <ProductImage
                  src={item.image}
                  alt={item.name}
                  label={item.name}
                  fallbackTint={item.fallbackTint}
                  className="w-full h-full object-cover"
                />
                <span className="font-label text-label-sm uppercase px-3 py-1 rounded-full bg-accent text-on-accent border-2 border-light-on-surface neo-shadow-sm absolute top-3 left-3">
                  {item.badge}
                </span>
              </button>

              <div className="p-gutter-md flex flex-col flex-1 gap-gutter-sm">
                <div className="flex items-center justify-between gap-2 text-light-on-surface-variant font-label text-label-sm uppercase">
                  <span>{item.protein} Protein</span>
                  <span className="tabular-nums">{item.kcal} kcal</span>
                </div>

                <div className="flex items-baseline justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onInspectProduct(item.id)}
                    className="text-left font-title text-title-md text-light-on-surface hover:text-light-primary transition-colors cursor-pointer"
                  >
                    {item.name}
                  </button>
                  <span className="font-title text-title-md text-light-primary tabular-nums shrink-0">
                    ${item.price}
                  </span>
                </div>

                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 flex-1">
                  {item.desc}
                </p>

                <div className="pt-gutter-sm mt-auto flex items-center gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => onInspectProduct(item.id)}
                    className="flex-1 py-2.5 px-3 rounded-full bg-light-surface-container-low text-light-on-surface border-2 border-light-on-surface hover:bg-accent transition-colors font-label text-label-sm uppercase whitespace-nowrap cursor-pointer"
                  >
                    Flavor Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => onQuickAdd(item)}
                    aria-label={`Quick add ${item.name} to bag`}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-primary text-light-on-primary border-2 border-light-on-surface neo-shadow-sm hover:-translate-y-0.5 transition-transform duration-150 shrink-0 cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Our Mission */}
      <section
        id="mission"
        className="bg-light-surface-container-low border-y-2 border-light-on-surface py-section"
      >
        <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-light-secondary uppercase">
              Our Mission
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Protein shouldn&apos;t taste like drywall with a gym membership.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
              We spent 18 months breaking down why plant protein always felt sandy, overly sweet, or
              muted. By pairing fermented yellow pea isolate with real culinary botanicals, BaradO
              turns your daily protein drop into the best bite of the afternoon.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-gutter-md">
            {MISSION_STATS.map((stat) => (
              <div
                key={stat.label}
                className="p-gutter-lg rounded-lg bg-light-surface-container-lowest border-2 border-light-on-surface neo-shadow flex flex-col gap-1"
              >
                <span className="font-display text-headline-lg text-light-primary tabular-nums">
                  {stat.value}
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plant Standard Pillars */}
      <section
        id="mission-pillars"
        className="max-w-7xl w-full mx-auto px-page-margin py-section"
      >
        <div className="mb-gutter-xl">
          <span className="font-label text-label-md text-light-secondary uppercase">
            Plant Standard
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface mt-gutter-xs text-balance">
            Built clean from farm to wrapper.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {PLANT_PILLARS.map((pillar) => (
            <article
              key={pillar.index}
              className="rounded-lg bg-light-surface-container-lowest border-2 border-light-on-surface neo-shadow p-gutter-lg flex flex-col gap-gutter-md"
            >
              <div className="flex items-baseline justify-between border-b border-light-outline-variant pb-gutter-sm">
                <span className="font-label text-label-md text-light-secondary uppercase">
                  {pillar.index}. Standard
                </span>
                <span className="font-title text-title-lg text-light-primary tabular-nums">
                  {pillar.stat}
                </span>
              </div>
              <h3 className="font-title text-title-lg text-light-on-surface">{pillar.title}</h3>
              <p className="font-body text-body-md text-light-on-surface-variant flex-1">
                {pillar.description}
              </p>
              <span className="font-label text-label-sm uppercase text-light-secondary">
                {pillar.statLabel}
              </span>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
