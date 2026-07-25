import { useEffect, useState } from 'react';

interface User {
  name?: string;
  email?: string;
}

type State = { status: 'loading' } | { status: 'in'; user: User } | { status: 'out' };

export default function UserMenu() {
  const [state, setState] = useState<State>({ status: 'loading' });

  useEffect(() => {
    const ctrl = new AbortController();
    fetch('/api/me', { credentials: 'include', signal: ctrl.signal })
      .then((r) => r.json())
      .then((data: { user: User | null }) => {
        if (data.user) setState({ status: 'in', user: data.user });
        else setState({ status: 'out' });
      })
      .catch(() => setState({ status: 'out' }));
    return () => ctrl.abort();
  }, []);

  if (state.status === 'loading') {
    return (
      <span
        className="inline-block w-12 h-3 rounded bg-neutral-200 dark:bg-neutral-800 animate-pulse"
        aria-label="Memuat status akun"
      />
    );
  }

  if (state.status === 'in') {
    const label = state.user.name ?? state.user.email ?? 'Akun';
    return (
      <a
        href="/profile"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-700 dark:text-neutral-200 hover:text-neutral-900 dark:hover:text-neutral-50 transition-colors"
        title={state.user.email ?? state.user.name ?? 'Profile'}
      >
        <span className="hidden sm:inline truncate max-w-[10ch]">{label}</span>
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </svg>
      </a>
    );
  }

  return (
    <a
      href="/login"
      className="text-sm font-medium text-neutral-900 dark:text-neutral-100 hover:opacity-70 transition-opacity"
    >
      Masuk
    </a>
  );
}
