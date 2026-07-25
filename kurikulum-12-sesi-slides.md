---
marp: true
theme: default
paginate: true
backgroundColor: #fff
---

<!-- _class: lead -->

# 🤖 AI Agent Spesialis untuk Organisasi
## Kurikulum 12 Sesi - Problem Driven Approach

**Mempelajari cara membangun AI agents dengan kepribadian, memori, dan kemampuan otomasi**

---

## 📋 Prinsip Utama

- **Bukan slide per slide** → Diskusi mendalam & hands-on
- **Problem-driven** → Solusi muncul dari memahami masalah peserta
- **Dynamic** → Menyesuaikan kebutuhan lapangan
- **Tools & Frameworks** → Integrasi praktis sesuai konteks

---

## 🗓️ Ikhtisar 12 Sesi

| Sesi | Fokus | Jenis |
|------|-------|-------|
| 1-2 | Discovery & Design | Diskusi & Konsep |
| 3-4 | Architecture & Protocol | Planning |
| 5-8 | Building & Implementation | Hands-on Coding |
| 9-10 | Optimization & Improvement | Fine-tuning |
| 11-12 | Testing & Deployment | Launch Strategy |

---

<!-- _class: lead -->

# 🎯 SESI 1
## Discovery & Problem Mapping

---

## Tujuan Sesi 1

Memahami **pain points** & workflow peserta secara mendalam

---

## Pertanyaan Kunci

1. **Apa pekerjaan repetitif** yang menghabiskan waktu terbanyak?
2. **Mana yang bisa diotomatisasi** vs butuh human judgment?
3. **Tools apa** yang sudah digunakan saat ini?
4. **Siapa stakeholders** utama dalam workflow?

---

## Framework: Problem-Framework Matrix

```
Masalah ──────► Framework/Tools yang Cocok
   │                    │
   ▼                    ▼
Email overload    ►  Communication Hub Agent
Meeting prep      ►  Executive Operations Agent
Research manual   ►  Research & Intelligence Agent
Task tracking     ►  Task Orchestrator Agent
```

---

## Output Sesi 1

✅ **Problem Map** - Visualisasi pain points
✅ **Opportunity Areas** - Mana yang paling berimpact
✅ **Workflow Audit** - Current state analysis
✅ **Prioritization** - Low-hanging fruits

---

<!-- _class: lead -->

# 🎭 SESI 2
## Agent Conceptualization

---

## Tujuan Sesi 2

Mendefinisikan **"siapa"** agent yang dibutuhkan

---

## The Three Pillars

### SOUL.md → **Who I Am**
Kepribadian, voice, expertise, boundaries

### MEMORY.md → **What I've Lived**
Pengalaman, lessons learned, relationships

### DREAMS.md → **What I'm Becoming**
Goals, aspirations, evolution path

---

## Pertanyaan Desain

- **Role apa** yang paling berimpact jika diotomatisasi?
- **Personality & voice** seperti apa yang cocok?
- **Boundary & limitations** apa yang perlu?
- **Ethical constraints** apa yang berlaku?

---

## Framework: Agent Archetype Selector

| Archetype | Best For | Personality |
|-----------|----------|-------------|
| **Executive Assistant** | Calendar, email, prep | Professional, proactive |
| **Research Analyst** | Intel, trends, reports | Curious, thorough |
| **Project Manager** | Tasks, deadlines, sync | Organized, persistent |
| **Communication Hub** | Routing, drafting, follow-up | Diplomatic, clear |

---

## Output Sesi 2

✅ **SOUL.md v1** - Agent identity document
✅ **Voice & Tone Profile** - Communication guidelines
✅ **Domain Boundaries** - What agent will/won't do
✅ **Value System** - Ethical framework

---

<!-- _class: lead -->

# 🧠 SESI 3
## Memory Architecture Design

---

## Tujuan Sesi 3

Merancang **sistem memori** yang sesuai workflow

---

## Memory Layer Architecture

```
┌─────────────────────────────────────┐
│  Layer 3: External Knowledge        │
│  (Documents, APIs, Integrations)    │
├─────────────────────────────────────┤
│  Layer 2: Long-term Memory          │
│  (MEMORY.md - Curated Knowledge)    │
├─────────────────────────────────────┤
│  Layer 1: Daily Notes               │
│  (Session Memory - Raw Logs)        │
└─────────────────────────────────────┘
```

