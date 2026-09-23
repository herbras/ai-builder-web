---
judul_asli: "What can you build with Jev"
sumber: "Ben's Bites"
tautan: "https://www.bensbites.com/p/what-can-you-build-with-jev"
terbit: 2026-09-22
jumlah_kata: 1013
status: belum-diterjemahkan
---
Hi folks,

Do you remember the site I one-shot with all the ‘forgotten devices’ of the past? Things like the tamogotchi, furby, walkman, og playstation, etc. Well I finally did something with it.

I always see people building cool interactions or experiences and just send them to my agent to link up with an idea or something I want to explore. Remixing and reverse engineering is a great way to play with things for the sake of it.

I also built my token activity tracker which shows which agent apps and models I use daily. It’s got a copyable prompt on the site, so your agent can do the same.

Everyone’s talking about Jev - I’m too overwhelmed with what everyone else is building with it that I’ve not used it for anything properly yet.

* * *

### Headlines

**[Jev is now open to everyone](https://console.typesafe.ai/)**. We covered the launch in the [last post](https://www.bensbites.com/p/new-home-for-cowork), but since then people are finding all sorts of uses for it. It’s different from usual LLMs. It is for builders, built to be used inside a tool.

You give it some text and ask questions: is this an ad (yes/no answers), which folder does this belong in (select between choices), how relevant is this result (score something)?

I quickly built [a collection of things people are building with it](https://bentossell.com/jev/) and a short explainer: **[What is Jev](https://bentossell.com/jev/what-is-jev.html)?** Some worth highlighting are:

-   An extension to [skip sponsor segments](https://github.com/trungdq88/youtube-sponsor-detection) on YouTube.

-   Filtering [negative comments](https://x.com/developedbyed/status/2101628206478512341) out of a chat in real time.

-   Search [Gmail by intent](https://x.com/dabit3/status/2100960281769738433), or filter your [to-dos](https://x.com/marckohlbrugge/status/2101344345857069558).

-   A new & smarter [copy-paste](https://x.com/marcus_lowe/status/2101476399488160013), [drag-and-drop](https://x.com/MalayVasa/status/2101649868305653889) and [Cmd+F](https://github.com/Shubhamsaboo/awesome-llm-apps/tree/main/advanced_llm_apps/needle) experience.

-   Controlling your [Mac with Voice](https://x.com/instantricecook/status/2100814590300889426).


Naturally, a fair share of demos are trying to integrate Jev with modern coding agents. For example, using it for [instant compaction](https://x.com/tamarajtran/status/2100694549362553153). It looks cool, but it’s a [terrible idea](https://x.com/theo/status/2100762304862384257). It loses the cost savings from prompt caching.

> **Sidenote**: experiments with compaction/dropping tool calls are often a loss these days. Codex’s implementation of compaction is so clean (and good) that the pain to build a custom setup is not worth the tiny gain you can squeeze out for a couple weeks.
>
> *— [Keshav](https://x.com/Keshavatearth)*

Coding agents are also on the mind of TypeSafe’s CEO - he wrote down [his thoughts here](https://docs.google.com/document/d/1G61uUB0FifUnmmrPzFQojZ3KpczYKmXGpgEXDJ2l_Zg/).

**[Projects in Claude Code](https://claude.com/blog/projects-redesigned)** are now a single master chat (instead of a folder) where you can dump your requirements, thoughts, tasks and let Claude spawn new threads to carry out the work you give it. These threads run as cloud sessions, but local support is coming. This new change is in beta and will be live for all users soon.

Also, finally, Claude Code will now **[support AGENTS.md](https://x.com/trq212/status/2101009392611278961)** (via their new feature [Claude Mods](https://www.bensbites.com/p/new-home-for-cowork#:~:text=It%20has%20a%20name%20%E2%86%92%20Claude%20Mods.)).

**Muse, Meta’s personal AI agent**, is getting love from everyone (who has access). It has a [Mac app](https://ai.meta.com/muse/download/) and a developer platform to [build connectors](https://muse.ai/platform), so people can use external services through Muse. And of course, it’s [heavily inspired by OpenClaw](https://x.com/natfriedman/status/2102103707936768130).

Muse can shop for you - well, it could, until [Amazon started blocking it](https://www.axios.com/2026/09/21/amazon-meta-muse-ai-agentic-shopping). Meta is working on it, with partnerships like [this one with Shopify](https://x.com/tobi/status/2102090718546198790).

**[Grok 4.7 is out](https://x.ai/news/grok-4-7)**. It’s a questionable upgrade from Grok 4.6 - It performs better than GPT-5.6-Sol and Opus 5 on benchmarks, but takes a lot more tokens to do that, which takes away from its cost efficiency. I tried it and think it’s 💩. I was excited for it, as Grok 4.6 was pretty good for me in Pi, although I rarely chose it.

Building a voice agent? Agent STT by Speechmatics is **[powered by Linden](https://www.speechmatics.com/voice-agents?utm_source=bens-bites&utm_medium=paid-media&utm_campaign=voice-agent-stt&utm_content=newsletter)**, a new speech-to-text model purpose-built for voice agents. $0.30/hour ($0.15 after discounts), 25% cheaper than Deepgram Flux. Try it through Pipecat or LiveKit, or directly via Speechmatics’ API. [Claim $100 credit](https://www.speechmatics.com/voice-agents?utm_source=bens-bites&utm_medium=paid-media&utm_campaign=voice-agent-stt&utm_content=newsletter).\*

* * *

[Share Ben's Bites](https://www.bensbites.com/?utm_source=substack&utm_medium=email&utm_content=share&action=share)

* * *

### My feed

-   OpenAI formed an independent [group of mathematicians](https://openai.com/index/advisory-group-on-mathematics-and-ai/) to help them share the proofs and discoveries their agents are making.

-   Test your agent in simulations with [Raindrop](https://www.raindrop.ai/simulate/). (They raised a Series A recently)

-   Turning your best X posts into an [automated blog and newsletter](https://x.com/iannuttall/status/2100870349202084173).

-   How to [ship 2,500 PRs to production](https://x.com/poteto/status/2102050467505430555) in a month.

-   A free, open-source [Photoshop-like image editor](https://robbietilton.com/compositor).

-   A look inside [Instinct’s memory](https://x.com/DhravyaShah/status/2101745550752428340), reverse-engineered.

-   A transcription model from SpaceX AI - [Grok Voice Transcribe 2.0](https://x.ai/news/grok-voice-transcribe-2).

-   How to build a [restrained software factory](https://x.com/sawyerhood/status/2100632943794503909).

-   [Powermove](https://trypowermove.com/) - a video editor you can change by talking to a coding agent.

-   [MCP vs CLI for LLMs](https://x.com/tobi/status/2101832189469929494) - are we debating the wrong thing?

-   Factory is now available in [Slack Code](https://x.com/FactoryAI/status/2100731368825295227).

-   On July 25, [we hacked OpenAI](https://x.com/S1r1u5_/status/2100777801335095383).

-   Agent skill to make a [demo video of your app](https://github.com/nilbuild/video-demo), with zooms and voiceover. I used this for my devices tweet in the intro.

-   [Exa Snapshot](https://exa.ai/blog/exa-snapshot) - Let agents search the past versions of the web.

-   [People don’t want to build](https://x.com/staysaasy/status/2101692598674993592).

-   Epoch audited [15 AI benchmarks](https://x.com/EpochAIResearch/status/2100704765332394255) and found flaws in nine.

-   [Natural General Intelligence](https://naturalgeneralintelligence.ai/) - a call to work on AI models for the planet to avoid natural disasters and more.

-   Accenture’s evaluators will [work inside Anthropic](https://www.anthropic.com/news/accenture-embedded-evaluation) to check AI safety, with access similar to its employees.

-   Speeding a 4B model to [730 tokens/sec on an M5 Max](https://husky.underdog.ai/). Underdog is really interesting; I just got onboarded, and it’s like a mini operating system: email/calendar/apps, etc all with local models, no data sent anywhere. Plus Sigil, the founder, is going to walk me through it in person next week when I go to SF.


* * *

[Subscribe now](https://www.bensbites.com/subscribe?)

* * *

#### Afters

* * *

-   Find me on [X](https://x.com/bentossell/), [Linkedin](https://www.linkedin.com/in/ben-tossell-70453537/), or [YouTube](https://www.youtube.com/@bentossell694)

-   Read [about me](https://bensbites.substack.com/about) and Ben’s Bites

-   📷 thumbnail via [@keshavatearth](https://x.com/Keshavatearth)


> ###### *\* sponsors who make this newsletter possible :)*
>
> ###### *Wanna partner with us for the next quarter?*
>
> ###### *Email us at [shanice@bensbites.com](mailto:shanice@bensbites.com) or [k@bensbites.com](mailto:k@bensbites.com)*

Ben's Bites is a reader-supported publication. To receive new posts and support my work, consider becoming a free or paid subscriber.
