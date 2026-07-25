import { useState } from 'react';

interface PromptPair {
  id: string;
  label: string;
  scenario: string;
  generic: { prompt: string; output: string };
  contextual: { prompt: string; context: string; output: string };
}

const pairs: PromptPair[] = [
  {
    id: 'landing',
    label: 'Landing Page',
    scenario: 'Kamu mau bikin landing page untuk produk SaaS',
    generic: {
      prompt: 'Buatkan landing page untuk produk SaaS saya.',
      output: 'AI menghasilkan halaman generik: hero section standar, lorem ipsum, warna biru default, fitur placeholder. Hasilnya bisa untuk produk apapun — artinya nggak unik untuk produk KAMU.',
    },
    contextual: {
      context: 'Kamu adalah web designer expert. Brand: warna sage green (#8B9E7C), tone casual-profesional, audience freelancer Indonesia umur 25-35.',
      prompt: 'Buatkan landing page untuk "KasKu" — app tracking keuangan freelancer Indonesia. Hero section fokus ke pain point: freelancer harus buka 3 app buat rekap pengeluaran. CTA: "Coba Gratis 14 Hari". Testimonial dari freelancer desain grafis dan content writer. Pricing: freemium (gratis sampai 50 transaksi/bulan).',
      output: 'AI menghasilkan halaman yang SPESIFIK: hero dengan headline relatable untuk freelancer Indonesia, warna sage green sesuai brand, copy dalam bahasa yang casual tapi profesional, testimonial yang believable, pricing yang jelas. Hasilnya nggak bisa dipakai untuk produk lain — ini MILIK produk kamu.',
    },
  },
  {
    id: 'email',
    label: 'Email Copy',
    scenario: 'Kamu mau bikin email marketing untuk launch produk',
    generic: {
      prompt: 'Tulis email marketing untuk launch produk baru.',
      output: 'AI menghasilkan email template: "Dear Customer, We are excited to announce..." — formal, impersonal, seperti email spam yang langsung di-delete. Nggak ada urgensi, nggak ada personal touch.',
    },
    contextual: {
      context: 'Kamu adalah email copywriter. Tone: kayak ngobrol sama teman yang lebih tau soal teknologi. Audience: pemilik kafe kecil di Indonesia yang nggak tech-savvy.',
      prompt: 'Tulis email launch untuk "ShiftKu" — app cari barista freelance pengganti dadakan. Kirim ke 200 pemilik kafe di waitlist. Ceritakan: kemarin ada owner yang kehilangan barista 2 jam sebelum buka, pakai ShiftKu, dapat pengganti dalam 45 menit. Tone: santai, empati, nggak salesy. CTA: "Coba Sekarang — Gratis Bulan Pertama".',
      output: 'AI menghasilkan email yang dibuka dengan "Pernah nggak, barista kamu tiba-tiba nggak masuk 2 jam sebelum buka? Panik, kan?" — langsung relatable. Story-driven, bukan feature-driven. CTA jelas dan low-risk. Open rate jauh lebih tinggi.',
    },
  },
  {
    id: 'chatbot',
    label: 'AI Feature',
    scenario: 'Kamu mau integrasi chatbot AI di produk kamu',
    generic: {
      prompt: 'Buatkan chatbot AI untuk website saya.',
      output: 'AI menghasilkan chatbot generic: "Halo! Saya asisten virtual. Ada yang bisa saya bantu?" — bisa jawab apapun tapi nggak tau apa-apa soal produk kamu. Jawabannya sering miss, user frustrated.',
    },
    contextual: {
      context: 'Kamu adalah UX writer dan customer support specialist. Produk: toko online hijab 500 SKU. Audience: wanita 20-35, sering tanya soal bahan, ukuran, dan styling.',
      prompt: 'Buatkan system prompt untuk chatbot toko hijab "Sarbeh". Chatbot harus bisa: (1) recommend hijab berdasarkan acara, (2) jelaskan perbedaan bahan voal, jersey, diamond, (3) suggest styling per bentuk wajah. Tone: kayak kakak yang paham fashion hijab. Kalau nggak tau, bilang "Aku tanya tim dulu ya" — JANGAN ngarang.',
      output: 'AI menghasilkan chatbot yang JAGO soal hijab: bisa bedakan voal premium vs standar, tau kapan pakai jersey vs diamond, kasih saran styling yang relevant. Tone-nya hangat. Kalau nggak tau, jujur bilang. User experience jauh lebih baik.',
    },
  },
];

export default function PromptCompare() {
  const [activeId, setActiveId] = useState(pairs[0].id);
  const active = pairs.find((p) => p.id === activeId)!;

  return (
    <div className="my-10 space-y-5">
      {/* Tabs */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Contoh prompt per skenario">
        {pairs.map((pair) => (
          <button
            key={pair.id}
            role="tab"
            aria-selected={activeId === pair.id}
            aria-controls={`tabpanel-prompt-${pair.id}`}
            id={`tab-prompt-${pair.id}`}
            onClick={() => setActiveId(pair.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
              activeId === pair.id
                ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700'
            }`}
          >
            {pair.label}
          </button>
        ))}
      </div>

      <p className="text-base text-neutral-600 dark:text-neutral-300">{active.scenario}</p>

      {/* Comparison */}
      <div
        role="tabpanel"
        id={`tabpanel-prompt-${active.id}`}
        aria-labelledby={`tab-prompt-${active.id}`}
        className="grid md:grid-cols-2 gap-5"
      >
        {/* Generic */}
        <div className="rounded-2xl border-2 border-red-200 dark:border-red-900/50 overflow-hidden">
          <div className="px-6 py-4 border-b border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/20">
            <p className="text-sm font-semibold text-red-600 dark:text-red-400">
              Prompt tanpa context
            </p>
          </div>
          <div className="p-6 space-y-5">
            <div>
              <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-2">Prompt</p>
              <p className="text-base text-neutral-700 dark:text-neutral-300 leading-relaxed bg-neutral-100 dark:bg-neutral-800 rounded-xl p-4">
                {active.generic.prompt}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-2">Hasil</p>
              <p className="text-base text-neutral-500 dark:text-neutral-400 leading-relaxed italic">
                {active.generic.output}
              </p>
            </div>
          </div>
        </div>

        {/* Contextual */}
        <div className="rounded-2xl border-2 border-emerald-200 dark:border-emerald-900/50 overflow-hidden">
          <div className="px-6 py-4 border-b border-emerald-200 dark:border-emerald-900/50 bg-emerald-50 dark:bg-emerald-950/20">
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              Prompt + skills + brand context
            </p>
          </div>
          <div className="p-6 space-y-5">
            <div>
              <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-2">Context yang ditambahkan</p>
              <p className="text-base text-emerald-800 dark:text-emerald-200 leading-relaxed bg-emerald-50 dark:bg-emerald-950/30 rounded-xl p-4">
                {active.contextual.context}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-2">Prompt</p>
              <p className="text-base text-neutral-700 dark:text-neutral-300 leading-relaxed bg-neutral-100 dark:bg-neutral-800 rounded-xl p-4">
                {active.contextual.prompt}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-2">Hasil</p>
              <p className="text-base text-neutral-800 dark:text-neutral-200 leading-relaxed">
                {active.contextual.output}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
