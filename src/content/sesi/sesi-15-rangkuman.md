---
sesi: 15
title: "Rangkuman dan Langkah Selanjutnya"
bagian: tools
summary: "Rangkuman dan Langkah Selanjutnya"
hasSlides: true
---
## Key takeaways

![Semua bekal yang kita pelajari dikumpulin jadi satu, siap lanjut ke perjalanan berikutnya](/lessons/sesi/sesi-15-rangkuman.svg)

| Konsep | Satu kalimat |
|--------|-------------|
| **Skill** | Paket instruksi reusable yang membuat agent jadi spesialis |
| **Workflow** | Urutan langkah deterministik. Agent ikut SOP |
| **Agent** | Entitas otonom yang punya skill, tools, dan bisa memutuskan sendiri |
| **Prompting** | Spesifik + konteks di depan + contoh = hasil lebih baik, lebih sedikit bolak-balik |
| **Context file** | Tulis aturan sekali di CLAUDE.md, agent selalu ingat tanpa diulang |
| **Slash command** | Pakai skill yang sudah ada sebelum menulis prompt panjang |
| **Token & cache** | 1 pesan panjang lebih murah dari 5 pesan pendek; jaga sesi tetap hangat |
| **Jangan micro-manage** | Kasih tujuan, bukan langkah per langkah. biarkan agent explore |
| **Feedback** | Koreksi spesifik + reinforcement positif = agent yang makin baik tiap sesi |
| **Scripting** | Batch operation > sequential command. hemat token, lebih reliable |
| **RTK** | Proxy yang filter output command, hemat ~50% token secara transparan |
| **AutoResearch** | Tulis instruksi (Markdown), biarkan agent iterate, ratchet hanya simpan improvement |

## Bacaan lanjutan

**Teori:**
- awesome-agentic-patterns: 166+ design pattern AI agent
- Tutorial: Feedback Loops: 14 pattern cara agent belajar

**Dokumentasi:**
- [Anthropic: Agent Skills Overview](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)
- [Anthropic: Define Your Agent](https://platform.claude.com/docs/en/managed-agents/agent-setup)
- [Anthropic: Prompting Best Practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [Anthropic: Prompt Caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)
- [Hermes Agent: Tips & Best Practices](https://hermes-agent.nousresearch.com/docs/guides/tips)
- [Karpathy's AutoResearch Explained](https://datasciencedojo.com/blog/karpathy-autoresearch-explained/) (Data Science Dojo)
- [autoresearch repo](https://github.com/karpathy/autoresearch) (GitHub)

**Praktik di Founderplus:**
- manifesto-2026: Vision dan strategy product
- repo-map: 19 repository catalog
- infrastructure: Server dan arsitektur teknis

---
