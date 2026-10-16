---
judul_asli: "Prompt tips from Anthropic"
sumber: "Ben's Bites"
tautan: "https://www.bensbites.com/p/prompt-tips-from-anthropic"
terbit: 2026-10-15
jumlah_kata: 856
status: belum-diterjemahkan
---
Hi folks,

Trying something different today, because why not?!

(i’ll fix the aspect ratio next time - stupid ultra wide monitor cropping)

PS. [My talk from Stanford is now live on YouTube](https://youtu.be/03IB67aOTGc?si=KStgp9ezgEVdmbp9). I’d been up since 2am so nice comments only please. The course will be available to preview in early access next week…

If you want to chat about early experiments or feedback on things I’m trying, join this [new substack group chat](https://substack.com/chat/group/3b2d6d3c-9d28-4b51-8804-a06ce3d48e1a).

* * *

*Ben’s Bites is brought to you by [Shopify](https://shop.md/?utm_source=Paid&utm_medium=Newsletter&utm_campaign=Shop-Launch&utm_content=Bens-Bites)*

> Personal shopping is coming to every agent. Developers get one API at **[shop.dev](https://shop.dev/?utm_source=Paid&utm_medium=Newsletter&utm_campaign=Shop-Launch&utm_content=Bens-Bites)** for over a billion products and one-tap checkout. Shoppers can add the skill at **[shop.md](https://shop.md/?utm_source=Paid&utm_medium=Newsletter&utm_campaign=Shop-Launch&utm_content=Bens-Bites)** so any agent knows their size and order history from Shop and can check out in the chat. Nothing gets bought without their approval.

* * *

### Headlines

**[Google’s new model, Gemini 4 Argon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/)**, is now available for everyone to use. [Dan likes it](https://every.to/vibe-check/vc-gemini-4-argon-puts-google-back-on-the-frontier) as his new writing partner, but I don’t think it’s that great - I mostly tested its design capabilities, it was slow and looked bad. [Theo called it unusable](https://x.com/theo/status/2110461356935983257).

> I [tried it in Droid](https://x.com/Keshavatearth/status/2110146330127696099) to edit a short video: great analysing reels and planning cuts, but bad at UI and the final edit had weird [hallucinations](https://x.com/Keshavatearth/status/2110463691011575841).
>
> *— Keshav*

**New version of [Jev](https://typesafe.ai/blog/jev-1-14)** - multimodal inputs, longer context and a new decision type: bounding boxes.

**[Claude Code desktop app](https://x.com/ClaudeDevs/status/2110445844675838148)** got a design upgrade + many new features. Multi-folder environments, child sessions, and side questions in the `/btw` tab. They also [built their own version control system](https://www.anthropic.com/engineering/redesigning-source-control) to replace git.

**[Grok Bot 0.70.2](https://x.com/ericzakariasson/status/2110057450850435451)** - Figma, Notion and Canva now open as live cards in the chat, bots can search X without you connecting an account, and they check with you before anything irreversible. Founders can also [submit their product as a connector](https://x.com/shubgaur/status/2110436619895570567) now.

Closing your business? Your operational data could still be worth $1M+. micro1 pays qualifying U.S. companies that had 50+ employees to license records for AI training. Refer a company, and you could earn up to $50,000. **[See if you qualify](https://d2trsv04.na1.hs-sales-engage.com/Ctc/GH+23284/d2Trsv04/Jll3gNv7W7Y8-PT6lZ3lnN5_HHzwdB60bW2W7zd57Vjn9mW94qFTD8N8PlfW7DQmvn2zJM1kN1d5VhCT5blkW7Dgn1N3y8bZ7W6zDVZL2pB8VdW8v_GZH2ZvtbzW6sS2nS10dZFWW22_HtJ9kjd_ZW21fS1g5xKZ_0W2_hHyB33Sw-wW14Ngzj7Y7s-hVZpcFn870d7qW2Kksh08ltmyZW32fbCS5dRZJWW6SKwc_8GPTLpW6sz7TK4c-6j9W9gFd6K8LXJFHW6sy94F4f1rBxW8-BLYm7kR1HDW78cMvv3xl99BW65fpjM40zC5VW178nNj7dbHb2W5P6DPF6fgm2GVwxlMx8z4tn4f38WPjs04).**\*

* * *

[Share Ben's Bites](https://www.bensbites.com/?utm_source=substack&utm_medium=email&utm_content=share&action=share)

* * *

### My feed

-   [Grok Voice 3.0](https://x.ai/news/grok-voice-3) tops the speech-to-speech rankings. It already handles ~20k Starlink support calls a day.

-   How Attio are [changing their business to be agent-first](https://attio.com/architecture)

-   [Glass](https://ramp.com/glass) - Ramp's shared AI workspace. Employees can share skills and company memory instead of re-explaining context in every chat.

-   [Am I being Phished?](https://x.com/pjvann/status/2110402609651540185) - a Grok Bot that watches your email and Slack for scams.

-   Factory’s droids can now run on [your own machine](https://x.com/FactoryAI/status/2110037841967493258) or in [your own cloud](https://x.com/FactoryAI/status/2110403273903808988).

-   [Trace](https://ui.shadcn.com/docs/changelog/2026-10-ai-elements) - shadcn’s component for showing what your agent is doing: reasoning, tool calls, subagents.

-   Every open-sourced its [hiring pipeline skills](https://github.com/EveryInc/every-hiring-automations-kit-public) for Codex.

-   [Underdog + Stripe](https://x.com/UnderdogAI/status/2110034577985323222) - Let your browser agent shop with one-time virtual cards.

-   [DigUp](https://github.com/ARahim3/DigUp) - Spotlight but better. It understands what's inside your files. Fully local.

-   Giving coding agents a docs link [doubles task completion](https://www.agentmail.to/evals/report) from 41% to 84%.

-   [Making a global billboard campaign](https://x.com/samwilhoit_/status/2110469175114436906) in 3D Google Maps with coding agents

-   [Runway MCP](https://x.com/runwayml/status/2110061567383577037) - generate images and videos inside Replit for web design.

-   [Power-user tips](https://x.com/naoufal_elh/status/2109761957607977385) for setting up Grok Bot.

-   [MagicOS](https://www.magicpatterns.com/magicos) - a voice-first design canvas for your team, humans and agents.

-   Codex and ChatGPT Work now generate over half of all [EU enterprise output tokens](https://openai.com/index/the-eus-next-chapter-in-ai-is-agentic/).

-   OpenAI found a [recording device hidden in its office](https://x.com/OpenAINewsroom/status/2110095403198849132) and used its own models to trace it to an employee. The FBI made an arrest.

-   [Ultramarine 1 Flash](https://www.paperinstruments.com/blog/ultramarine) - an open model for finance & office work, ~60x cheaper than Fable 5.


* * *

### Try this

**\[From [Keshav](https://x.com/Keshavatearth)\]** I keep two files every agent can read: `chat-index.md` (past chats, updated daily by an automation) and `folder-map.md` (where each project lives). Instead of resuming a session, I [start a new one](https://x.com/Keshavatearth/status/2110457626383528077) and say:

*Read the chat where I was working on \[project\]. We’ll continue that today.*

Works with any agent that can read your files.

* * *

[Subscribe now](https://www.bensbites.com/subscribe?)

* * *

Video mentions:

-   Magic Patterns: [designers are NOT getting replaced](https://x.com/alexdanilowicz/status/2110030443466940671)

-   shadcn: [agents need more than a chatbox](https://ui.shadcn.com/docs/changelog/2026-10-ai-elements)

-   Sully: “[what we’ll see is moddable software](https://x.com/SullyOmarr/status/2110390094297436406)“

-   Ben: “[base primitives + infinitely customisable = future](https://x.com/bentossell/status/2110666377145061404)“

-   PostHog: [38 lessons from building AI products](https://x.com/posthog/status/2109706421919248499)

-   levelsio: “[a new time of leisure](https://x.com/levelsio/status/2110489704009445725)“

-   Felix Rieseberg: [how to be more ambitious](https://felixrieseberg.com/ambition) with AI models.

-   Aadil Pickle: [26,000 songs, $200k a year](https://www.sfalexandria.com/p/an-idiot-in-motion-goes-farther-than)

-   Daisy: [AI fluency is a social skill](https://x.com/The_Whole_Daisy/status/2109914416565133492)

-   poteto: “[i never let agents write for me](https://x.com/poteto/status/2109885001584292091)“ (and Uncle Bob on [her plist](https://x.com/unclebobmartin/status/2110476094704910407))


* * *

#### Afters

* * *

-   Find me on [X](https://x.com/bentossell/), [Linkedin](https://www.linkedin.com/in/ben-tossell-70453537/), or [YouTube](https://www.youtube.com/@bentossell694)

-   Read [about me](https://bensbites.substack.com/about) and Ben’s Bites


> ###### *\* sponsors who make this newsletter possible :)*
>
> ###### *Wanna partner with us for the next quarter?*
>
> ###### *Email us at [shanice@bensbites.com](mailto:shanice@bensbites.com) or [k@bensbites.com](mailto:k@bensbites.com)*

Ben's Bites is a reader-supported publication. To receive new posts and support my work, consider becoming a free or paid subscriber.
