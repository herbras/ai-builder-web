import {
  ArrowDown,
  CalendarDots,
  Check,
  Copy,
  FilmSlate,
  MagnifyingGlass,
  Scissors,
  Sparkle,
  SquaresFour,
  TrendUp,
  VideoCamera,
  type IconProps,
} from '@phosphor-icons/react'
import { useMemo, useState, type ComponentType } from 'react'
import {
  TOOLING_CATEGORIES,
  TOOLING_SPECS,
  type ToolingCategory,
  type ToolingSpec,
} from '../../data/tooling-specs'

const ICONS: Record<string, ComponentType<IconProps>> = {
  'faceless-explainer': FilmSlate,
  'short-video': VideoCamera,
  'talking-head-recut': Scissors,
  'weekly-calendar': CalendarDots,
  'repurpose-engine': SquaresFour,
  'content-review': TrendUp,
}

const ACCENTS: Record<ToolingSpec['accent'], { wash: string; ink: string; glow: string }> = {
  mint: { wash: 'bg-emerald-300/10', ink: 'text-emerald-300', glow: 'from-emerald-300/25' },
  violet: { wash: 'bg-violet-300/10', ink: 'text-violet-300', glow: 'from-violet-300/25' },
  coral: { wash: 'bg-orange-300/10', ink: 'text-orange-300', glow: 'from-orange-300/25' },
  sky: { wash: 'bg-sky-300/10', ink: 'text-sky-300', glow: 'from-sky-300/25' },
  lemon: { wash: 'bg-yellow-300/10', ink: 'text-yellow-200', glow: 'from-yellow-300/25' },
  rose: { wash: 'bg-rose-300/10', ink: 'text-rose-300', glow: 'from-rose-300/25' },
}

function SpecArt({ spec, large = false }: { spec: ToolingSpec; large?: boolean }) {
  const Icon = ICONS[spec.id] ?? Sparkle
  const accent = ACCENTS[spec.accent]
  return (
    <span
      className={`relative flex shrink-0 items-center justify-center overflow-hidden ${large ? 'h-24 w-full rounded-[24px]' : 'size-12 rounded-[16px]'} ${accent.wash}`}
      aria-hidden="true"
    >
      <span className={`absolute inset-0 bg-gradient-to-br ${accent.glow} via-transparent to-transparent`} />
      <span className="absolute -right-3 -top-4 size-12 rounded-full border border-white/10" />
      <span className="absolute -bottom-4 -left-3 size-10 rotate-12 rounded-[10px] border border-white/10" />
      <Icon className={`relative ${accent.ink}`} size={large ? 39 : 24} weight="duotone" />
    </span>
  )
}

function copyText(text: string) {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text)
  const area = document.createElement('textarea')
  area.value = text
  area.style.position = 'fixed'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()
  document.execCommand('copy')
  area.remove()
  return Promise.resolve()
}

