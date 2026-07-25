---
sesi: 5
title: "Bagaimana Ketiganya Bekerja Bersama"
bagian: fondasi
summary: "Bagaimana Skill, Workflow, dan Agent Bekerja Bersama"
hasSlides: true
---
```mermaid
graph TB
    subgraph AGENT["AGENT"]
        subgraph SKILLS["Skills"]
            S1["/catat"]
            S2["/compile"]
            S3["/skor"]
        end
        subgraph WORKFLOW["Workflow: Ratchet Loop"]
            W1["Kumpulkan"] --> W2["Susun"] --> W3["Nilai"] --> W4["Perbaiki"] --> W5["Simpan/buang"]
        end
        subgraph TOOLS["Tools"]
            T1["File read/write"]
            T2["Bash"]
            T3["Web search"]
            T4["MCP servers"]
        end
    end
```

![Tiga roda gigi saling mengunci memutar satu percikan, dibimbing tangan robot — Skill, Workflow, dan Agent bekerja jadi satu](/lessons/sesi/sesi-05-ketiganya-bekerja-bersama.svg)

## Flow contoh

1. User bilang `/compile`
2. Agent memuat **skill** `/compile` (level 2: baca SKILL.md)
3. Skill berisi **workflow** 5 langkah
4. Agent menjalankan setiap langkah workflow menggunakan **tools** (baca file, edit, git commit)
5. Jika ada error, agent *memutuskan sendiri* cara handle (ini bagian "agent", bukan workflow)

---