---

## Diskusi Kunci

- **Informasi apa** yang perlu diingat jangka panjang?
- **Session flow** seperti apa yang natural?
- **Integration** dengan tools existing?
- **Privacy & security** considerations?

---

## Framework: Memory Layer Architect

### Daily Notes (Auto-Generated)
```markdown
# YYYY-MM-DD

## Meetings
- [Time]: [Attendees] - [Decisions]

## Tasks Completed
- [Task]: [Context]

## Decisions Made
- [Decision]: [Rationale]
```

---

## Framework: Memory Layer Architect (cont.)

### Long-term Memory (Curated)
```markdown
# MEMORY.md

## Key People
- [Person]: [Context & preferences]

## Active Projects
- [Project]: [Status & milestones]

## Lessons Learned
- [Date]: [Lesson] → [Application]
```

---

## Output Sesi 3

✅ **Memory System Blueprint** - Architecture diagram
✅ **Data Flow Design** - How information moves
✅ **Integration Points** - Where memory connects
✅ **Auto-generation Rules** - When & what to capture

---

<!-- _class: lead -->

# 🔌 SESI 4
## MCP & Agent Protocols

---

## Tujuan Sesi 4

Memahami & menerapkan **protokol komunikasi agent**

---

## MCP vs ACP

### MCP (Model Context Protocol)
- Standar komunikasi antar AI systems
- Context sharing & standardization
- Interoperability framework

### ACP (Agent Communication Protocol)
- Agent-to-agent collaboration
- Task delegation & coordination
- Multi-agent orchestration

---

## Kenapa Protokol Penting?

1. **Scalability** → Bisa tambah agent tanpa rewrite
2. **Interoperability** → Agent dari vendor berbeda bisa kerja sama
3. **Standardization** → Consistent communication patterns
4. **Modularity** → Swap components tanpa breaking system

---

## Framework: Integration Pattern Library

### Pattern 1: Direct API Call
```
Agent A ──API──► Tool/Service
Simple, synchronous, single-purpose
```

### Pattern 2: Message Queue
```
Agent A ──Queue──► Agent B
Async, decoupled, scalable
```

### Pattern 3: Shared Memory
```
Agent A ──Memory──► Agent B
Context sharing, state management
```

---

## Output Sesi 4

✅ **Protocol Implementation Plan**
✅ **API Integration Strategy**
✅ **Multi-agent Architecture** (if needed)
✅ **Security & Auth Design**

---

<!-- _class: lead -->

# 🏗️ SESI 5
## Building Session 1
### Core Infrastructure

---

## Tujuan Sesi 5

Setup **environment** & basic agent structure

---

## Hands-on Agenda

1. **Platform Selection**
   - Local vs Cloud hosting
   - Resource requirements
   - Security considerations

2. **Directory Structure Setup**
   ```
   /agent-name/
   ├── soul.md
   ├── memory/
   │   ├── memory.md
   │   └── daily/
   ├── config/
   ├── tools/
   └── scripts/
   ```

---

## Tools: One-Command Setup

```bash
# Setup lengkap dengan satu command
./setup-agent.sh \
  --name="my-agent" \
  --platform="local" \
  --tools="calendar,email,todoist"
```

**Output**: Working directory structure + config files

---

## Output Sesi 5

✅ **Working Environment** - Agent bisa dijalankan
✅ **Project Structure** - Organized directory
✅ **Basic Configuration** - Config files ready
✅ **Version Control** - Git initialized

---

<!-- _class: lead -->

# 💾 SESI 6
## Building Session 2
### Memory Implementation

---

## Tujuan Sesi 6

Implementasi **sistem memori** yang fungsional

---

## Hands-on Agenda

1. **Daily Notes Automation**
   - Auto-capture dari sessions
   - Structured markdown format
   - Timestamp & metadata

2. **Long-term Memory Structure**
   - MEMORY.md organization
   - Categorization system
   - Update mechanisms

3. **Context Retrieval System**
   - Search functionality
   - Relevance scoring
   - Context injection

---

## Tools: Memory Sync Engine

