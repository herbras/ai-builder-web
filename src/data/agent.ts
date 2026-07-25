// Section catalog for the /agent (agent.md) interview flow.
//
// Different shape from aku.md:
//   - No topic selection — all required sections are walked through linearly.
//   - Optional sections (Spesialis #2) can be toggled on/off.
//   - Output is meant to be shareable as a planning doc — synthesis paragraphs
//     surface at the top, raw Q&A acts as receipts below.

export interface AgentTopic {
  id: string;
  /** Short title rendered above the question card. */
  title: string;
  /** One-line eyebrow under the title. */
  description: string;
  /** Asked one-at-a-time. Each becomes a separate textarea. */
  questions: string[];
}

export interface AgentSection {
  id: string;
  title: string;
  subtitle: string;
  /** Optional sections can be skipped wholesale (e.g. Spesialis #2). */
  optional?: boolean;
  /** Used to group sections in the markdown output. */
  topics: AgentTopic[];
}

// The five common sub-questions for any agent role (Manager OR Spesialis).
// Defined once and parameterized to keep wording consistent.
function agentRoleTopics(prefix: string, label: string, framing: string): AgentTopic[] {
  return [
    {
      id: `${prefix}-role`,
      title: 'Role',
      description: '1 kalimat soal peran utama',
      questions: [`Dalam 1 kalimat, peran utama ${label} ini apa? ${framing}`],
    },
    {
      id: `${prefix}-skill`,
      title: '3 Skill Inti',
      description: 'Yang kalau nggak bisa, bukan dia orangnya',
      questions: [
        `Sebut 3 skill yg ${label} HARUS jago. Tulis bullet — yg spesifik, bukan generic kayak "good communication". (e.g. "bisa nge-summarize meeting transcript jadi 5 bullet action items")`,
      ],
    },
    {
      id: `${prefix}-tools`,
      title: 'Tools',
      description: 'Yg dia pake sehari-hari',
      questions: [
        `Tools apa yg ${label} pake sehari-hari? (Notion? Slack? ChatGPT? Calendar? Tools spesifik di workflow lo?)`,
      ],
    },
    {
      id: `${prefix}-persona`,
      title: 'Persona',
      description: 'Tipe orang & cara komunikasi',
      questions: [
        `Kalau ${label} ini orang, dia tipe yg gimana? (tegas/diplomatis? detail/big-picture? cepat decide/banyak konsultasi?)`,
        `Cara komunikasinya gimana? (formal/casual? ringkas/banyak konteks? sapaan ke lo gimana?)`,
      ],
    },
  ];
}

