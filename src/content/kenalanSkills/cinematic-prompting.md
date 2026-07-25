---
title: "Cinematic Prompting: Detail Kamera & Director"
summary: "Untuk yang udah lulus 5 sesi dan mau dive ke level director. Kosakata kamera, lensa, lighting, dan composition — copy-paste siap pakai."
category: cinematic
level: advanced
status: ready
order: 1
---

Yang bedain prompt video AI "lumayan" sama yang "kerasa film" cuma satu hal: **kosakata director**. AI gak ngerti vibe abstrak. Tapi dia paham banget kalo kamu bilang "85mm portrait lens, shallow depth of field, golden hour, dolly in."

Skill pack ini ngumpulin kosakata itu. Copy, paste, modify.

---

## Shot Type Taxonomy

Spesifik ke AI mau frame seberapa dekat:

| Shot Type | Apa yang Diliat | Kapan Pake |
|:---|:---|:---|
| **Extreme Wide Shot (EWS)** | Scope landscape, subject kecil di frame | Establish lokasi, sense of scale |
| **Wide Shot (WS)** | Full body + environment | Context, blocking |
| **Medium Wide (MWS)** | Knee to head | Conversation, action |
| **Medium Shot (MS)** | Waist to head | Standard interview |
| **Medium Close-Up (MCU)** | Chest to head | Emotional dialog |
| **Close-Up (CU)** | Head and shoulders | Emotion, reaction |
| **Extreme Close-Up (ECU)** | Eyes only, atau detail object | Tension, reveal |
| **Over-the-Shoulder (OTS)** | Subject dari belakang orang lain | Conversation |
| **Two-Shot** | Dua subject di frame | Relationship |

**Copy-paste pola:** `[shot type], [subject], [lens], [lighting], [mood], [aspect ratio]`

Contoh:
```
Medium close-up of a woman holding a cup of coffee at a wooden desk,
shot on 85mm portrait lens, soft window light from camera left,
contemplative warm mood, 2.39:1 anamorphic aspect ratio,
shallow depth of field, slight film grain
```

---

## Camera Movement Vocabulary

| Movement | Apa yang Terjadi | Mood |
|:---|:---|:---|
| **Static / Locked** | Kamera diem total | Tense, voyeuristic |
| **Pan left/right** | Kamera muter horizontal di tempat | Reveal, follow action |
| **Tilt up/down** | Kamera muter vertikal di tempat | Establish height, drama |
| **Dolly in/out** | Kamera maju/mundur sejajar tanah | Emotional intimacy/distance |
| **Truck left/right** | Kamera geser horizontal | Follow walking subject |
| **Pedestal up/down** | Kamera naik/turun vertikal | Reveal, descend into |
| **Crane / Jib** | Kamera arc dari atas | Cinematic establish |
| **Handheld** | Goyangan ringan | Documentary, intimacy |
| **Steadicam** | Smooth tracking | Following through space |
| **Crash zoom** | Zoom super cepet | Shock, comedic emphasis |
| **Push in (slow zoom)** | Zoom pelan tanpa dolly | Building emotion |
| **Pull out (slow zoom)** | Zoom out pelan | Revealing context |
| **Dutch angle** | Kamera miring | Disorientasi, danger |
| **Whip pan** | Pan super cepet | Transition, energy |

**Aturan:** satu klip = satu gerakan. AI sering drift kalo dikasih combo ("dolly in + pan left + tilt up"). Pisahin per klip, gabungin di editing.

---

## Lens Choice Vocabulary

| Lens | Karakter | Cocok Buat |
|:---|:---|:---|
| **14mm ultra-wide** | Distortion ekstrem, scope luas | Landscape, surreal |
| **24mm wide** | Sense of space, slight distortion | Wide shot, environment |
| **35mm semi-wide** | Natural perspective, documentary feel | Walking-and-talking, B-roll |
| **50mm normal** | Mirip mata manusia | Standard, neutral |
| **85mm portrait** | Compress face, flattering | Portrait, interview |
| **135mm tele** | Compress background heavily | Sports, isolating subject |
| **200mm super-tele** | Compressed, voyeur feel | Hidden observation |
| **Macro 100mm** | Detail super dekat | Product detail, texture |
| **Anamorphic 50mm** | Oval bokeh, horizontal flare | Sci-fi, blockbuster |