```python
# Auto-generate daily notes dari session
def generate_daily_notes(session_data):
    notes = {
        "date": today(),
        "meetings": extract_meetings(session_data),
        "tasks": extract_tasks(session_data),
        "decisions": extract_decisions(session_data)
    }
    save_to_memory(notes)
```

---

## Output Sesi 6

✅ **Functional Memory Layer** - Agent ingat context
✅ **Auto-capture System** - Daily notes generated
✅ **Memory Inspector** - Bisa cek apa yang agent tahu
✅ **Context Injection** - Memory masuk ke conversations

---

<!-- _class: lead -->

# 🔗 SESI 7
## Building Session 3
### Tool Integration

---

## Tujuan Sesi 7

Menghubungkan dengan **tools yang digunakan peserta**

---

## Hands-on Agenda

1. **Calendar Integration**
   - Google Calendar / Outlook API
   - Event processing
   - Availability checking

2. **Email/Communication**
   - Gmail / Outlook API
   - Email triage & drafting
   - Notification routing

3. **Task Management**
   - Todoist / Notion / ClickUp API
   - Task sync & routing
   - Priority management

---

## Tools: API Connector Library

```python
# Pre-built connectors untuk common tools
connectors = {
    "calendar": GoogleCalendarConnector(),
    "email": GmailConnector(),
    "tasks": TodoistConnector(),
    "notes": NotionConnector()
}

# Auto-detect & connect
agent.connect_tools(connectors)
```

---

## Output Sesi 7

✅ **Connected Ecosystem** - Agent terhubung ke tools
✅ **Data Sync** - Information flows automatically
✅ **OAuth Setup** - Secure authentication
✅ **Error Handling** - Graceful failures

---

<!-- _class: lead -->

# ⚙️ SESI 8
## Building Session 4
### Automation Workflows

---

## Tujuan Sesi 8

Membuat **automation spesifik** untuk use case peserta

---

## Hands-on Agenda

1. **Design Workflows**
   - Morning brief (9 AM)
   - Evening wrap (6 PM)
   - Meeting processing
   - Task routing

2. **Implement Automation**
   - Cron jobs / scheduled tasks
   - Event triggers
   - Conditional logic

3. **Test & Refine**
   - Run workflows
   - Get feedback
   - Iterate

---

## Contoh: Morning Brief Workflow

```
9:00 AM Trigger
    ↓
Pull calendar → Check tasks → Generate brief
    ↓
Send WhatsApp:
"Good morning! Today's priorities:
• Meeting dengan [X] at 10 AM
• 3 overdue tasks
• Prep needed untuk [Y]"
```

---

## Tools: Workflow Visualizer

```yaml
workflow:
  name: "Morning Brief"
  trigger: "cron(0 9 * * *)"
  steps:
    - get_calendar:
        source: "google_calendar"
    - check_tasks:
        source: "todoist"
        filter: "overdue"
    - generate_brief:
        template: "morning_brief.md"
    - send_message:
        channel: "whatsapp"
```

---

## Output Sesi 8

✅ **3-5 Custom Workflows** - Sesuai kebutuhan peserta
✅ **Scheduled Automations** - Running automatically
✅ **Trigger System** - Event-based actions
✅ **Notification Setup** - Alerts & updates

---

<!-- _class: lead -->

# 🔄 SESI 9
## The Kaizen Loop
### Continuous Improvement

---

## Tujuan Sesi 9

Membangun sistem **self-improvement** yang berkelanjutan

---

## Konsep Kaizen

> *"The system gets measurably better on a cadence, not just when I remember to tinker with it."*

### Weekly Cycle:
1. **Friday**: Auto-research best practices
2. **Sunday**: Review & decide improvements
3. **Implementation**: Apply changes
4. **Feedback Loop**: Learn dari hasil

---

## Framework: Kaizen Research Engine

```python
# Auto-research setiap minggu
def weekly_research():
    # Scan communities & docs
    findings = research_agent.scan(
        sources=["community", "docs", "github"],
        keywords=["agent patterns", "best practices"]
    )
    
    # Synthesize & save
    save_to_memory(f"kaizen-research-{today()}.md", findings)
    
    # Surface top ideas
    return rank_by_relevance(findings)
```

---

## Learning dari Interaksi

- **Capture corrections** → Apa yang sering diperbaiki?
- **Pattern recognition** → Friction points
- **Auto-suggestions** → Improvements proposals
- **System refactoring** → Clean up complexity

