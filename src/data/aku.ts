// Topic catalog for the /aku interview flow.
//
// Shape: 7 categories → each holds 4-7 topics → each topic has a few
// interview questions (asked one-at-a-time during the chat flow).
//
// Voice: Indonesian, casual, second-person ("lo"). The questions intentionally
// poke at specifics — generic prompts produce generic markdown, which defeats
// the whole point of aku.md.

export interface Topic {
  id: string;
  title: string;
  description: string;
  /** Asked one-at-a-time during the interview. Keep specific & concrete. */
  questions: string[];
}

export interface Category {
  id: string;
  title: string;
  /** Short eyebrow line shown above the topics grid. */
  subtitle: string;
  topics: Topic[];
}

export const CATEGORIES: Category[] = [
  {
    id: 'bahan',
    title: 'Bahan & Asupan',
    subtitle: 'Apa yang lo konsumsi — yang ngebentuk cara lo mikir',
    topics: [
      {
        id: 'bacaan',
        title: 'Bacaan & Sumber',
        description: 'Buku, blog, newsletter yang ngebentuk lo',
        questions: [
          'Sebut 3-5 buku/blog/newsletter yang paling ngebentuk cara lo mikir. Kasih satu kalimat kenapa tiap satu.',
          'Ada satu kalimat dari satu sumber yang sering lo inget. Apa itu, dari siapa?',
        ],
      },
      {
        id: 'tokoh',
        title: 'Tokoh yang Lo Follow',
        description: 'Orang yang outputnya rutin lo konsumsi',
        questions: [
          'Sebut 3-5 orang yang lo follow rutin (twitter, youtube, podcast, dll). Apa yang bikin lo nggak unsubscribe?',
          'Ada nggak orang yang lo dulu follow tapi sekarang udah ditinggalin? Kenapa?',
        ],
      },
      {
        id: 'obsesi',
        title: 'Topik Obsesi',
        description: 'Yang lo cari-cari sendiri tanpa diminta',
        questions: [
          '3 topik yang lo bisa baca/nonton 2 jam tanpa kerasa bosen. Apa aja?',
          'Topik mana yang lo udah lebih ngerti dari rata-rata orang di sekitar lo? Gimana lo tau?',
        ],
      },
      {
        id: 'diet-konten',
        title: 'Diet Konten',
        description: 'Yang justru lo hindari',
        questions: [
          'Konten/topik apa yang lo sengaja hindari? Kenapa?',
          'Ada nggak akun atau platform yang lo unfollow/uninstall karena bikin lo lebih buruk versi diri sendiri?',
        ],
      },
    ],
  },

  {
    id: 'pengalaman',
    title: 'Pengalaman & Cerita',
    subtitle: 'Yang udah lo lewatin — yang lo bawa ke meja',
    topics: [
      {
        id: 'pivot',
        title: 'Momen Pivot',
        description: 'Sebelum vs sesudah — titik balik',
        questions: [
          'Ada satu momen di hidup lo di mana setelahnya lo nggak balik lagi jadi orang yang sama. Cerita.',
          'Apa yang lo pikirin "bener" sebelum momen itu, yang ternyata salah?',
        ],
      },
      {
        id: 'gagal',
        title: 'Kegagalan yang Lo Bawa',
        description: 'Yang masih ngebekas, dengan jujur',
        questions: [
          'Cerita satu kegagalan yang masih nyangkut di kepala lo sampe sekarang. Yang biasanya lo simpen sendiri.',
          'Pelajaran apa dari situ yang sampe sekarang masih ngarahin keputusan lo?',
        ],
      },
      {
        id: 'jalan-bengkok',
        title: 'Skill dari Jalan Bengkok',
        description: 'Skill yang lo dapet dari pengalaman aneh',
        questions: [
          'Skill apa yang lo punya yang nggak diajarin di sekolah/kerjaan formal? Dapet dari mana?',
          'Ada nggak kerjaan/proyek aneh yang ternyata jadi modal terbesar lo sekarang?',
        ],
      },
      {
        id: 'cerita-ulang',
        title: 'Cerita yang Sering Lo Ulang',
        description: 'Yang sering lo ceritain ke orang baru',
        questions: [
          'Ada cerita yang lo udah ceritain mungkin 50 kali ke orang baru. Cerita itu apa?',
          'Kenapa cerita itu yang lo pilih buat repeat? Apa yang lo coba sampein lewat cerita itu?',
        ],
      },
    ],
  },

  {
    id: 'sikap',
    title: 'Sikap & Pendirian',
    subtitle: 'Yang lo pegang — bahkan kalau orang nggak setuju',
    topics: [
      {
        id: 'unpopular',
        title: 'Yang Lo Yakinin Walau Nggak Populer',
        description: 'Pendapat yang bikin orang heran',
        questions: [
          'Sebut 1-3 hal yang lo yakinin yang sering bikin orang nggak setuju. Apa alasan lo?',
          'Pernah nggak lo dapet pushback keras karena pendapat itu? Apa yang terjadi?',
        ],
      },
      {
        id: 'tradeoff',
        title: 'Trade-off yang Udah Lo Pilih',
        description: 'Lo udah relain apa, demi apa',
        questions: [
          'Apa yang udah lo relain dalam 5 tahun terakhir, demi sesuatu yang lebih lo pengen? Tulis trade-off-nya jelas.',
          'Kalau lo balik 5 tahun lagi, lo bakal ambil trade-off itu lagi? Kenapa?',
        ],
      },
      {
        id: 'mainstream',
        title: 'Yang Lo Nggak Setuju sama Mainstream',
        description: 'Cara industry/komunitas lo ngerjain hal yg menurut lo salah',
        questions: [
          'Di industry/bidang lo, ada kebiasaan/asumsi yang menurut lo salah tapi orang banyak nge-iyain. Apa itu?',
          'Lo udah pernah nyoba nge-counter cara itu? Kalau iya, hasilnya gimana?',
        ],
      },
      {
        id: 'garis',
        title: 'Garis yang Nggak Bisa Dikompromi',
        description: 'Hal yang lo nggak akan negosiasiin, apapun bayaran-nya',
        questions: [
          'Ada hal yang lo nggak akan kerjain — meskipun bayar-nya gede. Apa, dan kenapa?',
          'Pernah ada situasi di mana garis itu diuji? Lo nahan atau geser? Cerita.',
        ],
      },
    ],
  },

  {
    id: 'suara',
    title: 'Suara & Gaya',
    subtitle: 'Cara lo ngomong — yang bikin tulisan kerasa lo',
    topics: [
      {
        id: 'kata-frasa',
        title: 'Kata & Frasa Lo',
        description: 'Yang sering muncul di tulisan/omongan lo',
        questions: [
          'Sebut 5-10 kata atau frasa yang sering banget muncul di tulisan/omongan lo. (yg orang udah hafal kalo itu lo)',
          'Ada kata yang lo banci pake? Atau kata yang lo benci pas orang pake?',
        ],
      },
      {
        id: 'ritme',
        title: 'Ritme Kalimat',
        description: 'Pendek vs panjang, struktur khas lo',
        questions: [
          'Lo lebih nyaman nulis kalimat pendek (3-7 kata) atau panjang (15+ kata)? Kasih contoh dari tulisan lo.',
          'Ada nggak struktur khas lo? (e.g., selalu mulai dengan pertanyaan, suka pake list, nge-bold satu kata, dll)',
        ],
      },
      {
        id: 'humor',
        title: 'Humor Lo',
        description: 'Bagaimana lo bercanda — atau nggak',
        questions: [
          'Humor lo kayak gimana? Self-deprecating? Sarkas? Dry? Atau lo justru jarang bercanda?',
          'Kasih 1-2 contoh joke/punch line yang lo banget. Yang temen lo bakal langsung tau, "ah ini lo".',
        ],
      },
      {
        id: 'cringe',
        title: 'Yang Bikin Lo Cringe',
        description: 'Tulisan AI/orang yang bikin lo "ini bukan gue banget"',
        questions: [
          'Kasih contoh tulisan/copy yang bikin lo cringe. Apa yang salah menurut lo?',
          'Kalau AI nulis, kata/frasa apa yang langsung bikin lo tau "ini AI banget"? List 5-10.',
        ],
      },
    ],
  },

  {
    id: 'selera',
    title: 'Selera & Estetika',
    subtitle: 'Apa yg enak buat lo — dan apa yg lo sebut "taste"',
    topics: [
      {
        id: 'visual',
        title: 'Visual yang Lo Suka & Benci',
        description: 'Warna, layout, mood',
        questions: [
          'Deskripsiin visual taste lo dalam 3-5 kata. (e.g., "minimalis warm", "brutalist", "90s magazine")',
          'Kasih 2 contoh website/produk/brand yang visual-nya lo banget, dan 2 yang lo benci. Kenapa?',
        ],
      },
      {
        id: 'format',
        title: 'Format Konten Favorit',
        description: 'Esai, video, tweet, list, dll',
        questions: [
          'Format konten apa yang lo paling enak konsumsi & paling enak bikin? Beda nggak?',
          'Ada format yang lo benci (entah konsumsi atau bikin)? Kenapa?',
        ],
      },
      {
        id: 'respect',
        title: 'Brand/Produk yang Lo Respect',
        description: 'Yang lo angkat topi-nya',
        questions: [
          'Sebut 3-5 brand/produk/orang yang craft-nya bikin lo respect. Apa yang spesifik bikin respect?',
          'Ada nggak yang dulu lo respect tapi sekarang udah turun? Kenapa?',
        ],
      },
      {
        id: 'taste',
        title: 'Definisi "Taste" Versi Lo',
        description: 'Apa yang lo sebut taste — bukan definisi orang lain',
        questions: [
          'Buat lo, "taste" tuh apa? Kasih definisi sendiri, jangan textbook.',
          'Bedanya orang yang "punya taste" vs "nggak punya taste" — gimana lo bisa langsung tau?',
        ],
      },
    ],
  },

  // The humanity dimension. This category is what differentiates aku.md from
  // a sterile "personal context" file. Without these, AI output knows your
  // taste but doesn't sound like a real person — it sounds like a brand.
  {
    id: 'manusiawi',
    title: 'Sisi Manusiawi',
    subtitle: 'Yang bikin lo bukan robot — yang biasanya disimpen',
    topics: [
      {
        id: 'guilty',
        title: 'Guilty Pleasure',
        description: 'Yang lo nikmatin tapi malu diakuin',
        questions: [
          'Apa guilty pleasure lo? Yang lo nikmatin tapi nggak akan lo posting di IG/twitter.',
          'Kenapa lo sebut itu "guilty"? Siapa yang nge-judge — orang lain atau lo sendiri?',
        ],
      },
      {
        id: 'insecure',
        title: 'Insecurity yang Masih Lo Bawa',
        description: 'Yang lo udah dewasa pun masih kerasa',
        questions: [
          'Ada insecurity yang dari dulu lo bawa, sampe sekarang. Apa, dan dari mana asalnya?',
          'Kapan terakhir kali insecurity itu kepicu? Apa yang terjadi?',
        ],
      },
      {
        id: 'iri',
        title: 'Yang Lo Iri-in dari Orang Lain',
        description: 'Iri yg jujur, bukan yg sopan',
        questions: [
          'Sebut 1-2 orang yang lo iri-in. Apa yang spesifik dari mereka yang bikin lo iri?',
          'Iri itu nge-drive lo (jadi push diri sendiri) atau nge-stuck-in lo (jadi resentful)? Cerita.',
        ],
      },
      {
        id: 'defensive',
        title: 'Yang Bikin Lo Defensive',
        description: 'Topik yang langsung bikin lo "wait, no"',
        questions: [
          'Topik/tuduhan apa yang langsung bikin lo defensive — bahkan sebelum lo selesai dengerin?',
          'Menurut lo sendiri, kenapa topik itu nge-trigger? Ada nggak kebenarannya yang lo belum siap akuin?',
        ],
      },
      {
        id: 'kontradiksi',
        title: 'Kontradiksi dalam Diri Lo',
        description: 'Hal yg lo bilang vs lo lakuin',
        questions: [
          'Ada nggak hal yang lo sering omongin/post tapi sebenernya lo sendiri belum konsisten ngelakuin? Tulis jujur.',
          'Kontradiksi mana yang udah lo terima — ya emang gini gue, susah berubah?',
        ],
      },
      {
        id: 'rahasia',
        title: 'Yang Lo Takut Orang Tau',
        description: 'Hal kecil tapi nyata — bukan yang dramatis',
        questions: [
          'Ada hal kecil tentang diri lo yang lo agak nggak nyaman kalo orang tau. (tidak harus serius — bisa kebiasaan, ketakutan, keraguan)',
          'Apa yang lo bayangin orang akan pikirin kalau mereka tau itu? Realistis nggak bayangan itu?',
        ],
      },
    ],
  },

  {
    id: 'konteks',
    title: 'Konteks Hidup',
    subtitle: 'Di mana lo sekarang — biar AI nggak nulis lepas konteks',
    topics: [
      {
        id: 'season',
        title: 'Season Hidup Lo',
        description: 'Lagi di chapter apa',
        questions: [
          'Lo lagi di season apa sekarang? (bangun-bangunan, harvesting, recovery, transisi, dll) Cerita 2-3 kalimat.',
          'Apa beda lo sekarang vs lo 2 tahun lalu? Apa yang berubah, apa yang tetep?',
        ],
      },
      {
        id: 'audience',
        title: 'Audience Lo',
        description: 'Lo nulis/ngomong buat siapa',
        questions: [
          'Pas lo bikin konten/produk, lo bayangin satu orang spesifik. Siapa orang itu? Umurnya, kerjaannya, strugglenya.',
          'Apa yang lo pengen orang itu rasain setelah konsumsi karya lo?',
        ],
      },
      {
        id: 'constraint',
        title: 'Constraint yang Nyata',
        description: 'Waktu, energi, uang, tanggungan',
        questions: [
          'Apa constraint paling nyata di hidup lo sekarang? (waktu, energi, finansial, tanggungan keluarga, kesehatan, dll)',
          'Constraint mana yang sering bikin lo nge-cap "ini idealnya begini, tapi realistisnya begitu"?',
        ],
      },
      {
        id: 'perjuangan',
        title: 'Yang Lagi Lo Perjuangin',
        description: 'Hal konkret yang lo kerjain bulan ini',
        questions: [
          'Apa 1-2 hal konkret yang lagi lo perjuangin bulan ini? Yg kalau berhasil, hidup lo bakal pindah gear.',
          'Apa hambatan terbesar buat satu hal itu? Internal (mindset, kebiasaan) atau eksternal (resource, orang, situasi)?',
        ],
      },
    ],
  },
];

/** Flat list of all topics for lookup by id. */
export const ALL_TOPICS: Topic[] = CATEGORIES.flatMap((c) => c.topics);

export function getTopic(id: string): Topic | undefined {
  return ALL_TOPICS.find((t) => t.id === id);
}

export function getCategoryOfTopic(topicId: string): Category | undefined {
  return CATEGORIES.find((c) => c.topics.some((t) => t.id === topicId));
}

export const SELECTION_MIN = 3;
export const SELECTION_MAX = 5;
