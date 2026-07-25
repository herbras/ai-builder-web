import { useState, useRef, useEffect, useMemo, type ReactNode } from 'react';
import type { PromoEntry, PromoCategory, PromoTag } from '../../data/promos';
import { promoCategoryOptions, promoTagOptions } from '../../data/promos';

interface PromoDirectoryProps {
  entries: PromoEntry[];
}

type SortMode = 'newest' | 'alpha';

const NEW_BADGE_DAYS = 30;

const tagLabels: Record<PromoTag, string> = {
  'free-tier': 'Gratis',
  credits: 'Kredit',
  trial: 'Trial',
  'startup-only': 'Startup',
  student: 'Mahasiswa',
  'open-source': 'Open Source',
};

const tagColors: Record<PromoTag, string> = {
  'free-tier':
    'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300',
  credits:
    'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300',
  trial:
    'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300',
  'startup-only':
    'bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300',
  student:
    'bg-pink-100 dark:bg-pink-900/40 text-pink-700 dark:text-pink-300',
  'open-source':
    'bg-teal-100 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300',
};

// Stroke-only Lucide-flavor SVG paths per category. Render inside a 24×24
// viewBox so the same drawing scales cleanly at any size.
const categoryIconPaths: Record<PromoCategory, ReactNode> = {
  Models: (
    <>
      <path d="M12 3l1.7 5.1L19 10l-5.3 1.9L12 17l-1.7-5.1L5 10l5.3-1.9z" />
      <path d="M19 17l.6 1.7L21 19l-1.4.3L19 21l-.6-1.7L17 19l1.4-.3z" />
    </>
  ),
  Design: (
    <>
      <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
      <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
      <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
      <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
      <path d="M12 2a10 10 0 1 0 0 20 2 2 0 0 0 1.4-3.4 2 2 0 0 1 1.4-3.4H17a5 5 0 0 0 5-5 10 10 0 0 0-10-8.2z" />
    </>
  ),
  Hosting: (
    <path d="M17.5 19a4.5 4.5 0 1 0-1.4-8.8A6 6 0 1 0 6 14h11.5z" />
  ),
  Productivity: <path d="M13 2 4 14h7l-1 8 9-12h-7z" />,
  'Developer Tools': (
    <>
      <path d="m4 17 6-6-6-6" />
      <path d="M12 19h8" />
    </>
  ),
  Analytics: (
    <>
      <path d="M3 3v18h18" />
      <path d="M7 17V11" />
      <path d="M12 17V7" />
      <path d="M17 17v-4" />
    </>
  ),
  Education: (
    <>
      <path d="M22 10 12 5 2 10l10 5z" />
      <path d="M6 12v5c3.3 2 8.7 2 12 0v-5" />
    </>
  ),
  Infrastructure: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
  Data: (
    <>
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v6c0 1.7 4 3 9 3s9-1.3 9-3V5" />
      <path d="M3 11v6c0 1.7 4 3 9 3s9-1.3 9-3v-6" />
    </>
  ),
  Security: (
    <>
      <path d="M12 22s8-4 8-12V5l-8-3-8 3v5c0 8 8 12 8 12z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  'Open Source': (
    <>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <circle cx="18" cy="9" r="2.5" />
      <path d="M6 8.5v7" />
      <path d="M18 11.5c0 3-2 6-6 6.5" />
      <path d="M11 5h4.5" />
    </>
  ),
  'Startup Programs': (
    <>
      <path d="M5 14c0-5 4-10 7-10s7 5 7 10l-3 3v3l-4-2-4 2v-3z" />
      <path d="M9 19c-2 .5-2 2-2 3 1 0 2.5 0 3-2" />
      <circle cx="12" cy="9" r="1.6" />
    </>
  ),
};

function CategoryIcon({
  category,
  className,
}: {
  category: PromoCategory;
  className?: string;
}) {
  return (
    <svg
      className={className ?? 'w-4 h-4'}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {categoryIconPaths[category]}
    </svg>
  );
}

function isNewEntry(addedDate: string): boolean {
  const added = new Date(addedDate).getTime();
  if (Number.isNaN(added)) return false;
  const ageDays = (Date.now() - added) / 86_400_000;
  return ageDays >= 0 && ageDays <= NEW_BADGE_DAYS;
}