---

## Output Sesi 9

✅ **Kaizen System** - Auto-research running
✅ **Feedback Capture** - Learning dari interactions
✅ **Improvement Pipeline** - Changes queued & reviewed
✅ **Refactoring Process** - Disciplined cleanup

---

<!-- _class: lead -->

# ⚖️ SESI 10
## Judgment vs Predictability
### Optimize Architecture

---

## Tujuan Sesi 10

Optimasi **separation of concerns**

---

## Principle

> **LLMs handle judgment, scripts handle everything else**

### Judgment Layer (LLM)
- Synthesis & prioritization
- Drafting & content generation
- Context-aware decisions
- Relationship interpretation

### Deterministic Layer (Scripts)
- File I/O, API calls
- Timestamp comparisons
- Message routing
- Data validation

---

## Framework: Task Classifier

```python
def classify_task(task_description):
    """
    Return: 'deterministic' atau 'judgment'
    """
    deterministic_patterns = [
        "read file", "call api", "send message",
        "compare dates", "route to"
    ]
    
    if any(pattern in task_description for pattern in deterministic_patterns):
        return "deterministic"  # → Script
    else:
        return "judgment"       # → LLM
```

---

## Kenapa Separation Penting?

| Deterministic (Scripts) | Judgment (LLM) |
|------------------------|----------------|
| ✅ Predictable | ✅ Flexible |
| ✅ Fast | ✅ Context-aware |
| ✅ Testable | ✅ Nuanced |
| ❌ Rigid | ❌ Expensive |
| ❌ Limited | ❌ Unpredictable |

---

## Output Sesi 10

✅ **Optimized Architecture** - Clear separation
✅ **Reliability Improvement** - Fewer unpredictable errors
✅ **Cost Optimization** - Minimal LLM calls
✅ **Testing Strategy** - Deterministic parts tested

---

<!-- _class: lead -->

# 🧪 SESI 11
## Testing & Reliability

---

## Tujuan Sesi 11

Memastikan agent **dapat diandalkan**

---

## Testing Strategy

### 1. Unit Tests (Deterministic Parts)
- Memory operations
- API calls
- Data transformations

### 2. Integration Tests
- Tool connections
- Workflow end-to-end
- Error scenarios

### 3. User Acceptance
- Real-world tasks
- Edge cases
- Feedback loops

---

## Error Handling & Recovery

```python
def robust_operation():
    try:
        result = risky_operation()
        return result
    except APIError as e:
        # Retry dengan backoff
        return retry_with_backoff(risky_operation)
    except ValidationError as e:
        # Log & notify
        log_error(e)
        notify_user("Need input untuk: " + str(e))
    except Exception as e:
        # Fallback & escalate
        return fallback_operation()
```

---

## Audit Trails & Transparency

- **Decision Log** → Kenapa agent memutuskan X?
- **Action History** → Apa yang sudah dilakukan?
- **Memory Changes** → Apa yang agent pelajari?
- **Error Reports** → Apa yang gagal & kenapa?

---

## Output Sesi 11

✅ **Test Suite** - Comprehensive testing
✅ **Error Handling** - Graceful failures
✅ **Audit System** - Transparent decisions
✅ **Trust Established** - User confident pakai agent

---

<!-- _class: lead -->

# 🚀 SESI 12
## Deployment & Evolution Strategy

---

## Tujuan Sesi 12

**Go-live** & long-term maintenance

---

## Deployment Checklist

### Pre-Launch
- [ ] All tests passing
- [ ] Documentation complete
- [ ] Backup system ready
- [ ] Monitoring configured
- [ ] User trained

### Launch
- [ ] Gradual rollout
- [ ] Monitor closely
- [ ] Collect feedback
- [ ] Quick fixes if needed

---

## Monitoring & Alerts

```yaml
monitoring:
  metrics:
    - tasks_completed_per_day
    - error_rate
    - response_time
    - user_satisfaction
  
  alerts:
    - error_rate > 5%
    - response_time > 10s
    - api_quota > 80%
```

---

## Evolution Strategy

### Month 1-2: Stabilization
- Fix bugs & edge cases
- Optimize performance
- Refine workflows

