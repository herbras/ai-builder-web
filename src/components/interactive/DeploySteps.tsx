import { useState } from 'react';

interface Step {
  number: number;
  title: string;
  description: string;
  commands?: string[];
  note?: string;
  where: string;
}

const steps: Step[] = [
  {
    number: 1,
    title: 'Buat project baru',
    description: 'Buka terminal, ketik perintah ini satu per satu:',
    commands: [
      'npm create vite@latest my-app -- --template react',
      'cd my-app',
      'npm install',
    ],
    note: 'Ganti "my-app" dengan nama project kamu. Huruf kecil, tanpa spasi.',
    where: 'Di terminal',
  },
  {
    number: 2,
    title: 'Coba jalankan',
    description: 'Pastikan project berjalan dengan benar:',
    commands: ['npm run dev'],
    note: 'Buka http://localhost:5173 di browser. Kalau lihat halaman Vite + React, sukses!',
    where: 'Di terminal',
  },
  {
    number: 3,
    title: 'Edit halaman utama',
    description: 'Buka file src/App.jsx di VS Code. Hapus semua isinya, ganti dengan template dari section di atas. Lalu ganti 3 placeholder:',
    commands: [
      'code .',
    ],
    note: 'Belum perlu bagus. Cukup tulis teks dulu. Nanti kita bikinin bagus pakai AI.',
    where: 'Di VS Code',
  },
  {
    number: 4,
    title: 'Push ke GitHub',
    description: 'Buat repository baru di github.com/new, lalu jalankan:',
    commands: [
      'git init',
      'git add .',
      'git commit -m "first deploy"',
      'git branch -M main',
      'git remote add origin https://github.com/USERNAME/my-app.git',
      'git push -u origin main',
    ],
    note: 'Ganti USERNAME dengan username GitHub kamu. Kalau diminta login, pakai Personal Access Token.',
    where: 'Di terminal + browser',
  },
  {
    number: 5,
    title: 'Deploy ke Cloudflare Pages',
    description: 'Buka dashboard.cloudflare.com, lalu ikuti langkah ini:',
    commands: [
      '1. Klik Workers & Pages → Create',
      '2. Pilih Pages → Connect to Git',
      '3. Pilih repository "my-app"',
      '4. Build settings:',
      '   Framework preset: Vite',
      '   Build command: npm run build',
      '   Build output: dist',
      '5. Klik Save and Deploy',
    ],
    note: 'Tunggu 1-2 menit. Setelah selesai, kamu dapat URL seperti my-app-xxx.pages.dev — ini sudah LIVE!',
    where: 'Di browser',
  },
  {
    number: 6,
    title: 'Selesai! Share URL kamu',
    description: 'Buka URL yang kamu dapat dari Cloudflare Pages. Sekarang setiap kali kamu push ke GitHub, website otomatis update.',
    note: 'Share URL kamu ke grup. Kamu baru saja deploy website pertama kamu ke internet!',
    where: 'Di browser',
  },
];

