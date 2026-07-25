import { useEffect, useState } from 'react';

/**
 * StickyBuyBar — slim bottom bar that appears once the user has scrolled past
 * the hero CTA. Practical commerce reminder; design stays editorial.
 *
 * Craft notes:
 * - Progressive enhancement: SSR renders nothing (`null` initial). The
 *   primary CTA in the page itself is always available. This is supplemental.
 * - Spectrum thinking: visibility transitions via opacity + translate spring
 *   (CSS), not display:none → display:flex flicker.
 * - Parameter-as-narrative: bar appears AFTER user passed the original CTA
 *   ("you missed it earlier — still here when you're ready").
 *
 * Watches a `triggerSelector` to know "user is past the CTA". When the trigger
 * is offscreen above the viewport, bar is visible.
 */

interface Props {
  title: string;
  price: string;
  /** When set, button uses Founderplus funnel-tracker SDK pattern. */
  productSlug?: string;
  productType?: string;
  /** Fallback when SDK pattern not used: direct external buy URL. */
  buyUrl?: string;
  buyLabel?: string;
  /** CSS selector of the element whose offscreen-above status triggers visibility. */
  triggerSelector?: string;
}

export default function StickyBuyBar({
  title,
  price,
  productSlug,
  productType,
  buyUrl,
  buyLabel = 'Beli sekarang',
  triggerSelector = '[data-buy-trigger]',
}: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const trigger = document.querySelector(triggerSelector);
    if (!trigger) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        // Visible when the trigger has scrolled up out of view (its bottom is above viewport top).
        const rect = entry.boundingClientRect;
        const above = rect.bottom < 0;
        setVisible(above);
      },
      { threshold: 0, rootMargin: '0px 0px 0px 0px' },
    );
    obs.observe(trigger);

    // Also handle scroll events as fallback (some browsers fire IO only on threshold cross)
    const onScroll = () => {
      const rect = trigger.getBoundingClientRect();
      setVisible(rect.bottom < 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      obs.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [triggerSelector]);

  return (
    <div
      aria-hidden={!visible}
      className={[
        'fixed inset-x-0 bottom-0 z-40 px-4 pb-4 sm:px-6 sm:pb-6',
        'pointer-events-none',
      ].join(' ')}
    >
      <div
        className={[
          'mx-auto max-w-2xl rounded-2xl border backdrop-blur-xl backdrop-saturate-150',
          'border-neutral-200 dark:border-neutral-800',
          'bg-white/85 dark:bg-neutral-950/85',
          'shadow-[0_12px_32px_-8px_rgb(0_0_0/0.18)]',
          'transition-all duration-300',
          visible
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none',
        ].join(' ')}
        style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
      >
        <div className="flex items-center gap-3 p-2 pl-4 sm:pl-5">
          <div className="flex-1 min-w-0">
            <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-400 font-medium leading-none mb-1">Course</p>
            <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-50 truncate leading-tight">{title}</p>
          </div>
          <div className="hidden sm:block text-right">
            <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-400 font-medium leading-none mb-1">Harga</p>
            <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-50 tracking-tight tabular-nums">{price}</p>
          </div>
          {productSlug ? (
            <button
              type="button"
              data-product-slug={productSlug}
              data-product-type={productType ?? 'customProduct'}
              className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 sm:px-5 rounded-xl text-xs sm:text-sm font-semibold bg-brand-500 text-white hover:opacity-90 transition-opacity"
            >
              {buyLabel}
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </button>
          ) : (
            <a
              href={buyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 sm:px-5 rounded-xl text-xs sm:text-sm font-semibold bg-brand-500 text-white hover:opacity-90 transition-opacity"
            >
              {buyLabel}
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