**Tip:** `"anamorphic lens flare, oval bokeh"` = magic phrase yang langsung naik kelas output.

---

## Lighting Vocabulary

| Lighting | Karakter | Cocok Buat |
|:---|:---|:---|
| **Rembrandt** | Segitiga cahaya di pipi opposite key | Portrait klasik |
| **Butterfly / Paramount** | Cahaya frontal tinggi, shadow di bawah hidung | Beauty, glamour |
| **Split lighting** | Setengah wajah terang, setengah gelap | Drama, noir |
| **Side / Profile** | Cahaya dari samping | Mystery, sculptural |
| **Backlight / Rim** | Cahaya dari belakang subject | Separation, silhouette |
| **Silhouette** | Subject gelap, latar terang | Drama, mystery |
| **Low-key** | Dominan shadow, sedikit highlight | Noir, thriller |
| **High-key** | Dominan terang, sedikit shadow | Commercial, beauty |
| **Practical** | Cahaya dari sumber dalam scene (lampu meja, jendela) | Realisme, intimate |
| **Hard light** | Bayangan tajam, kontras tinggi | Drama, harsh |
| **Soft light** | Bayangan halus, gradient lembut | Romantic, gentle |
| **Golden hour** | Cahaya hangat low-angle | Cinematic standard |
| **Blue hour** | Cahaya biru cool | Moody, contemplative |
| **Available light** | Light source bawaan environment | Documentary, real |

**Copy-paste lighting kit untuk cinematic warm:**
```
warm Rembrandt lighting from camera left, practical lamp glow
in background, golden hour ambience, lifted shadows,
soft falloff
```

---

## Aspect Ratio & Pacing

| Ratio | Feel | Kapan |
|:---|:---|:---|
| **2.39:1 anamorphic** | Epic, cinematic, grand | Brand film |
| **2.35:1 scope** | Classic film | Mirip 2.39 sedikit lebih tinggi |
| **1.85:1 flat** | Moderate cinematic | Subtle letterbox |
| **16:9 standard** | Default web/YouTube | Most content |
| **9:16 vertical** | Mobile-first | Reels, TikTok, Shorts |

**Shot duration norma:**

| Style | Average Shot |
|:---|:---|
| Action / intense | 2-4 detik |
| Standard cinematic | 4-8 detik |
| Documentary | 6-12 detik |
| Contemplative | 10-20 detik |

**Aturan pacing:** jangan pake durasi shot yang sama 3 kali berturut-turut. Mata jenuh.

---

## Color Grade & Mood

| Look | Karakter | Kapan |
|:---|:---|:---|
| **Cinematic warm** | Orange highlights, lifted shadows | Default cinematic |
| **Teal & orange** | Klasik Hollywood blockbuster | Action, commercial |
| **Moody dark** | Crushed blacks, low saturation | Noir, thriller |
| **Vintage film** | Faded warm tint, reduced contrast | Period piece |
| **Bleach bypass** | High contrast, desaturated | Gritty drama |
| **Day-for-night** | Blue-tinted dim | Night scene shot in daylight |

**Aturan grading:**
- Shadow jangan pure black, angkat dikit (lift)
- Highlight jangan pure white, turunin dikit (roll-off)
- Konsisten di seluruh video — satu LUT/profile

---

## Director References

Sebutin nama director sebagai shorthand vibe:

| Director | Signature Look |
|:---|:---|
| **Wong Kar-wai** | Saturated color, slow motion, longing |
| **Christopher Nolan** | Practical lighting, IMAX scope, time-distorted |
| **Wes Anderson** | Symmetric centered framing, pastel palette |
| **Roger Deakins (DP)** | Naturalistic, painterly, golden tones |
| **Emmanuel Lubezki (DP)** | Natural light only, fluid long takes |
| **Hayao Miyazaki** | Painterly skies, atmospheric depth |
| **Stanley Kubrick** | Symmetric one-point perspective |
| **David Fincher** | Cool tones, locked-off cameras, precise |
| **Denis Villeneuve** | Vast scope, monolithic compositions |
| **Greta Gerwig** | Warm tones, soft window light, intimate |