export const SECTIONS: AgentSection[] = [
  {
    id: 'manager',
    title: 'Manager Agent',
    subtitle:
      'Manager BUKAN yang ngerjain — dia delegate, review, dan jaga arah',
    topics: [
      ...agentRoleTopics(
        'manager',
        'Manager Agent',
        '(contoh: "ngatur prioritas mingguan", "QA semua output sebelum dikirim ke client")',
      ),
      {
        id: 'manager-boundaries',
        title: 'Boundaries',
        description: 'Yg dia NGGAK BOLEH lakuin sendirian',
        questions: [
          'Apa 1 hal yg Manager NGGAK BOLEH lakuin sendiri — yg harus dia eskalasi ke lo?',
          'Kapan dia harus stop & angkat tangan ke human? (kasih trigger spesifik, bukan "kalau ragu")',
        ],
      },
    ],
  },

  {
    id: 'spesialis-1',
    title: 'Spesialis Agent #1',
    subtitle: 'Jago di 1 hal spesifik. Eksekusi, bukan nge-manage.',
    topics: [
      {
        id: 'spesialis-1-role',
        title: 'Role',
        description: 'Jago di 1 hal apa',
        questions: [
          'Spesialis #1 jago di 1 hal apa? Spesifik. Bukan "writing" — tapi "bikin LinkedIn carousel 7-slide" atau "research keyword SEO buat artikel teknis".',
        ],
      },
      {
        id: 'spesialis-1-skill',
        title: '3 Skill Inti',
        description: 'Yg kalau nggak bisa, bukan dia orangnya',
        questions: [
          'Sebut 3 skill yg dia HARUS punya. Spesifik, bisa di-test. (e.g. "bisa nulis hook ≤ 60 karakter yg bikin orang stop scroll")',
        ],
      },
      {
        id: 'spesialis-1-tools',
        title: 'Tools',
        description: 'Yg dia pake sehari-hari',
        questions: ['Tools apa yg Spesialis #1 pake sehari-hari?'],
      },
      {
        id: 'spesialis-1-persona',
        title: 'Persona & Standard',
        description: 'Standar kualitas yg dia perfeksionisin',
        questions: [
          'Standard kualitas spesifik yg dia perfeksionisin? (e.g. "headline harus dibawah 70 karakter dan punya angka")',
          'Kalau dia orang, dia tipe yg gimana? Gaya komunikasinya?',
        ],
      },
      {
        id: 'spesialis-1-boundaries',
        title: 'Boundaries',
        description: 'Yg BUKAN tugasnya',
        questions: [
          'Apa yg BUKAN tugas Spesialis #1 — yg kalau diminta, dia harus nolak / oper ke agent lain?',
        ],
      },
    ],
  },

  {
    id: 'spesialis-2',
    title: 'Spesialis Agent #2',
    subtitle: 'Optional — skip kalau tim lo cukup 1 spesialis',
    optional: true,
    topics: [
      {
        id: 'spesialis-2-role',
        title: 'Role',
        description: 'Jago di 1 hal apa',
        questions: [
          'Spesialis #2 jago di 1 hal apa yg BERBEDA dari #1? Jelasin spesifik.',
        ],
      },
      {
        id: 'spesialis-2-skill',
        title: '3 Skill Inti',
        description: 'Yg kalau nggak bisa, bukan dia orangnya',
        questions: ['Sebut 3 skill yg dia HARUS punya — yg bisa di-test/measure.'],
      },
      {
        id: 'spesialis-2-tools',
        title: 'Tools',
        description: 'Yg dia pake sehari-hari',
        questions: ['Tools apa yg Spesialis #2 pake sehari-hari?'],
      },
      {
        id: 'spesialis-2-persona',
        title: 'Persona & Standard',
        description: 'Standar kualitas yg dia perfeksionisin',
        questions: [
          'Standar kualitas spesifik yg dia perfeksionisin?',
          'Karakter & gaya komunikasinya?',
        ],
      },
      {
        id: 'spesialis-2-boundaries',
        title: 'Boundaries',
        description: 'Yg BUKAN tugasnya',
        questions: ['Apa yg BUKAN tugas Spesialis #2 — yg harus dioper?'],
      },
    ],
  },

  {
    id: 'jadwal',
    title: 'Jadwal Kerja',
    subtitle: 'Kapan tiap agent paling produktif & berapa max workload',
    topics: [
      {
        id: 'jadwal-trigger',
        title: 'Kapan Dipanggil',
        description: 'Jadwal tetap, real-time, atau on-demand?',
        questions: [
          'Kapan tiap agent paling produktif & kapan dipanggil? (Manager: __, Spesialis #1: __, Spesialis #2: __). Jadwal tetap? Real-time? On-demand pas ada trigger tertentu?',
        ],
      },
      {
        id: 'jadwal-capacity',
        title: 'Max Workload',
        description: 'Realistic, bukan ngarang',
        questions: [
          'Berapa kerjaan max per hari buat tiap agent? Kasih angka realistis. (Manager bisa review 8 output/hari, Spesialis bisa produksi 3 carousel, dll)',
        ],
      },
      {
        id: 'jadwal-overload',
        title: 'Overload & Backup',
        description: 'Apa yg bikin kewalahan + backup plan',
        questions: [
          'Apa yg bikin overload — request bertumpuk? Topik di luar zone? Apa backup plan-nya pas overload? (queue? skip? oper ke siapa?)',
        ],
      },
    ],
  },

  {
    id: 'workflow',
    title: 'Workflow Antar Tim',
    subtitle: 'Gimana agent kerjaan agent lain & apa yg eskalasi ke lo',
    topics: [
      {
        id: 'workflow-handoff',
        title: 'Handoff',
        description: 'Format kerjaan masuk ke spesialis',
        questions: [
          'Gimana 1 agent kasih kerjaan ke agent lain? Format handoff-nya kayak gimana? Info wajib apa yg harus selalu ada? (e.g. "brief: tujuan, audience, deadline, contoh referensi")',
        ],
      },
      {
        id: 'workflow-revisi',
        title: 'Revisi',
        description: 'Output Spesialis nggak sesuai brand',
        questions: [
          'Kalau output Spesialis nggak sesuai brand/standar — siapa revisi, dan kapan? (Manager? Lo sendiri? Spesialis-nya re-do?)',
        ],
      },
      {
        id: 'workflow-konflik',
        title: 'Konflik',
        description: 'Antar agent, output beda-beda',
        questions: [
          'Kalau ada konflik antar agent (output beda atau saran berlawanan), siapa yg decide? Kriterianya apa?',
        ],
      },
      {
        id: 'workflow-redflag',
        title: 'Red Flag',
        description: 'Stop semua proses & eskalasi ke lo',
        questions: [
          'Red flag apa yg langsung stop semua proses dan eskalasi ke lo? (e.g. "user kelihatan kesel di chat", "ada angka uang ≥ 5jt", "ada nama orang real disebutin")',
        ],
      },
    ],
  },
];

export const REQUIRED_SECTION_IDS = SECTIONS.filter((s) => !s.optional).map((s) => s.id);
export const OPTIONAL_SECTION_IDS = SECTIONS.filter((s) => s.optional).map((s) => s.id);

export const ALL_TOPICS: AgentTopic[] = SECTIONS.flatMap((s) => s.topics);

export function getSection(id: string): AgentSection | undefined {
  return SECTIONS.find((s) => s.id === id);
}

export function getTopic(id: string): AgentTopic | undefined {
  return ALL_TOPICS.find((t) => t.id === id);
}

export function getSectionOfTopic(topicId: string): AgentSection | undefined {
  return SECTIONS.find((s) => s.topics.some((t) => t.id === topicId));
}