function PromoCard({ entry }: { entry: PromoEntry }) {
  const fresh = isNewEntry(entry.addedDate);
  return (
    <a
      href={entry.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative rounded-2xl bg-white/80 dark:bg-neutral-900/70 border border-neutral-200/70 dark:border-neutral-800 shadow-beautiful-sm hover:shadow-beautiful-lg p-5 flex flex-col transition-all hover:border-neutral-300 dark:hover:border-neutral-700 press-scale"
    >
      {fresh && (
        <span
          className="absolute -top-2 -right-2 rounded-full bg-emerald-500 text-white text-[9px] uppercase tracking-[0.2em] font-bold px-2 py-0.5 shadow-sm"
          aria-label="Baru ditambahkan"
        >
          New
        </span>
      )}

      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3 min-w-0">
          <span
            className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-xl bg-neutral-100 dark:bg-neutral-800/80 text-neutral-700 dark:text-neutral-300 group-hover:bg-neutral-900 group-hover:text-white dark:group-hover:bg-neutral-100 dark:group-hover:text-neutral-900 transition-colors"
            aria-hidden="true"
          >
            <CategoryIcon category={entry.category} className="w-[18px] h-[18px]" />
          </span>
          <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 text-sm leading-snug truncate">
            {entry.title}
          </h3>
        </div>
        <span
          className="shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-lg border border-neutral-200/70 dark:border-neutral-800 text-neutral-400 dark:text-neutral-500 group-hover:text-neutral-900 dark:group-hover:text-neutral-100 group-hover:border-neutral-300 dark:group-hover:border-neutral-600 transition-colors"
          aria-label="Buka di tab baru"
        >
          <svg
            className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M7 17 17 7" />
            <path d="M8 7h9v9" />
          </svg>
        </span>
      </div>

      <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed mb-3 line-clamp-2">
        {entry.description}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-3">
        {entry.tags.map((tag) => (
          <span
            key={tag}
            className={`rounded-full px-2 py-0.5 text-[10px] uppercase tracking-[0.15em] font-medium ${tagColors[tag]}`}
          >
            {tagLabels[tag]}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between gap-2 pt-3 border-t border-neutral-100 dark:border-neutral-800">
        <span className="text-[10px] uppercase tracking-[0.15em] text-neutral-400 dark:text-neutral-500 truncate">
          {entry.category}
          {entry.submittedBy && (
            <>
              <span className="mx-1.5 text-neutral-300 dark:text-neutral-700">·</span>
              <span className="normal-case tracking-normal text-neutral-500 dark:text-neutral-400">
                @{entry.submittedBy}
              </span>
            </>
          )}
        </span>
        <span
          className={`shrink-0 inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.15em] font-medium ${
            entry.expiryDate === 'Ongoing'
              ? 'text-emerald-600 dark:text-emerald-400'
              : 'text-amber-600 dark:text-amber-400'
          }`}
        >
          {entry.verifiedAt && (
            <svg
              className="w-3 h-3"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-label="Diverifikasi"
            >
              <path d="M5 13l4 4L19 7" />
            </svg>
          )}
          <span
            className={`inline-block w-1.5 h-1.5 rounded-full ${
              entry.expiryDate === 'Ongoing' ? 'bg-emerald-500' : 'bg-amber-500'
            }`}
            aria-hidden="true"
          />
          {entry.expiryDate === 'Ongoing' ? 'Ongoing' : entry.expiryDate}
        </span>
      </div>
    </a>
  );
}

export default function PromoDirectory({ entries }: PromoDirectoryProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | PromoCategory>('all');
  const [activeTags, setActiveTags] = useState<Set<PromoTag>>(new Set());
  const [search, setSearch] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('newest');
  const [animKey, setAnimKey] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const toggleTag = (tag: PromoTag) => {
    setActiveTags((prev) => {
      const next = new Set(prev);
      if (next.has(tag)) {
        next.delete(tag);
      } else {
        next.add(tag);
      }
      return next;
    });
    setAnimKey((p) => p + 1);
  };

  const handleCategoryChange = (cat: 'all' | PromoCategory) => {
    if (cat === activeCategory) return;
    setActiveCategory(cat);
    setAnimKey((p) => p + 1);
  };

  const filtered = useMemo(() => {
    const list = entries.filter((e) => {
      if (activeCategory !== 'all' && e.category !== activeCategory) return false;
      if (activeTags.size > 0 && !e.tags.some((t) => activeTags.has(t))) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          e.title.toLowerCase().includes(q) ||
          e.description.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q)
        );
      }
      return true;
    });

    if (sortMode === 'alpha') {
      list.sort((a, b) => a.title.localeCompare(b.title));
    } else {
      list.sort(
        (a, b) =>
          new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime(),
      );
    }
    return list;
  }, [entries, activeCategory, activeTags, search, sortMode]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: entries.length };
    for (const cat of promoCategoryOptions) {
      counts[cat] = entries.filter((e) => e.category === cat).length;
    }
    return counts;
  }, [entries]);

  const newCount = useMemo(
    () => entries.filter((e) => isNewEntry(e.addedDate)).length,
    [entries],
  );

  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.style.opacity = '0';
      contentRef.current.style.transform = 'translateY(6px)';
      requestAnimationFrame(() => {
        if (contentRef.current) {
          contentRef.current.style.transition =
            'opacity 200ms ease-out, transform 200ms cubic-bezier(0.22, 1, 0.36, 1)';
          contentRef.current.style.opacity = '1';
          contentRef.current.style.transform = 'translateY(0)';
        }
      });
    }
  }, [animKey]);

  // Keyboard shortcuts: "/" focuses search, Esc clears it
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if (e.key === '/' && !typing) {
        e.preventDefault();
        searchRef.current?.focus();
        searchRef.current?.select();
      } else if (e.key === 'Escape' && target === searchRef.current) {
        if (search) {
          setSearch('');
          setAnimKey((p) => p + 1);
        } else {
          searchRef.current?.blur();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [search]);

  const resetAll = () => {
    setActiveCategory('all');
    setActiveTags(new Set());
    setSearch('');
    setAnimKey((p) => p + 1);
  };

  const hasActiveFilter =
    activeCategory !== 'all' || activeTags.size > 0 || search.trim().length > 0;

  return (
    <div>
      {/* Search */}
      <div className="relative mb-4">
        <svg
          className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 dark:text-neutral-500 pointer-events-none"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.3-4.3" />
        </svg>
        <input
          ref={searchRef}
          type="text"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setAnimKey((p) => p + 1);
          }}
          placeholder="Cari promo, tool, atau kategori…"
          className="w-full rounded-xl border border-neutral-200/70 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/70 pl-10 pr-20 py-2.5 text-sm text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-900/10 dark:focus:ring-neutral-100/10 focus:border-neutral-300 dark:focus:border-neutral-700 transition-all"
          aria-label="Cari promo"
        />
        {search ? (
          <button
            onClick={() => {
              setSearch('');
              setAnimKey((p) => p + 1);
              searchRef.current?.focus();
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors"
            aria-label="Hapus pencarian"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        ) : (
          <kbd
            className="hidden sm:inline-flex items-center absolute right-3 top-1/2 -translate-y-1/2 rounded-md border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800/80 px-1.5 py-0.5 text-[10px] font-mono text-neutral-400 dark:text-neutral-500 pointer-events-none"
            aria-hidden="true"
          >
            /
          </kbd>
        )}
      </div>

      {/* Sort + new count */}
      <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
        <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-500">
          {newCount > 0 && (
            <>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
              <span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">{newCount}</span>{' '}
                baru bulan ini
              </span>
            </>
          )}
        </div>
        <div className="inline-flex rounded-full border border-neutral-200/70 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/70 p-0.5" role="radiogroup" aria-label="Urutkan">
          <button
            role="radio"
            aria-checked={sortMode === 'newest'}
            onClick={() => {
              setSortMode('newest');
              setAnimKey((p) => p + 1);
            }}
            className={`rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-medium transition-all ${
              sortMode === 'newest'
                ? 'bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900'
                : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
            }`}
          >
            Terbaru
          </button>
          <button
            role="radio"
            aria-checked={sortMode === 'alpha'}
            onClick={() => {
              setSortMode('alpha');
              setAnimKey((p) => p + 1);
            }}
            className={`rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-medium transition-all ${
              sortMode === 'alpha'
                ? 'bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900'
                : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
            }`}
          >
            A–Z
          </button>
        </div>
      </div>

      {/* Category tabs — horizontal scroll on mobile */}
      <div className="-mx-4 px-4 sm:mx-0 sm:px-0 mb-4 overflow-x-auto sm:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div
          className="flex gap-2 sm:flex-wrap min-w-max sm:min-w-0"
          role="tablist"
          aria-label="Kategori promo"
        >
          <button
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => handleCategoryChange('all')}
            className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] font-medium press-scale transition-all ${
              activeCategory === 'all'
                ? 'bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 shadow-beautiful-sm'
                : 'bg-white/80 dark:bg-neutral-900/70 border border-neutral-200/70 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:border-neutral-300 dark:hover:border-neutral-700'
            }`}
          >
            Semua
            <span className="opacity-60">{categoryCounts.all}</span>
          </button>
          {promoCategoryOptions.map((cat) =>
            categoryCounts[cat] > 0 ? (
              <button
                key={cat}
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => handleCategoryChange(cat)}
                className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] font-medium press-scale transition-all ${
                  activeCategory === cat
                    ? 'bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 shadow-beautiful-sm'
                    : 'bg-white/80 dark:bg-neutral-900/70 border border-neutral-200/70 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:border-neutral-300 dark:hover:border-neutral-700'
                }`}
              >
                <CategoryIcon category={cat} className="w-3.5 h-3.5" />
                {cat}
                <span className="opacity-60">{categoryCounts[cat]}</span>
              </button>
            ) : null,
          )}
        </div>
      </div>

      {/* Tag filters */}
      <div className="flex flex-wrap gap-1.5 mb-6 items-center">
        <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-500 mr-1">
          Filter
        </span>
        {promoTagOptions.map((tag) => (
          <button
            key={tag}
            onClick={() => toggleTag(tag)}
            className={`rounded-full px-2.5 py-1 text-[10px] uppercase tracking-[0.15em] font-medium press-scale transition-all ${
              activeTags.has(tag)
                ? tagColors[tag] + ' ring-1 ring-current/20'
                : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-400 dark:text-neutral-500 hover:text-neutral-600 dark:hover:text-neutral-300'
            }`}
            aria-pressed={activeTags.has(tag)}
            aria-label={`Filter ${tagLabels[tag]}`}
          >
            {tagLabels[tag]}
          </button>
        ))}
        {hasActiveFilter && (
          <button
            onClick={resetAll}
            className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.15em] text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors ml-1"
            aria-label="Reset semua filter"
          >
            <svg
              className="w-3 h-3"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
            Reset
          </button>
        )}
      </div>

      {/* Results */}
      <div key={animKey} ref={contentRef}>
        <p className="text-xs text-neutral-400 dark:text-neutral-500 mb-4">
          Menampilkan{' '}
          <span className="font-semibold text-neutral-600 dark:text-neutral-300">
            {filtered.length}
          </span>{' '}
          dari {entries.length} promo
          {activeCategory !== 'all' && (
            <>
              {' '}
              di{' '}
              <span className="font-semibold text-neutral-600 dark:text-neutral-300">
                {activeCategory}
              </span>
            </>
          )}
        </p>

        {filtered.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {filtered.map((entry) => (
              <PromoCard key={entry.id} entry={entry} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50 p-10 text-center">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-400 dark:text-neutral-500 mb-3" aria-hidden="true">
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.75}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.3-4.3" />
                <path d="m9 9 4 4" />
                <path d="m13 9-4 4" />
              </svg>
            </span>
            <p className="text-sm font-medium text-neutral-600 dark:text-neutral-300 mb-1">
              Tidak ada promo yang cocok
            </p>
            <p className="text-xs text-neutral-400 dark:text-neutral-500 mb-4">
              Coba ubah filter atau kata kunci pencarian.
            </p>
            <button
              onClick={resetAll}
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] font-medium text-neutral-600 dark:text-neutral-300 hover:border-neutral-300 dark:hover:border-neutral-600 press-scale transition-all"
            >
              Reset filter
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