**Pola:** `in the style of [director], with [signature feature]`

Contoh:
```
A medium close-up of hands typing on a vintage typewriter,
in the style of Wes Anderson — symmetric centered framing,
pastel palette, soft window light, slight film grain.
```

---

## Template Prompt Siap Pakai

### Template 1: Cinematic Product Shot (Image)

```
[PRODUCT NAME] on a [SURFACE/CONTEXT], shot at [TIME OF DAY],
85mm portrait lens, shallow depth of field, soft window light
from [DIRECTION], warm color grade with lifted shadows and
gentle highlight roll-off, slight 35mm film grain, 2.39:1
anamorphic aspect ratio, painterly editorial feel.
NEVER: flat vector, neon, white background, generic stock.
```

### Template 2: Cinematic Establishing Shot (Image)

```
Extreme wide shot of [LOCATION/SCENE], shot at golden hour
from a low angle, 24mm wide lens, atmospheric haze with dust
motes catching the warm low-angle sunlight, cinematic warm
color grade, painterly digital illustration with heavy fine
dot grain, Studio Ghibli atmospheric depth, 2.39:1 letterbox.
```

### Template 3: Cinematic Portrait (Image)

```
Medium close-up portrait of [SUBJECT], shot on 85mm lens,
Rembrandt lighting from camera left with practical lamp glow
in background, deep navy and warm dark earth color palette,
shallow depth of field, subtle anamorphic lens flare,
painterly editorial mood, 4:5 aspect ratio.
```

### Template 4: Cinematic Image-to-Video

```
[Upload base image first]

Animation: subtle motion — [SUBJECT ACTION, max 1 thing].
Camera: [ONE movement only, e.g., slow push in over 5 seconds].
Lighting stays consistent. Atmospheric dust motes drift in
the warm light. Duration 5 seconds. Cinematic 24fps.
```

### Template 5: Cinematic B-Roll Sequence

Generate 5 klip independen, stitch di CapCut:

```
Clip 1 (5s, extreme wide): [Establishing scene], slow pan left
Clip 2 (5s, wide): [Same scene, closer], static shot
Clip 3 (5s, medium): [Subject action], slow push in
Clip 4 (5s, close-up): [Detail], static shot
Clip 5 (5s, extreme close-up): [Reveal], rack focus

All clips: same lighting (golden hour), same lens character
(85mm), same color grade (cinematic warm), same atmosphere
(dust motes, warm haze).
```

---

## Audio Layering (Buat yang Edit Video)

Cinematic audio = 4 layer, bukan cuma voiceover + musik:

| Layer | Level | Isi |
|:---|:---|:---|
| **Voice / Narration** | -12 dB peak | Suara utama |
| **Music / Score** | -24 sampai -18 dB | Orkestral, ambient, dinamis |
| **Ambient / Room tone** | -30 sampai -24 dB | Suara environment |
| **Foley / SFX** | -18 sampai -12 dB | Suara aksi spesifik |

**Musik buat cinematic:**
- BPM: 60-90 (lebih lambat dari explainer standar)
- Genre: orkestral, ambient, piano, cinematic electronic
- Dinamis (crescendo, swell, jeda diam), bukan loop monoton
- **Silence 3-5 detik** di key reveal. Silence itu kuat.

Sumber musik bebas-royalti: Epidemic Sound, YouTube Audio Library (gratis), Pixabay Music (gratis).

---

## Anti-Pattern Cinematic

- ❌ Generic "cinematic, beautiful, professional" — kosong, AI tafsir bebas
- ❌ Pile-up direction ("dolly in + pan + tilt + zoom") — pilih satu
- ❌ Mention copyrighted character/film by name — AI refuse
- ❌ "8K, ultra HD, hyperrealistic" spam — bikin output plastic
- ❌ Multiple competing accent colors — pick 1 accent
- ❌ Letterbox di konten yang gak butuh (screen recording, talking head) — boros pixel

---

_Cinematic itu disiplin, bukan filter. Filter bisa ditiru. Disiplin susah ditiru._