export default function DeploySteps() {
  const [completed, setCompleted] = useState<Set<number>>(new Set());
  const [copied, setCopied] = useState<number | null>(null);

  const toggleStep = (num: number) => {
    setCompleted((prev) => {
      const next = new Set(prev);
      if (next.has(num)) next.delete(num);
      else next.add(num);
      return next;
    });
  };

  const copyCommands = (stepNum: number, commands: string[]) => {
    const text = commands
      .filter((c) => !c.match(/^\d+\./)) // skip numbered instructions
      .filter((c) => !c.startsWith('   ')) // skip indented sub-items
      .join('\n');
    navigator.clipboard.writeText(text);
    setCopied(stepNum);
    setTimeout(() => setCopied(null), 2000);
  };

  const progress = (completed.size / steps.length) * 100;

  return (
    <div className="my-10 space-y-6">
      {/* Progress */}
      <div className="flex items-center gap-4">
        <div
          className="flex-1 h-2 rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden"
          role="progressbar"
          aria-valuenow={completed.size}
          aria-valuemin={0}
          aria-valuemax={steps.length}
          aria-label={`Deploy progress: ${completed.size} dari ${steps.length} langkah selesai`}
        >
          <div
            className="h-full bg-neutral-900 dark:bg-neutral-100 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-sm font-medium text-neutral-600 dark:text-neutral-300 tabular-nums whitespace-nowrap">
          {completed.size} / {steps.length}
        </span>
      </div>

      {/* Steps */}
      <div className="space-y-4">
        {steps.map((step) => {
          const isDone = completed.has(step.number);
          return (
            <div
              key={step.number}
              className={`rounded-2xl border-2 transition-colors ${
                isDone
                  ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/20'
                  : 'border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900'
              }`}
            >
              {/* Header — clickable to toggle */}
              <button
                onClick={() => toggleStep(step.number)}
                aria-pressed={isDone}
                aria-label={`Step ${step.number}: ${step.title}${isDone ? ' — selesai' : ''}`}
                className="w-full flex items-start gap-4 px-6 py-5 text-left"
              >
                {/* Checkbox circle */}
                <span
                  aria-hidden="true"
                  className={`shrink-0 mt-0.5 w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                    isDone
                      ? 'bg-emerald-500 text-white'
                      : 'bg-neutral-200 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300'
                  }`}
                >
                  {isDone ? '\u2713' : step.number}
                </span>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <p className={`text-base font-semibold ${
                      isDone
                        ? 'line-through text-neutral-400 dark:text-neutral-500'
                        : 'text-neutral-900 dark:text-neutral-100'
                    }`}>
                      {step.title}
                      {isDone && <span className="sr-only"> (selesai)</span>}
                    </p>
                    <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800 rounded-full px-2.5 py-0.5">
                      {step.where}
                    </span>
                  </div>
                  <p className="text-base text-neutral-600 dark:text-neutral-300 leading-relaxed mt-1">
                    {step.description}
                  </p>
                </div>
              </button>

              {/* Commands */}
              {step.commands && (
                <div className="px-6 pb-5 pl-[4.25rem]">
                  <div className="relative rounded-xl bg-neutral-900 dark:bg-neutral-800 p-5">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        copyCommands(step.number, step.commands!);
                      }}
                      aria-label={`Copy commands untuk step ${step.number}: ${step.title}`}
                      className="absolute top-3 right-3 rounded-lg bg-white/10 hover:bg-white/20 px-3 py-2 text-sm text-neutral-400 hover:text-white transition-colors"
                    >
                      {copied === step.number ? 'Tersalin!' : 'Salin'}
                    </button>
                    <div className="space-y-1 pr-16">
                      {step.commands.map((cmd, i) => (
                        <p
                          key={i}
                          className={
                            cmd.match(/^\d+\./) || cmd.startsWith('   ')
                              ? 'text-sm text-neutral-400 leading-relaxed'
                              : 'text-sm text-emerald-300 font-mono leading-relaxed'
                          }
                        >
                          {cmd}
                        </p>
                      ))}
                    </div>
                  </div>
                  {step.note && (
                    <p className="mt-3 text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                      {step.note}
                    </p>
                  )}
                </div>
              )}

              {/* Note when no commands */}
              {!step.commands && step.note && (
                <div className="px-6 pb-5 pl-[4.25rem]">
                  <p className="text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    {step.note}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Completion */}
      {completed.size === steps.length && (
        <div className="rounded-2xl bg-neutral-900 dark:bg-neutral-800 p-8 text-center" role="status">
          <p className="text-2xl font-bold text-white mb-2">Website kamu LIVE!</p>
          <p className="text-base text-neutral-300 leading-relaxed">
            Dari nol sampai deployed. Sekarang setiap git push = website auto-update.
          </p>
        </div>
      )}
    </div>
  );
}