export default function ToolingSpecLibrary() {
  const [category, setCategory] = useState<ToolingCategory>('video')
  const [selectedId, setSelectedId] = useState('faceless-explainer')
  const [copied, setCopied] = useState(false)
  const specs = useMemo(() => TOOLING_SPECS.filter((item) => item.category === category), [category])
  const selected = TOOLING_SPECS.find((item) => item.id === selectedId && item.category === category) ?? specs[0]
  const categoryInfo = TOOLING_CATEGORIES.find((item) => item.id === category)!

  const chooseCategory = (next: ToolingCategory) => {
    setCategory(next)
    setSelectedId(TOOLING_SPECS.find((item) => item.category === next)!.id)
    setCopied(false)
  }

  const handleCopy = async () => {
    await copyText(selected.spec)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div>
      <div className="border-y border-white/[0.09] bg-white/[0.025]">
        <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 py-2 sm:px-6 lg:px-8">
          {TOOLING_CATEGORIES.map((item) => {
            const active = category === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => chooseCategory(item.id)}
                className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand-300/70 ${active ? 'bg-neutral-50 text-neutral-950' : 'text-neutral-400 hover:bg-white/[0.06] hover:text-neutral-100'}`}
              >
                {item.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mb-7 max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand-300">{categoryInfo.eyebrow}</p>
          <p className="mt-2 text-base leading-relaxed text-neutral-400">{categoryInfo.description}</p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(250px,0.72fr)_minmax(0,1.65fr)] lg:gap-12">
          <nav aria-label={`Daftar ${categoryInfo.label}`}>
            <p className="mb-3 text-xs font-medium text-neutral-500">Pilih pekerjaanmu · {specs.length} spec</p>
            <div className="border-t border-white/[0.09]">
              {specs.map((spec, index) => {
                const active = spec.id === selected.id
                return (
                  <button
                    key={spec.id}
                    type="button"
                    onClick={() => { setSelectedId(spec.id); setCopied(false) }}
                    aria-pressed={active}
                    className={`group flex w-full items-center gap-3 border-b border-white/[0.09] py-4 text-left outline-none transition-colors focus-visible:bg-white/[0.05] ${active ? 'text-neutral-50' : 'text-neutral-400 hover:text-neutral-100'}`}
                  >
                    <SpecArt spec={spec} />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold leading-snug">{spec.title}</span>
                      <span className="mt-1 block truncate text-xs text-neutral-500">{spec.bestFor}</span>
                    </span>
                    <span className={`font-mono text-[10px] ${active ? ACCENTS[spec.accent].ink : 'text-neutral-600'}`}>
                      0{index + 1}
                    </span>
                  </button>
                )
              })}
            </div>
          </nav>

          <section aria-labelledby="selected-spec-title" className="overflow-hidden rounded-[28px] border border-white/[0.11] bg-[oklch(0.17_0.008_60)] shadow-[0_24px_80px_rgba(0,0,0,0.3)]">
            <div className="grid gap-5 border-b border-white/[0.09] p-4 sm:grid-cols-[9.5rem_1fr] sm:p-6">
              <SpecArt spec={selected} large />
              <div className="self-center">
                <div className="mb-2 flex flex-wrap gap-2 text-[11px] font-medium text-neutral-400">
                  <span className="rounded-full bg-white/[0.06] px-2.5 py-1">{selected.duration}</span>
                  <span className="rounded-full bg-white/[0.06] px-2.5 py-1">{selected.bestFor}</span>
                </div>
                <h2 id="selected-spec-title" className="text-xl font-semibold tracking-[-0.025em] text-neutral-50 sm:text-2xl">{selected.shortTitle}</h2>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">{selected.description}</p>
              </div>
            </div>

            <div className="flex items-center justify-between border-b border-white/[0.09] px-4 py-3 sm:px-6">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-neutral-500">
                <MagnifyingGlass size={15} /> Ganti semua teks di dalam [KURUNG]
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className={`inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-xs font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand-300/70 ${copied ? 'bg-brand-400 text-neutral-950' : 'bg-neutral-50 text-neutral-950 hover:bg-neutral-200'}`}
              >
                {copied ? <Check size={16} weight="bold" /> : <Copy size={16} />}
                {copied ? 'Sudah disalin' : 'Salin spec'}
              </button>
            </div>

            <pre className="max-h-[62dvh] overflow-auto whitespace-pre-wrap rounded-none border-0 bg-transparent p-5 pb-28 text-[12px] leading-[1.75] text-neutral-300 sm:p-6 sm:pb-28 sm:text-[13px] lg:pb-6">
              {selected.spec}
            </pre>
          </section>
        </div>

        <div className="mt-10 flex items-start gap-3 border-t border-white/[0.09] pt-6 text-sm text-neutral-400">
          <ArrowDown className="mt-0.5 shrink-0 text-brand-300" size={18} />
          <p><strong className="font-semibold text-neutral-200">Cara pakainya gampang:</strong> pilih spec, salin, ganti bagian dalam kurung, lalu kirim ke AI yang biasa kamu pakai. Tidak perlu akun dan tidak ada paywall.</p>
        </div>
      </div>
    </div>
  )
}
