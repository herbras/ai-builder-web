import { useState } from 'react';

interface FramingExample {
  id: string;
  genre: string;
  idea: string;
  bad: { sisiSini: string; sisiSana: string };
  good: { sisiSini: string; sisiSana: string };
  why: string;
}

const examples: FramingExample[] = [
  {
    id: 'saas',
    genre: 'SaaS',
    idea: 'App Keuangan Pribadi',
    bad: {
      sisiSini: 'Saya mau bikin app keuangan',
      sisiSana: 'App keuangan saya jadi',
    },
    good: {
      sisiSini: 'Freelancer Indonesia harus buka 3 app (bank, e-wallet, spreadsheet) tiap malam untuk rekap pengeluaran. Sering lupa, akhirnya nggak tahu berapa sisa uang yang aman buat dipakai.',
      sisiSana: 'Freelancer buka 1 app, semua transaksi otomatis masuk. Dalam 10 detik tahu: bulan ini sudah keluar berapa, sisa aman berapa, dan invoice mana yang belum dibayar.',
    },
    why: 'Framing yang bagus menyebut SIAPA yang punya masalah, APA pain-nya yang spesifik, dan outcome yang terukur (10 detik, bukan "mudah").',
  },
  {
    id: 'game',
    genre: 'Game',
    idea: 'Game Quiz Islami untuk Anak',
    bad: {
      sisiSini: 'Anak-anak butuh belajar agama',
      sisiSana: 'Ada game quiz Islam',
    },
    good: {
      sisiSini: 'Orang tua kesulitan bikin anak umur 7-12 tertarik belajar sirah Nabi dan doa harian. Buku terlalu membosankan, YouTube terlalu banyak distraction. Anak lebih milih main game.',
      sisiSana: 'Anak MINTA main quiz Islami setiap hari karena ada streak reward dan cerita interaktif. Orang tua bisa lihat progress: anak sudah hafal 15 doa minggu ini.',
    },
    why: 'Target user-nya BUKAN anak, tapi ORANG TUA. Outcome-nya bukan "anak belajar" tapi "anak MINTA belajar" + progress yang visible buat orang tua.',
  },
  {
    id: 'community',
    genre: 'Marketplace',
    idea: 'Platform Barista Freelance',
    bad: {
      sisiSini: 'Kafe butuh barista, barista butuh kerja',
      sisiSana: 'Platform penghubung barista dan kafe',
    },
    good: {
      sisiSini: 'Kafe kecil di Jakarta sering kehilangan barista dadakan (sakit, resign). Harus tutup 1 shift atau owner turun tangan. Cari pengganti via Instagram/WA makan waktu 2-3 hari. Revenue hilang Rp 500K-1M per shift yang tutup.',
      sisiSana: 'Owner kafe buka app, post shift kosong, dalam 2 jam dapat barista freelance yang sudah terverifikasi skill-nya. Rating dan review dari kafe sebelumnya langsung kelihatan.',
    },
    why: 'Framing menjelaskan KERUGIAN nyata (Rp 500K-1M per shift) dan waktu spesifik (2-3 hari → 2 jam). Bukan cuma "butuh" tapi "kehilangan apa kalau nggak solved".',
  },
  {
    id: 'creative',
    genre: 'Creative Tool',
    idea: 'AI Pembuat Undangan Digital',
    bad: {
      sisiSini: 'Orang butuh undangan digital',
      sisiSana: 'Bisa bikin undangan digital pakai AI',
    },
    good: {
      sisiSini: 'Pasangan yang mau nikah harus bayar Rp 500K-2M untuk undangan digital di Canva freelancer. Proses revisi makan waktu 1-2 minggu. Yang gratisan terlihat generik dan nggak personal.',
      sisiSana: 'Pasangan upload 3 foto, pilih tema, tulis detail acara. Dalam 30 detik, dapat undangan digital yang personal dan premium. Revisi unlimited, tinggal ketik "ubah warnanya jadi sage green".',
    },
    why: 'Pain point-nya punya 3 dimensi: MAHAL (Rp 500K-2M), LAMA (1-2 minggu), dan GENERIK. Outcome menyentuh ketiganya: murah, cepat (30 detik), personal.',
  },
  {
    id: 'niche',
    genre: 'Niche B2B',
    idea: 'Dashboard Monitoring Kolam Lele',
    bad: {
      sisiSini: 'Peternak lele perlu monitoring',
      sisiSana: 'Ada dashboard monitoring kolam',
    },
    good: {
      sisiSini: 'Peternak lele dengan 5+ kolam harus cek pH air, suhu, dan pakan manual setiap 4 jam — termasuk subuh jam 3. Kalau telat detect pH drop, 1 kolam bisa mati semua dalam 6 jam. Kerugian Rp 5-15 juta per kolam.',
      sisiSana: 'Sensor IoT kirim data ke dashboard. HP peternak bunyi alarm otomatis kalau pH turun di bawah 6.5. Nggak perlu bangun subuh — cukup cek kalau ada notifikasi. Kematian ikan turun 80%.',
    },
    why: 'Framing B2B/niche yang bagus menyebut ANGKA KERUGIAN (Rp 5-15 juta), FREKUENSI masalah (tiap 4 jam), dan RISIKO kalau nggak di-solve (mati semua dalam 6 jam).',
  },
];

