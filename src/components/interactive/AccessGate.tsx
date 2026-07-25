'use client';

import { useState, useEffect } from 'react';

const ACCESS_CODE = 'BelajarAI';
const STORAGE_KEY = 'ai-builder-unlocked';

export default function AccessGate() {
  const [locked, setLocked] = useState(false);
  const [input, setInput] = useState('');
  const [shake, setShake] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY) !== 'true') {
      setLocked(true);
      // Easter egg buat yang buka DevTools
      console.log(
        '%cCieee, lagi ngintip ya? %c\n\nEh btw, selamat mempelajari ini yah! Semoga bermanfaat.\n\nNih teka-teki buat kamu:\n"Gabungkan apa yang sedang kamu lakukan sekarang\ndengan apa yang kamu pelajari di bootcamp ini."\n\nCase nggak penting. Tanpa spasi.',
        'font-size:16px;font-weight:bold;',
        'font-size:13px;line-height:1.8;',
      );
    } else {
      document.documentElement.removeAttribute('data-locked');
    }
  }, []);

  if (!locked) return null;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (input.trim().toLowerCase() === ACCESS_CODE.toLowerCase()) {
      localStorage.setItem(STORAGE_KEY, 'true');
      document.documentElement.removeAttribute('data-locked');
      setLocked(false);
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 600);
      setInput('');
    }
  }

  return (
    <div className="fixed inset-0 z-[9999] bg-white dark:bg-neutral-950 flex items-center justify-center p-6">
      <div className="w-full max-w-sm text-center">
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-neutral-100 dark:bg-neutral-800 mb-6">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-neutral-400">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
          <h1 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100 tracking-tight mb-2">
            Masukkan Kode Akses
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
            Materi ini eksklusif untuk peserta bootcamp.
            <br />Masukkan kode yang kamu dapat dari mentor.
          </p>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ketik kode akses..."
              autoFocus
              className={`w-full rounded-xl border bg-neutral-50 dark:bg-neutral-900 px-4 py-3.5 text-center text-lg font-mono tracking-widest text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-300 dark:placeholder:text-neutral-600 outline-none transition-all ${
                shake
                  ? 'border-red-400 animate-[shake_0.5s_ease-in-out]'
                  : 'border-neutral-200 dark:border-neutral-700 focus:border-neutral-900 dark:focus:border-neutral-300'
              }`}
              aria-label="Kode akses"
            />
            {shake && (
              <p className="mt-2 text-sm text-red-500">Kode salah. Coba lagi.</p>
            )}
          </div>
          <button
            type="submit"
            disabled={!input.trim()}
            className="w-full rounded-xl bg-neutral-900 dark:bg-neutral-100 px-4 py-3.5 text-sm font-semibold text-white dark:text-neutral-900 transition-opacity hover:opacity-90 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Masuk
          </button>
        </form>

        <p className="mt-6 text-xs text-neutral-400 dark:text-neutral-500">
          Belum punya kode? Hubungi mentor kamu.
        </p>
      </div>
    </div>
  );
}
