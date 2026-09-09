---
judul_asli: "The first GPT-6 model"
sumber: "Ben's Bites"
tautan: "https://www.bensbites.com/p/the-first-gpt-6-model"
terbit: 2026-09-08
jumlah_kata: 966
status: belum-diterjemahkan
---
Hey folks,

So [Astra is out](https://openai.com/index/gpt-6-astra/) and, in my experience, a token-hungry monster of a model… I was playing around with it over the weekend and burned through 4Bn tokens and built…nothing really.

I also wasted my banked resets too and feel annoyed at myself for just throwing all sorts of requests at it (long-running and short).

I don’t know yet if it feels to me like a huge capability leap but every time a new model comes out I always think it must be my skill issue. I’ve seen some awesome demos on X of people building insane looking things (seems like everyone is building 3d worlds and games?).

Two things I one-shot that I’ll share because I’m not sure what to do with them yet:

![](https://substackcdn.com/image/fetch/$s_!BNF2!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7bc26220-0715-48e6-8949-109834159d06_1893x1379.png)

‘[forgotten devices](https://spicy-cherry-q2e9.here.now/night.html)’ - these images were created by the image generation tool (which is pretty nuts!). My idea was to have a bunch of these and then you could click and play with each one (if I had any tokens left).

p.s. you can see in the bottom left the 3 version my agent made (I always have 3 versions created when starting an idea so I can feel out which direction I like best).

![](https://substackcdn.com/image/fetch/$s_!E-oz!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa6f2f25a-8ffb-48a5-8577-719963d4c5a7_1893x1379.png)

‘[world radio](https://centered-saddle-z5fb.here.now/)’ - an old ipod interface that plays radio stations live from around the world. Not sure what I was going to do here but it works pretty well (some rough edges like the top button wtf?! 😂 )

I’m going to spend some time this week trying to figure out some of the better ways to work with Astra (other than letting it use tons of tokens), and I’ll let you know my experience.

* * *

### Headlines

Astra is the start of the GPT-6 family. It [smokes ARC-AGI-3](https://arcprize.org/blog/astra), scores the highest on [Zapier’s AutomationBench](https://x.com/wadefoster/status/2095596405620441591) and costs the same as Fable 5.1. Though it’s a spiky model, it’s not consistently great.

> It is a show horse, not a workhorse - [Kieran Klaassen](https://x.com/kieranklaassen/status/2095594035033563178)
>
> I both love and absolutely detest this model - [Theo](https://x.com/theo/status/2097192907023458473)

But I’m hopeful because this was exactly the case with the GPT-5 release. By the time we got to GPT-5.3, i.e. in a few months, that model was consistently great.

Astra can [draw a portrait in Canva](https://x.com/iam_zachi/status/2095992132620136677) - yes, the way you and I would draw using a computer (but obviously much better). Its computer use is [fast enough to play piano](https://x.com/iam_zachi/status/2095992132620136677).

Other things people are doing with Astra:

-   [Rebuilding Manhattan](https://x.com/mattshumer_/status/2095609734845927525) in Unreal Engine.

-   [Generating UIs](https://x.com/MSchwaibold/status/2096059496812716307) autonomously.

-   3d printing a [custom shower-drain part](https://x.com/DanielGri/status/2096852983468216790).

-   [Identifying sounds from spectrograms](https://x.com/maxxrubin_/status/2096892510241268094) (i.e. pictures with sound frequencies)

-   and [dozens](https://x.com/skirano/status/2095595932335170031) of [examples](https://x.com/skirano/status/2095648379455861054) of modelling [real-life products](https://x.com/ty_kra_lab/status/2096013228090245181) in Blender or similar tools.


Also, in Codex, Astra can now [ask questions without waiting for the answers](https://x.com/theo/status/2096087433540743381). It carries on with everything that doesn’t need your answer (or where the answer can be assumed), and uses your reply without losing track of the original task.

OpenAI also said it has reached its **[automated research intern goal](https://x.com/BorisMPower/status/2096636824148181334)**. These agents can tackle research tasks that would take a skilled person several days, while humans set the direction and judge the results. The next target is [an automated AI researcher by March 2028](https://openai.com/index/research-acceleration-view-inside-openai/).

You should soon be able to **[change the way Claude Code behaves](https://x.com/bcherny/status/2095590515765060076)**. Anthropic is testing a way to extend its functionality by letting Claude Code write plugins that can change the interface, log actions or restrict what agents are allowed to do. It hasn’t shipped yet, and the Claude Code team is looking for feedback.

**Inworld built Realtime TTS-2 for the next wave of consumer apps.** That takes three things: text-based voice design, sub-100ms latency at P99, and one voice identity across 200+ languages. **[Learn how to give your AI apps a voice](https://inworld.ai/realtime-tts-2?utm_source=bensbites&utm_medium=paidemail&utm_campaign=bensbites-tts-2).**\*

* * *

[Share Ben's Bites](https://www.bensbites.com/?utm_source=substack&utm_medium=email&utm_content=share&action=share)

* * *

### My feed

-   ChatGPT Work can [learn your writing style](https://x.com/ChatGPT/status/2097018264048251309) from your emails, messages and files.

-   Hold Shift and drag to [convert files on your Mac](https://x.com/th2049/status/2097015553508725184) with Tangerine.

-   [An Alien Mind](https://openai.com/index/an-alien-mind/) - Jakub Pachocki (OpenAI’s Chief Scientist) on keeping AI’s future in human hands.

-   [Using Blender with coding agents](https://til.simonwillison.net/llms/blender-coding-agents-macos) on macOS.

-   Agents can now [control a physical iPhone over USB](https://x.com/swmansion/status/2096974561971523981).

-   [SuperAstra](https://x.com/scottastevenson/status/2096972908828426747) - Editing Super Nintendo games live.

-   [Cibby](https://x.com/flarup/status/2094802255304155517) - an app for people who collect physical games.

-   [Doodle Shooter](https://x.com/EvanMilenko/status/2095684248220881049) (loved playing this) and [put yourself in Smash 64](https://x.com/turtlesoupy/status/2095885429828382955).

-   A skill to [make web apps feel native in iOS Safari](https://x.com/joebell_/status/2095900016367800498).

-   A [writing plugin](https://x.com/kplikethebird/status/2095205553232351614) that interviews you, critiques drafts and saves what you learn.

-   [Factory’s CEO](https://x.com/SabrinaHalper/status/2095515911109177799) on who to hire when AI writes the code.

-   Uzu by Mirai [runs local models 2-3x faster](https://x.com/trymirai/status/2095533045453337036) on Apple Macs. (I’m an investor)

-   Baseten is starting [an open-source AI research lab](https://x.com/baselabs/status/2095561531400540623).

-   Codex has changed my [life as a solopreneur](https://x.com/jonnym1ller/status/2095646368165769285).

-   A [maths hackathon](https://mathathonchallenge.com/) with 40 hours and $2M+ in AI credits.

-   Your old agent instructions may be [holding Astra back](https://x.com/pvncher/status/2095991462416490862).

-   Seven agents, $300 each, 72 hours, and a race to [make money](https://www.bottlenecklabs.com/blog/benchmarking-7-autonomous-businesses).

-   [Mistral raised €3B](https://mistral.ai/news/mistral-makes-sovereign-open-weight-ai-to-frontier/) at a valuation above €21B, led by Samsung.

-   Entries for new maths work - [one from Astra](https://github.com/openai/PrimeGaps186) and [another from Claude](https://www.anthropic.com/research/formalizing-fermats-last-theorem).


* * *

[Subscribe now](https://www.bensbites.com/subscribe?)

* * *

#### Afters

check the replies and quote tweets for this - so many wonderful personal websites!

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
