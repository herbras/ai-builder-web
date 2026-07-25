import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const weeks = defineCollection({
  type: 'content',
  schema: z.object({
    week: z.number(),
    title: z.string(),
    phase: z.enum(['think', 'build', 'launch']),
    estimatedTime: z.string(),
    preworkTime: z.string(),
    description: z.string().optional(),
  }),
});

const articles = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    week: z.string(),
    category: z.enum(['framing', 'tools', 'mindset', 'creativity']),
    readingTime: z.string(),
    order: z.number(),
  }),
});

const sesi = defineCollection({
  type: 'content',
  schema: z.object({
    sesi: z.number(),
    title: z.string(),
    bagian: z.enum(['fondasi', 'cara-kerja', 'tools', 'arsitektur']),
    summary: z.string(),
    hasSlides: z.boolean().default(false),
    videoUrl: z.string().optional(),
    heroImage: z.string().optional(),
    isNew: z.boolean().default(false),
    required: z.boolean().default(false),
  }),
});

const playbook = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    readingTime: z.string().optional(),
    dateUpdated: z.string().optional(),
  }),
});

const kenalan = defineCollection({
  type: 'content',
  schema: z.object({
    sesi: z.number(),
    title: z.string(),
    summary: z.string(),
    durasi: z.string(),
    heroImage: z.string().optional(),
  }),
});

const kenalanSkills = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.enum(['cinematic', 'fashion', 'taste', 'prompting', 'workflow']),
    level: z.enum(['intermediate', 'advanced']),
    status: z.enum(['ready', 'coming-soon']).default('coming-soon'),
    order: z.number().default(99),
  }),
});

/**
 * Kabar AI — arsip Ben's Bites terjemahan.
 *
 * Berkasnya sengaja TIDAK dipindah ke src/content/. Sumbernya tetap di
 * `kabar-ai/` di akar repo, karena folder itu bagian dari vault Obsidian dan
 * tetap harus enak dibaca sebagai markdown polos. Loader `glob` Astro 5 nunjuk
 * ke sana, jadi satu berkas melayani dua kebutuhan sekaligus, tanpa disalin.
 *
 * `_mentah/` (naskah Inggris) dan README ikut disaring keluar lewat pola glob.
 */
const kabar = defineCollection({
  loader: glob({ pattern: ['*.md', '!README.md'], base: './kabar-ai' }),
  schema: z.object({
    // Nama berkas mentah asalnya. Ini kunci dedup: nama berkas keluaran
    // diturunkan dari judul terjemahan, dan judul bisa beda tiap kali, jadi
    // tidak bisa dipakai memastikan satu edisi cuma diterjemahkan sekali.
    // Opsional karena dua terjemahan pertama ditulis tangan sebelum ada ini.
    sumber_berkas: z.string().optional(),
    judul: z.string(),
    judul_asli: z.string(),
    sumber: z.string(),
    tautan: z.string().url(),
    terbit: z.coerce.date(),
    diterjemahkan: z.coerce.date(),
    status: z.enum(['selesai', 'draf']).default('selesai'),
  }),
});

export const collections = { weeks, articles, sesi, playbook, kenalan, kenalanSkills, kabar };