### Month 3-6: Expansion
- Add new capabilities
- Scale to more users
- Integrate new tools

### Month 6+: Innovation
- New agent types
- Multi-agent systems
- Advanced features

---

## Output Sesi 12

✅ **Production-Ready Agent** - Live & running
✅ **Maintenance Plan** - Monitoring & updates
✅ **Scaling Strategy** - When & how to grow
✅ **Playbook** - Dokumentasi lengkap

---

<!-- _class: lead -->

# 🎓 Deliverables Akhir Program

---

## Setiap Peserta Memiliki:

1. ✅ **Working AI Agent** - Sudah berjalan & mengotomasi workflow
2. ✅ **SOUL.md** - Personality & identity document
3. ✅ **MEMORY.md** - Structured long-term memory
4. ✅ **Automation Workflows** - 3-5 custom workflows
5. ✅ **Integration Ecosystem** - Terhubung dengan tools yang dipakai
6. ✅ **Kaizen System** - Proses continuous improvement
7. ✅ **Playbook** - Dokumentasi cara kerja & maintenance
8. ✅ **Support Network** - Akses komunitas & resources

---

## Success Metrics

### Quantitative
- **Hours saved per week**
- **Tasks automated**
- **Response time improvement**
- **Error rate reduction**

### Qualitative
- **Stress level reduction**
- **Decision quality**
- **Relationship management**
- **Work-life balance**

---

<!-- _class: lead -->

# 📚 Frameworks & Tools Summary

---

## 25 Tools & Frameworks

### Analysis
- Problem-Framework Matrix
- Workflow Audit Template
- Automation Opportunity Scorecard
- Impact-Effort Matrix

### Design
- Agent Archetype Selector
- SOUL.md Generator
- Voice & Tone Profiler
- Memory Layer Architect
- Knowledge Graph Builder

---

## Tools & Frameworks (cont.)

### Implementation
- One-Command Setup Script
- Project Scaffolder
- Memory Sync Engine
- Context Injector
- API Connector Library
- Tool Adapter Generator
- Workflow Visualizer

### Optimization
- Task Classifier
- Prompt Optimizer
- Kaizen Research Engine
- Feedback Loop Analyzer
- Test Scenario Generator

### Deployment
- Deployment Checklist Generator
- Monitoring Dashboard Template
- Scaling Decision Matrix

---

<!-- _class: lead -->

# 🔄 Dynamic by Design

---

## Fleksibilitas Kurikulum

**Ini BUKAN** kurikulum rigid dari A-Z

**Ini ADALAH** framework yang:
- Menyesuaikan kecepatan & kebutuhan peserta
- Membiarkan ruang untuk eksplorasi
- Fokus pada **outcomes**, bukan outputs
- Membangun **solusi spesifik**, bukan generic templates

---

## Pivot Points

- **Setelah Sesi 3** → Review arah & adjust
- **Setelah Sesi 6** → Mid-point prioritization
- **Setelah Sesi 9** → Final sprint planning

**Bisa**:
- Add session untuk topik spesifik
- Swap sesi yang kurang relevan
- Deep dive jika kompleks
- Skip yang sudah mastered

---

## Real-World Integration

- **Sesi 5-8**: Bawa **real tasks** untuk diotomatisasi
- **Homework**: Apply langsung ke workflow
- **Office Hours**: Support antar sesi
- **Show & Tell**: Share progress & learnings

---

<!-- _class: lead -->

# 🤝 Siap Memulai?

---

## Next Steps

1. **Pre-work**: Isi problem mapping worksheet
2. **Setup**: Pastikan environment siap
3. **Commitment**: Block time untuk 12 sesi
4. **Mindset**: Open untuk eksplorasi & iteration

---

## Questions?

**Diskusi terbuka untuk klarifikasi & penyesuaian**

---

<!-- _class: lead -->

# 🚀 Let's Build Something Amazing!

**AI Agent yang benar-benar memahami dan membantu workflow Anda**

---

## Kontak & Resources

- Documentation: [Link]
- Community: [Link]
- Office Hours: [Jadwal]
- Emergency Support: [Kontak]

---

*Kurikulum ini adalah living document - akan evolve berdasarkan feedback dari setiap cohort.*

**Selamat membangun AI Agent Spesialis Anda!** 🤖✨
