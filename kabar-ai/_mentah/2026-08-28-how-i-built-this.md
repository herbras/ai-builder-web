---
judul_asli: "How I built this"
sumber: "Ben's Bites"
tautan: "https://www.bensbites.com/p/how-i-built-this-21f"
terbit: 2026-08-28
jumlah_kata: 2037
status: belum-diterjemahkan
---
Hello again :)

I’m in my hometown Cardiff for the long weekend seeing family. I’m even playing padel for the first time, which is sacrilege as I’m a regular tennis player and padel mock-er. Wish me luck, I hope I don’t like it that much.

Time to rebuild my personal website. I wanted to design the thing first and hook everything up after.

My first idea was to make the site look like an agent app. Each ‘thread’ could contain something different info: about me, my investments, products I like, etc. I gave Codex an image of the BB app and asked it to build a prototype.

![](https://substackcdn.com/image/fetch/$s_!fwn5!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F142c538c-fcf3-48c1-923a-5810ea0215c6_1110x1073.png)

The first pass had threads on the left, a simple chat interface in the middle, suggested prompts and a second sidebar on the right. It had the rough shape, but a ton of design quirks I wanted to change.

My AGENTS.md has an instruction to always create 3 versions of designs I can flick through - these were mostly ‘themes’ in this instance (I should tweak my instructions). I took a screenshot of the best option, dropped it into tldraw and annotated it.

![](https://substackcdn.com/image/fetch/$s_!Bv1z!,w_2400,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F862014c2-d4ed-419e-921f-c6997c13a521_9092x3977.png)

Attached the screenshot (and the original file location) back to Codex to fix.

![](https://substackcdn.com/image/fetch/$s_!lhcf!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc1d27f3c-ba3f-47a9-9401-dc2080af6b8f_1110x1073.png)

I sent the annotated screenshot back with a short instruction to implement the changes. That was the loop for most of this session: look at whats made, draw over my feedback, then send it back. I did this a couple more times.

I think Claude models are better at inferring intent from design work where GPT is more rigid so it needs more specific feedback for tweaks.

Then I tried a design-review skill made by Emil Kowalski, a designer whose work I like. I generally don’t like agents calling a skill unless I specifically ask for it so I have my agents disable that on all my skills.

Just say something like:

“Make sure skills are not model-invoked and only user-invokable.”

![](https://substackcdn.com/image/fetch/$s_!WeDB!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd3a3c43c-55df-40ac-9e8a-53364e8b9737_1110x1073.webp)

Then a few more back and forth tweaks. But it got to a pretty good place I think.

![](https://substackcdn.com/image/fetch/$s_!zkIh!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F34dfc0e0-b408-4572-8027-f009ce45c96c_3164x1946.png)

## Putting the content in files

I wanted every thread on the site to get its content from it’s own Markdown file so I could easily change content in those files instead of trawling through a bunch of code.

Markdown is plain text with a small amount of formatting. A heading starts with a `#`, for example.

And I wanted everything saved in a folder ~/repos/bentossell - but I forgot I already had a project for my current personal website, but I hadn’t said that… The agent found the existing project and started creating a new version around it.

But I wanted to just replace the old with the new.

Then I went mobile (kids!) so wanted the site deployed to a url that I could visit. I use here.now for most of my quick builds - anything that isn’t a big app with data moving in/out, a database and things like that. I’m an investor in the company…but this is not sponsored. I invest in tools I want to use.

But you just give your agent the instructions, it installs a skill then publishes any sites for you. And you can of course get a paid account for persistent urls and custom domains. More on that later.

![](https://substackcdn.com/image/fetch/$s_!FIw-!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F36222d68-ac9d-4f14-a238-ef2e330b548d_1110x1073.png)

![](https://substackcdn.com/image/fetch/$s_!4fMZ!,w_2400,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7e806279-c0ae-4297-9769-c4bf2b3b846e_3312x1752.png)

**Localhost and deployment**

When an agent builds a website, its on ‘localhost’. It’s ‘local’ in that it’s only available on your computer. No one else can see it, nor can you from your phone.

Deploying hosts a copy of the site on a server with a public address, so you can open and share like other websites.

![](https://substackcdn.com/image/fetch/$s_!KhKe!,w_2400,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F110f6d62-29eb-48cb-91a6-610e8ea2003e_4422x1854.png)

**Static and dynamic sites**

My site is static. Everything shown on the page is in the files.

A dynamic site pulls information from somewhere else, such as an API or database. If you like a post and the site remembers your choice, something must save that information and return it later.

Like my manic agent session walkthroughs?

[Share](https://www.bensbites.com/p/how-i-built-this-21f?utm_source=substack&utm_medium=email&utm_content=share&action=share)

## Scope-creep

I ran another design review, this time focused on animation, and asked the agent to address the findings.

Then made a to-do file and grouped ideas by complexity. Some were minor interface fixes. Others changed the project: add a real AI model, let visitors send messages, show real thinking and tool calls, and create artifacts or canvas previews inside the site.

![](https://substackcdn.com/image/fetch/$s_!51N9!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F35818066-3337-4873-bccc-15d33032ad3c_2944x1946.png)

I had Codex use a different agent, Droid, to run some of the work with Grok because I was not getting what I wanted from the GPT models on the interface. When it finished, I asked it to save (commit) and redeploy everything.

![](https://substackcdn.com/image/fetch/$s_!oFAk!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd85f052d-f654-4eb3-aca5-236e75fe2de5_1828x1928.png)

By about 10pm, I had a long list of things the site could become. It could let people install a skill. It could contain real agent chats. I started creating an animated pet, my dog Nero, that could be dragged around and animate. Scope creep.

![](https://substackcdn.com/image/fetch/$s_!9SsK!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5bda3785-5cd5-4fd8-b695-940da7ca9174_1828x1928.png)

I slept on it and hated the whole thing.

It was too complicated for a personal site. If I made it look like a real agent, I would want to make it a real agent. There would always be another button, interaction or easter egg to add.

The concept is something I love but I’ll save it for another build in the future. So I scrapped it.

I often don’t know what I want until I can see and use a version of it. This is why my design instructions usually ask for three versions. I need to feel the differences. Sometimes that shows me the right direction; sometimes it shows me that the whole direction is wrong. Both equally helpful, usually 😅.

## Starting again with a canvas

Before the agent-interface idea, I had thought about making the site feel more like a canvas.

You’ll have noticed I’m using tldraw a lot for explaining my sessions so thought I could make my website more ‘canvas-y’.

![](https://substackcdn.com/image/fetch/$s_!VWyl!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F4ee35153-8527-41be-be2e-1635347e8f1b_1828x1215.png)

I made a rough mock-up with handwritten notes and small previews. Hovering over a piece of text could reveal an arrow or annotation.

![](https://substackcdn.com/image/fetch/$s_!dFM1!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F16c17b9c-ebea-4bcb-9d07-3c1f67c15ccf_2204x2043.png)

I’d seen a personal site (shoutout [Daniel White](https://www.danielwhite.uk/)) that used a file-tree structure as a timeline. It showed current and previous work as nested items. That’s cool, let’s ‘borrow’ it.

![](https://substackcdn.com/image/fetch/$s_!geuv!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc911edf1-0f90-4c04-91d0-d87c5e0b7ae7_1258x730.png)

It made three versions of the new direction. Let’s just say I wasn’t that impressed.

![](https://substackcdn.com/image/fetch/$s_!Te36!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd377ce81-ee17-4bbf-9545-9cd86ca6ec11_1828x1928.png)

Then I got back into screenshots and annotations tweaking small design implementations and how it felt (should things auto-expand, be collapsed, smoothness of the open/close etc).

I moved all the page content into Markdown again, then removed the old agent-interface files and the unused animation frames for the dog (sorry Nero!).

![](https://substackcdn.com/image/fetch/$s_!IUxJ!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F52278f97-49b6-4438-8621-16f1129ca762_1828x1928.png)

## Putting it on my domain

I deployed (published) the simpler version with here.now. This time I wanted it on bentossell.com rather than a temporary address. My domain is managed through Vercel, so I told the agent to use Chrome, add the domain in here.now and update the DNS records in Vercel.

![](https://substackcdn.com/image/fetch/$s_!s2PM!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F3e61ce67-bae4-48d5-b7a8-c6e5d7e86290_1828x1928.png)

![](https://substackcdn.com/image/fetch/$s_!Acq2!,w_2400,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F200c1242-4027-45d9-bbe7-1c86f7c5c57b_5679x1526.png)

**Domains and DNS**

A domain such as bentossell.com is a memorable address. DNS records tell browsers which server should answer when someone visits that address. When those records change, the update can take time to change.

The agent handled the setup and the site was live. It took about 20 minutes for the domain change to settle, which is normal when a website starts pointing somewhere new.

> I checked whether here.now needed the project to be on GitHub. It didn’t. The agent published the files directly from the local project folder to here.now. It creates a site, uploads the local files and then makes that version live.
>
> I still used Git for version history. A commit = a saved version. But if you ‘push’ those commits, they get sent to your GitHub repo. Useful for keeping a copy of the code and seeing how it changed, but not needed for this deployment.

## Giving the simple site some character

The new site was deliberately more basic, so small details made a bigger difference. I drew a little mascot in the canvas and had seen another personal site with a character bouncing across the top of the page. I wanted mine to waddle around in the same way.

![](https://substackcdn.com/image/fetch/$s_!uhiq!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fae7b1aa0-e904-4099-b4cc-9cf684c42532_1828x1928.png)

This is from [Noah’s site.](https://noahfarrar.com/)

![](https://substackcdn.com/image/fetch/$s_!2yEh!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5f8707ee-d3d7-4745-9ff0-a924cb281912_1584x1478.png)

The first animation looked rough. Its eyes needed to sit behind the rest of the face. The arms disappeared. The image flipped at the edge of the screen, which looked strange, so I asked it to walk sideways like a crab instead. I adjusted the legs, size and shadow, then asked the agent for ways to improve the basic animation.

![](https://substackcdn.com/image/fetch/$s_!nQjm!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb300a872-4b51-4aa3-999e-f0a415768239_2143x1356.png)

I added keyboard controls. The up arrow makes the mascot jump; left and right make it move faster. Hovering reveals a small tooltip, and clicking it does something useful rather than treating the character as decoration. I also used the mascot as the site favicon: the small image shown beside a page title in a browser tab.

![](https://substackcdn.com/image/fetch/$s_!TKd1!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ff5f2b30c-5493-448c-b34a-7e8ab6bc3ef7_1828x1928.png)

I still liked the annotations from the first canvas idea. Rough Notation is a small library that draws animated underlines, boxes, circles, highlights and brackets around parts of a web page. I had seen another site use brackets with handwritten explanations and wanted to try the same thing.

I drew over another screenshot to show where a bracket should sit and what it should explain. One marks the Markdown formatting. Another points out that a section can expand. On a smaller screen, the text has to move below the content instead of being squeezed beside it

![](https://substackcdn.com/image/fetch/$s_!WAAQ!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F1f601ff3-b81f-44cc-b2de-e765e93ab086_711x723.png)

The first responsive version still had problems. Expanding a section was faster than its bracket animation. Some brackets stretched far beyond the content. I annotated those details and asked for the bracket to stop at the content width. I narrowed the page, cleaned up the animation and deployed again.

Later that evening I added light and dark themes. I normally use one icon to switch between them, but then I questioned whether the switch needed to exist at all. I removed it and let the site follow the visitor’s system setting.

## Where it ended up

The current site is much simpler than the first one. Content lives in files I can edit. The tree can expand, the annotations move with it and the mascot wanders across the top.

There’s still things I want to add. The difference is that each addition now has room to matter. In the agent-interface version there were so many controls that I could have spent forever adding Easter eggs and interactions without improving what the site was for.

A lot of the session was small back-and-forth work on the interface.

That is how the site was rebuilt: one complete direction, a night away from it, then a second direction worked out through screenshots, annotations and many small changes.

![](https://substackcdn.com/image/fetch/$s_!GjCp!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fcee4c3df-b79e-45f7-a7d0-7684153e144f_3164x1946.png)

See for yourself - [bentossell.com](https://bentossell.com)

I know many of you are shouting ‘the agent design was way better’ - yeah, I know. But as with every previous version of my personal site, I’ll pretend to update it regularly and then leave it for dust. The agent interface I want to use in another project and spend an inordinate amount of time and tokens making it great.

If you’re that annoyed, I encourage you to make yours an agent interface and show me 😊

The point of me sharing these sessions is because I’m still learning but I know enough to build pretty much anything I want to (it may take some time and swearing). And I want to show that I’m not doing anything special to get these agents to do stuff for me. It’s just figuring out what things are.

Get good at the thing while doing the thing.

The last few posts have been pretty basic stuff but I’ve got much bigger builds in the works and I plan to keep sharing what I build and how the digital sausages are made.

* * *

### Behind the scenes

Enjoy your weekend!

Feel free to comment with any questions.

[Subscribe now](https://www.bensbites.com/subscribe?)

* * *

-   Find me on [X](https://x.com/bentossell/)

-   Read [about me](https://bensbites.substack.com/about) and Ben’s Bites
