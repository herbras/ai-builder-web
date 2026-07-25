import { useEffect, useState } from 'react';

/**
 * HomeHeroCTA — adapts the homepage hero CTA based on auth state.
 *
 * SSR renders the anonymous version (no flicker for anon visitors).
 * On hydrate, fetches /api/me. If logged in, swaps to "Lanjutkan belajar"
 * pointing at /sesi (middleware handles enrollment vs not — staff & enrolled
 * pass through, others get redirected to /buy).
 *
 * Progressive enhancement: no JS = anon CTA stays visible (still correct for
 * the majority of new visitors).
 */

interface Props {
  /** Display name shown next to greeting (optional). */
}

interface User {
  name?: string;
  email?: string;
}

export default function HomeHeroCTA({}: Props) {
  const [user, setUser] = useState<User | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const ctrl = new AbortController();
    fetch('/api/me', { credentials: 'include', signal: ctrl.signal })
      .then((r) => r.json())
      .then((data: { user: User | null }) => {
        if (data.user) setUser(data.user);
        setChecked(true);
      })
      .catch(() => setChecked(true));
    return () => ctrl.abort();
  }, []);

  if (!checked) {
    // Initial / SSR state: anonymous CTA. Don't render skeleton — anon users
    // see this final and we don't want to delay their CTA.
    return <AnonymousCTA />;
  }

  if (user) {
    const firstName = (user.name ?? '').split(/\s+/)[0] || 'kamu';
    return (
      <div className="flex flex-wrap items-center gap-3 animate-fade-in-up">
        <a
          href="/dashboard"
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-brand-500 text-white hover:opacity-90 transition-opacity focus:outline-none focus:ring-4 focus:ring-brand-500/30"
        >
          Lanjutkan belajar
          <svg
            className="w-3.5 h-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M14 5l7 7m0 0l-7 7m7-7H3"
            />
          </svg>
        </a>
        <a
          href="/profile"
          className="inline-flex items-center px-5 py-3 rounded-xl text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
        >
          Halo, {firstName} →
        </a>
      </div>
    );
  }

  return <AnonymousCTA />;
}

function AnonymousCTA() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href="/buy"
        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-brand-500 text-white hover:opacity-90 transition-opacity focus:outline-none focus:ring-4 focus:ring-brand-500/30"
      >
        Mulai sekarang — IDR 350K
        <svg
          className="w-3.5 h-3.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M14 5l7 7m0 0l-7 7m7-7H3"
          />
        </svg>
      </a>
      <a
        href="/login"
        className="inline-flex items-center px-5 py-3 rounded-xl text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
      >
        Sudah beli? Masuk →
      </a>
    </div>
  );
}
