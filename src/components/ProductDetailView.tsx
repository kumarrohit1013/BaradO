import { ArrowLeft, ShoppingBag, AudioLines, Minus, Plus } from 'lucide-react';
import type { PlanType, Product } from '../types';
import { PRODUCTS } from '../data/products';
import { ProductImage } from './ProductImage';

interface ProductDetailViewProps {
  product: Product;
  plan: PlanType;
  quantity: number;
  onSelectFlavor: (productId: string) => void;
  onSelectPlan: (plan: PlanType) => void;
  onChangeQuantity: (delta: number) => void;
  onAddToBag: () => void;
  onBackToCatalog: () => void;
}

export function ProductDetailView({
  product,
  plan,
  quantity,
  onSelectFlavor,
  onSelectPlan,
  onChangeQuantity,
  onAddToBag,
  onBackToCatalog,
}: ProductDetailViewProps) {
  const oncePrice = product.price;
  const subPrice = Number((product.price * 0.85).toFixed(2));
  const activeUnitTotal = (plan === 'sub' ? subPrice : oncePrice) * quantity;

  return (
    <div className="flex flex-col">
      {/* Breadcrumb + Flavor Switcher Strip */}
      <section className="max-w-7xl w-full mx-auto px-page-margin pt-gutter-lg pb-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <button
          type="button"
          onClick={onBackToCatalog}
          className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-on-surface hover:text-light-primary transition-colors duration-150 w-fit cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
        >
          <ArrowLeft className="w-[18px] h-[18px]" aria-hidden="true" />
          <span className="uppercase">Back to All Drops</span>
        </button>

        <div
          className="flex flex-wrap items-center gap-gutter-xs"
          role="group"
          aria-label="Switch flavor"
        >
          <span className="font-label text-label-sm text-light-on-surface-variant uppercase mr-gutter-xs whitespace-nowrap">
            Switch Flavor:
          </span>
          {PRODUCTS.map((item) => {
            const active = item.id === product.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectFlavor(item.id)}
                aria-pressed={active}
                className={`px-3 py-1 rounded-full border-2 border-light-on-surface font-label text-label-sm uppercase transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  active
                    ? 'bg-accent text-on-accent neo-shadow-sm'
                    : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                {item.shortLabel}
              </button>
            );
          })}
        </div>
      </section>

      {/* Product Hero Split */}
      <section className="max-w-7xl w-full mx-auto px-page-margin pb-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left: Product Visual */}
          <div className="lg:col-span-6 relative">
            <div className="rounded-xl overflow-hidden border-2 border-light-on-surface neo-shadow-lg bg-light-surface-container-low aspect-square">
              <ProductImage
                src={product.image}
                alt={`${product.name} plant-based protein`}
                label={product.name}
                fallbackTint={product.fallbackTint}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-label text-label-md uppercase px-gutter-md py-1.5 rounded-full bg-accent text-on-accent border-2 border-light-on-surface neo-shadow-sm absolute top-4 left-4">
              {product.badge}
            </span>
          </div>

          {/* Right: Purchase & Macros */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-secondary uppercase">
                {product.category}
              </span>
              <div className="flex items-baseline justify-between gap-gutter-md">
                <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                  {product.name}
                </h1>
                <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary tabular-nums shrink-0">
                  ${product.price}
                </span>
              </div>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty mt-gutter-xs max-w-prose">
                {product.desc}
              </p>
            </div>

            {/* 4-Card Macro Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
              <div className="p-gutter-md rounded-md bg-light-surface-container-lowest border-2 border-light-on-surface text-center">
                <p className="font-title text-title-lg text-light-primary tabular-nums">
                  {product.protein}
                </p>
                <p className="font-label text-label-sm text-light-on-surface-variant uppercase">
                  Protein
                </p>
              </div>
              <div className="p-gutter-md rounded-md bg-light-surface-container-lowest border-2 border-light-on-surface text-center">
                <p className="font-title text-title-lg text-light-on-surface tabular-nums">
                  {product.kcal}
                </p>
                <p className="font-label text-label-sm text-light-on-surface-variant uppercase">
                  Calories
                </p>
              </div>
              <div className="p-gutter-md rounded-md bg-light-surface-container-lowest border-2 border-light-on-surface text-center">
                <p className="font-title text-title-lg text-light-on-surface tabular-nums">
                  {product.fiber}
                </p>
                <p className="font-label text-label-sm text-light-on-surface-variant uppercase">
                  Fiber
                </p>
              </div>
              <div className="p-gutter-md rounded-md bg-light-surface-container-lowest border-2 border-light-on-surface text-center">
                <p className="font-title text-title-lg text-light-on-surface tabular-nums">
                  {product.sugar}
                </p>
                <p className="font-label text-label-sm text-light-on-surface-variant uppercase">
                  Sugar
                </p>
              </div>
            </div>

            {/* Purchase Options */}
            <div className="rounded-lg bg-light-surface-container-low border-2 border-light-on-surface p-gutter-lg flex flex-col gap-gutter-md">
              <p className="font-label text-label-md text-light-on-surface uppercase">
                Choose Your Drop
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => onSelectPlan('once')}
                  aria-pressed={plan === 'once'}
                  className={`text-left p-gutter-md rounded-md border-2 border-light-on-surface transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                    plan === 'once'
                      ? 'bg-accent text-on-accent neo-shadow-sm'
                      : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-body text-label-lg whitespace-nowrap">One-Time Drop</span>
                    <span className="font-title text-title-md tabular-nums">
                      ${oncePrice.toFixed(2)}
                    </span>
                  </div>
                  <p
                    className={`font-label text-label-sm uppercase mt-gutter-xs ${
                      plan === 'once' ? 'text-on-accent' : 'text-light-on-surface-variant'
                    }`}
                  >
                    Ships plastic-neutral
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectPlan('sub')}
                  aria-pressed={plan === 'sub'}
                  className={`text-left p-gutter-md rounded-md border-2 border-light-on-surface transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                    plan === 'sub'
                      ? 'bg-accent text-on-accent neo-shadow-sm'
                      : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-body text-label-lg whitespace-nowrap">
                      Auto-Drop (-15%)
                    </span>
                    <span
                      className={`font-title text-title-md tabular-nums ${
                        plan === 'sub' ? 'text-on-accent' : 'text-light-primary'
                      }`}
                    >
                      ${subPrice.toFixed(2)}
                    </span>
                  </div>
                  <p
                    className={`font-label text-label-sm uppercase mt-gutter-xs ${
                      plan === 'sub' ? 'text-on-accent' : 'text-light-on-surface-variant'
                    }`}
                  >
                    Pause or skip anytime
                  </p>
                </button>
              </div>

              {/* Quantity + Add to Bag */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-md pt-gutter-xs">
                <div className="inline-flex items-center justify-between sm:justify-center rounded-full bg-light-surface-container-lowest border-2 border-light-on-surface px-2 py-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => onChangeQuantity(-1)}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                    className="w-9 h-9 rounded-full hover:bg-light-surface-container disabled:opacity-40 flex items-center justify-center transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    <Minus className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span className="font-label text-label-lg w-10 text-center tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => onChangeQuantity(1)}
                    aria-label="Increase quantity"
                    className="w-9 h-9 rounded-full hover:bg-light-surface-container flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onAddToBag}
                  className="flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-primary text-light-on-primary border-2 border-light-on-surface neo-shadow hover:-translate-y-0.5 active:translate-y-0 transition-transform duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span className="font-body text-label-lg">
                    Add to Bag · ${activeUnitTotal.toFixed(2)}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flavor Profile Breakdown */}
      <section className="bg-light-primary text-light-on-primary border-y-2 border-light-on-surface py-section">
        <div className="max-w-7xl mx-auto px-page-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div>
              <span className="font-label text-label-md text-accent uppercase tracking-wider">
                Sensory Lab · Vibe Check
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-primary text-balance mt-gutter-xs">
                The Flavor Profile Breakdown
              </h2>
            </div>
            <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-accent text-on-accent border-2 border-light-on-surface self-start md:self-auto whitespace-nowrap shrink-0">
              <AudioLines className="w-[18px] h-[18px]" aria-hidden="true" />
              <span className="font-label text-label-md uppercase">0% Chalk Guarantee</span>
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* 5-Axis Flavor Vibe Meters */}
            <div className="lg:col-span-7 rounded-lg bg-light-surface text-light-on-surface border-2 border-light-on-surface neo-shadow-accent p-gutter-lg flex flex-col gap-gutter-lg">
              <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
                <h3 className="font-title text-title-lg text-light-on-surface">
                  Taste &amp; Texture Meters
                </h3>
                <span className="font-label text-label-sm text-light-secondary uppercase whitespace-nowrap">
                  Scale 0–10
                </span>
              </div>

              <div className="flex flex-col gap-gutter-md">
                {product.meters.map((meter) => (
                  <div key={meter.label} className="flex flex-col gap-gutter-xs">
                    <div className="flex items-baseline justify-between gap-gutter-sm">
                      <div className="flex flex-wrap items-baseline gap-x-gutter-sm gap-y-0.5">
                        <span className="font-title text-title-md text-light-on-surface">
                          {meter.label}
                        </span>
                        <span className="font-body text-body-md text-light-on-surface-variant">
                          {meter.note}
                        </span>
                      </div>
                      <span className="font-label text-label-md text-light-primary tabular-nums shrink-0">
                        {meter.score}/10
                      </span>
                    </div>
                    <div
                      className="w-full h-3.5 rounded-full bg-light-surface-container-low border border-light-on-surface overflow-hidden"
                      role="progressbar"
                      aria-label={meter.label}
                      aria-valuenow={meter.score}
                      aria-valuemin={0}
                      aria-valuemax={10}
                    >
                      <div
                        className={`h-full rounded-full bg-accent transition-all duration-300 ease-out ${
                          meter.score > 0 && meter.score < 10
                            ? 'border-r border-light-on-surface'
                            : ''
                        }`}
                        style={{ width: `${meter.score * 10}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tasting Notes & Pairing Cards */}
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <article className="rounded-lg bg-light-surface-container-lowest text-light-on-surface border-2 border-light-on-surface neo-shadow-accent p-gutter-lg flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md text-light-secondary uppercase">
                  01 · Tasting Arc
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface">
                  First Bite to Finish
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {product.arc}
                </p>
              </article>

              <article className="rounded-lg bg-light-surface-container-lowest text-light-on-surface border-2 border-light-on-surface neo-shadow-accent p-gutter-lg flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md text-light-secondary uppercase">
                  02 · Best Paired With
                </span>
                <h3 className="font-title text-title-lg text-light-on-surface">
                  Your Daily Ritual
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {product.pairing}
                </p>
              </article>

              <article className="rounded-lg bg-accent text-on-accent border-2 border-light-on-surface p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md uppercase">03 · Energy Mood</span>
                <p className="font-title text-title-lg">{product.mood}</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Nutrition Facts & Plant Ingredients */}
      <section className="max-w-7xl w-full mx-auto px-page-margin py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Nutrition Table Card */}
          <div className="lg:col-span-5 rounded-lg bg-light-surface-container-lowest border-2 border-light-on-surface neo-shadow p-gutter-lg flex flex-col gap-gutter-md">
            <div className="border-b-2 border-light-on-surface pb-gutter-sm">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Nutrition Facts
              </h2>
              <p className="font-label text-label-md text-light-on-surface-variant uppercase">
                {product.serving}
              </p>
            </div>
            <div className="flex flex-col divide-y divide-light-outline-variant">
              <div className="py-2.5 flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface">Calories</span>
                <span className="font-title text-title-md tabular-nums">{product.kcal}</span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface">Plant Protein</span>
                <span className="font-title text-title-md text-light-primary tabular-nums">
                  {product.protein}
                </span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface">
                  Prebiotic Fiber
                </span>
                <span className="font-title text-title-md tabular-nums">{product.fiber}</span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface">Total Sugars</span>
                <span className="font-title text-title-md tabular-nums">{product.sugar}</span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface">Added Sugar</span>
                <span className="font-title text-title-md text-light-secondary tabular-nums">
                  0g
                </span>
              </div>
            </div>
          </div>

          {/* Plant Ingredients & Sourcing */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md text-light-secondary uppercase">
              100% Plant-Based Transparency
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Real botanicals you can actually pronounce.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              {product.ingredients}
            </p>
            <div className="flex flex-wrap gap-gutter-sm pt-gutter-sm">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-label text-label-md px-gutter-md py-1.5 rounded-full bg-light-surface-container-low border border-light-on-surface uppercase whitespace-nowrap"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
