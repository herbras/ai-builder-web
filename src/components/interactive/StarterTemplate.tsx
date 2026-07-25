import { useState } from 'react';

const template = `import { useState } from 'react'

function App() {
  const [nama] = useState('NAMA_PRODUK_KAMU')

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'system-ui, sans-serif',
      background: '#fafafa',
      padding: '2rem',
    }}>
      <div style={{
        maxWidth: '600px',
        textAlign: 'center',
      }}>
        {/* Ganti dengan nama produk kamu */}
        <h1 style={{
          fontSize: '2.5rem',
          fontWeight: 700,
          color: '#171717',
          marginBottom: '1rem',
          letterSpacing: '-0.02em',
        }}>
          {nama}
        </h1>

        {/* Sisi Sini: masalah yang kamu solve */}
        <p style={{
          fontSize: '1.1rem',
          color: '#737373',
          lineHeight: 1.7,
          marginBottom: '2rem',
        }}>
          TULIS_MASALAH_YANG_KAMU_SOLVE_DI_SINI
        </p>

        {/* Sisi Sana: outcome yang dijanjikan */}
        <div style={{
          background: '#171717',
          color: '#fafafa',
          padding: '1.5rem 2rem',
          borderRadius: '1rem',
          fontSize: '1rem',
          lineHeight: 1.7,
        }}>
          TULIS_OUTCOME_YANG_KAMU_JANJIKAN_DI_SINI
        </div>

        {/* CTA */}
        <button style={{
          marginTop: '2rem',
          background: '#171717',
          color: 'white',
          border: 'none',
          padding: '0.75rem 2rem',
          borderRadius: '9999px',
          fontSize: '0.9rem',
          fontWeight: 600,
          cursor: 'pointer',
        }}>
          Mulai Sekarang
        </button>

        <p style={{
          marginTop: '3rem',
          fontSize: '0.75rem',
          color: '#a3a3a3',
        }}>
          Dibangun di AI Builder Bootcamp — W1 First Deploy
        </p>
      </div>
    </div>
  )
}

export default App`;

export default function StarterTemplate() {
  const [copied, setCopied] = useState(false);
  const [showPreview, setShowPreview] = useState(true);

  const handleCopy = () => {
    navigator.clipboard.writeText(template);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-10 space-y-5">
      <div className="rounded-2xl border-2 border-neutral-200 dark:border-neutral-700 overflow-hidden bg-white dark:bg-neutral-900">
        {/* Toolbar */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-400" aria-hidden="true" />
            <span className="w-3 h-3 rounded-full bg-yellow-400" aria-hidden="true" />
            <span className="w-3 h-3 rounded-full bg-green-400" aria-hidden="true" />
            <span className="ml-3 text-sm font-medium text-neutral-500 dark:text-neutral-400">src/App.jsx</span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="rounded-lg bg-neutral-200 dark:bg-neutral-700 px-3 py-1.5 text-sm font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-300 dark:hover:bg-neutral-600 transition-colors"
            >
              {showPreview ? 'Lihat Code' : 'Lihat Preview'}
            </button>
            <button
              onClick={handleCopy}
              className="rounded-lg bg-neutral-900 dark:bg-neutral-100 px-4 py-1.5 text-sm font-medium text-white dark:text-neutral-900 hover:bg-neutral-700 dark:hover:bg-neutral-300 transition-colors"
            >
              {copied ? 'Tersalin!' : 'Copy Code'}
            </button>
          </div>
        </div>

        {showPreview ? (
          /* Preview */
          <div className="px-8 py-12 bg-neutral-50 dark:bg-neutral-900 flex items-center justify-center min-h-[360px]">
            <div className="text-center max-w-lg">
              <h2 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100 mb-4 tracking-tight">
                NAMA_PRODUK_KAMU
              </h2>
              <p className="text-lg text-neutral-500 dark:text-neutral-400 leading-relaxed mb-6">
                TULIS_MASALAH_YANG_KAMU_SOLVE_DI_SINI
              </p>
              <div className="bg-neutral-900 dark:bg-neutral-800 text-neutral-100 px-6 py-5 rounded-2xl text-base leading-relaxed mb-6">
                TULIS_OUTCOME_YANG_KAMU_JANJIKAN_DI_SINI
              </div>
              <span className="inline-block bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 px-6 py-2.5 rounded-full text-sm font-semibold">
                Mulai Sekarang
              </span>
              <p className="mt-10 text-xs text-neutral-400 dark:text-neutral-500">
                Dibangun di AI Builder Bootcamp — W1 First Deploy
              </p>
            </div>
          </div>
        ) : (
          /* Code */
          <div
            className="p-5 bg-neutral-900 dark:bg-neutral-950 overflow-x-auto max-h-[500px] overflow-y-auto"
            tabIndex={0}
            role="region"
            aria-label="Source code App.jsx"
          >
            <pre className="text-sm leading-7 border-none bg-transparent p-0 m-0">
              <code className="text-neutral-300 bg-transparent">{template}</code>
            </pre>
          </div>
        )}
      </div>

      {/* Instructions */}
      <div className="rounded-2xl bg-neutral-100 dark:bg-neutral-800 p-6">
        <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-3">Cara pakai</p>
        <ol className="space-y-2 text-base text-neutral-700 dark:text-neutral-300 leading-relaxed list-none">
          <li className="flex gap-3">
            <span className="shrink-0 w-6 h-6 rounded-full bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 flex items-center justify-center text-xs font-bold" aria-hidden="true">1</span>
            <span>Klik <strong>Copy Code</strong> di atas</span>
          </li>
          <li className="flex gap-3">
            <span className="shrink-0 w-6 h-6 rounded-full bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 flex items-center justify-center text-xs font-bold" aria-hidden="true">2</span>
            <span>Buka file <code className="bg-neutral-200 dark:bg-neutral-700 px-1.5 py-0.5 rounded text-sm">src/App.jsx</code> di VS Code</span>
          </li>
          <li className="flex gap-3">
            <span className="shrink-0 w-6 h-6 rounded-full bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 flex items-center justify-center text-xs font-bold" aria-hidden="true">3</span>
            <span>Hapus semua isinya, paste code yang sudah di-copy</span>
          </li>
          <li className="flex gap-3">
            <span className="shrink-0 w-6 h-6 rounded-full bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 flex items-center justify-center text-xs font-bold" aria-hidden="true">4</span>
            <span>Ganti 3 placeholder: nama produk, masalah, dan outcome</span>
          </li>
          <li className="flex gap-3">
            <span className="shrink-0 w-6 h-6 rounded-full bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 flex items-center justify-center text-xs font-bold" aria-hidden="true">5</span>
            <span>Save, lihat hasilnya di browser</span>
          </li>
        </ol>
      </div>
    </div>
  );
}