export default function FramingExamples() {
  const [activeId, setActiveId] = useState(examples[0].id);
  const active = examples.find((e) => e.id === activeId)!;

  return (
    <div className="my-10 space-y-5">
      {/* Genre tabs */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Contoh framing per genre">
        {examples.map((ex) => (
          <button
            key={ex.id}
            role="tab"
            aria-selected={activeId === ex.id}
            aria-controls={`tabpanel-framing-${ex.id}`}
            id={`tab-framing-${ex.id}`}
            onClick={() => setActiveId(ex.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
              activeId === ex.id
                ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700'
            }`}
          >
            {ex.genre}
          </button>
        ))}
      </div>

      {/* Active example */}
      <div
        role="tabpanel"
        id={`tabpanel-framing-${active.id}`}
        aria-labelledby={`tab-framing-${active.id}`}
        className="space-y-5"
      >
        {/* Idea title */}
        <p className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
          Ide: {active.idea}
        </p>

        {/* Bad framing */}
        <div className="rounded-2xl border-2 border-red-200 dark:border-red-900/50 p-6 space-y-4">
          <p className="text-sm font-semibold text-red-600 dark:text-red-400">
            Framing yang kurang tajam
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-1">Sisi Sini</p>
              <p className="text-base text-neutral-500 dark:text-neutral-400 leading-relaxed italic">
                &ldquo;{active.bad.sisiSini}&rdquo;
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-1">Sisi Sana</p>
              <p className="text-base text-neutral-500 dark:text-neutral-400 leading-relaxed italic">
                &ldquo;{active.bad.sisiSana}&rdquo;
              </p>
            </div>
          </div>
        </div>

        {/* Good framing */}
        <div className="rounded-2xl border-2 border-emerald-200 dark:border-emerald-900/50 p-6 space-y-4">
          <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
            Framing yang tajam
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-1">Sisi Sini</p>
              <p className="text-base text-neutral-800 dark:text-neutral-200 leading-relaxed">
                {active.good.sisiSini}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-1">Sisi Sana</p>
              <p className="text-base text-neutral-800 dark:text-neutral-200 leading-relaxed">
                {active.good.sisiSana}
              </p>
            </div>
          </div>
        </div>

        {/* Why */}
        <div className="rounded-2xl bg-neutral-100 dark:bg-neutral-800 p-6">
          <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-2">Kenapa framing ini lebih baik?</p>
          <p className="text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">{active.why}</p>
        </div>
      </div>
    </div>
  );
}
