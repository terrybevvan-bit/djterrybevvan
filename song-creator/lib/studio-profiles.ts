export type IntroBars = 16 | 32;
export function djArrangement(introBars: IntroBars = 16) {
  return {
    intro: `${introBars}-bar instrumental DJ intro: bars 1–8 steady four-on-the-floor kick only; bars 9–${introBars} add crisp hats and restrained genre-appropriate percussion. No vocals, ad-libs, bass, pads, arpeggios, melody or cinematic swells.`,
    outro: "32-bar instrumental DJ outro: progressively remove vocals, leads, arpeggios, pads and bass; final 8 bars steady kick and light hats only. Clean rhythmic ending, no fade.",
  };
}
export function djStyle(sound: string, introBars: IntroBars = 16) {
  const a = djArrangement(introBars);
  const structure = `${a.intro} ${a.outro} `;
  const available = 1000 - structure.length;
  const trimmed = sound.slice(0, available);
  const end = trimmed.lastIndexOf(" ");
  return structure + (sound.length > available ? trimmed.slice(0, end) : sound);
}

export type Genre = keyof typeof profiles;
export const profiles = {
  melodic: {
    suno: { weirdness: 30, styleInfluence: 80, variety: "Normal" },
    banner: "EMOTIONAL VOCALS · ATMOSPHERIC TEXTURES", arrangementTitle: "Space to mix. Space to feel.",
    name: "Melodic House", label: "RÜFÜS-inspired melodic house", detail: "Atmospheric · emotional · 122 BPM",
    headline: "a feeling.", intro: "Turn what’s on your mind into a song worth getting lost in.",
    placeholder: "A person. A memory. Something you never got to say…",
    seeds: ["Loving her from a distance, but choosing my own path.", "Finding myself again on a dance floor at sunrise.", "Two people learning to come back to each other slowly."],
    style: "Atmospheric melodic house, 122 BPM, warm rolling bass, lush synth pads, evolving analog arpeggios, organic percussion, spacious live drums. Intimate yearning male vocals, restrained verses, bittersweet soaring chorus.  Slow cinematic builds, two spacious emotional breakdowns, expansive melodic drops. ",
    lyricDirection: "English lyrics by default, unless the idea requests another language. Intimate yearning male vocals, concrete human details, emotional honesty, restrained verses and a memorable singable hook. About 180–280 words. Follow the idea without assuming every song is a breakup.",
    artDirection: "Deep midnight blue, warm amber light, atmospheric photographic texture, spacious cinematic composition, quiet emotional depth. Adapt imagery to the actual song.",
    theme: "emotional connection and distance", breakdown: "two spacious emotional breakdowns", footer: "Made for the moments between holding on and letting go."
  },
  latin: {
    suno: { weirdness: 25, styleInfluence: 85, variety: "Normal" },
    banner: "SPANISH VOCALS · LATIN PERCUSSION", arrangementTitle: "Room for rhythm. Room to move.",
    name: "Latin House", label: "Latin house · club grooves", detail: "Percussive · sensual · 126 BPM",
    headline: "a rhythm.", intro: "Give your story a Latin pulse. A little heat, a deep groove, a hook that stays.",
    placeholder: "A late-night connection. Dancing for yourself. Letting everything go…",
    seeds: ["I came to dance, feel the bass and forget what everyone thinks.", "A stolen glance across the dance floor; no promises, just tonight.", "Letting go of yesterday and moving into the sunrise."],
    style: "Latin house, 126 BPM, punchy four-on-the-floor kick, thick rolling bass, syncopated congas, bongos, timbales, shakers and crisp claps. Rhythmic piano montuno accents, subtle nylon-string guitar, hypnotic club groove. Sultry confident female Spanish vocals, playful spoken phrases, sparse call-and-response hooks and chopped vocal drops.  Two spacious percussion-led breakdowns, long tension risers, high-pass sweeps and a short silence before heavy groove-led drops.  House rhythm throughout, no reggaeton dembow beat.",
    lyricDirection: "Natural idiomatic Spanish lyrics by default; follow another language or bilingual request when explicitly stated in the idea. Confident sultry female delivery, playful rhythmic phrasing, sparse catchy repeated hooks, short verses, tasteful sensuality when appropriate to the idea. About 100–180 words excluding directions. Preserve Spanish accents. Avoid forced rhymes, stereotypes and stock Spanish catchphrases. Respect the user's actual theme, including emotional themes. Keep section directions in English for Suno.",
    artDirection: "Sophisticated Latin-house record sleeve, warm coral and amber with deep teal and midnight shadows, tactile photographic texture, sensual nightlife energy, rhythmic light and spacious composition. Base the scene on the song, avoid cultural caricatures, flags and generic tourist imagery.",
    theme: "freedom on a late-night dance floor", breakdown: "two spacious percussion-led breakdowns", footer: "A little heat. A deep groove. Your story."
  } ,
  tech: {
    suno: { weirdness: 35, styleInfluence: 85, variety: "Normal" },
    banner: "RAP · SPOKEN WORD · CLUB GROOVES", arrangementTitle: "Hip-hop attitude. Tech-house pulse.",
    name: "Hip-Hop Tech House", label: "Tech house · hip-hop attitude", detail: "Rolling bass · spoken hooks · 128 BPM",
    headline: "a punchline.", intro: "A club story, a little swagger, or something ridiculous. Put it on a heavy groove.",
    placeholder: "Lost something in the club? Just here for the DJ? Give me a story, a rap idea or a funny hook…",
    seeds: ["Searching the entire club for my sunglasses while they’re on my head. Dry spoken delivery and a funny reveal.", "Fifty-three, a cold beer, nothing to prove. Short hip-hop verses, cheeky ad-libs and a dirty tech-house groove.", "Everyone is posing for their stories. I’m here for the bass. Spoken-word hooks with a few vinyl scratches."],
    style: "Underground tech house, 128 BPM. Punchy four-on-the-floor kick, chunky rolling sub-bass, shuffled hi-hats, crisp claps, funky percussion and gritty synth stabs. Hip-hop attitude, rhythmically tight short rap verses or cheeky dry spoken-word hooks, sparse call-and-response and clipped ad-libs. Occasional brief vinyl scratches and vocal chops between phrases. Tech-house groove stays dominant; no halftime trap beat, no boom-bap switch.  Two spacious breakdowns, long tension risers, high-pass sweeps, short pre-drop silence and bass-heavy groove drops. ",
    lyricDirection: "English by default, follow requested language and voice. Confident conversational delivery with hip-hop rhythm. Choose dry spoken word, short rap verses or a light mix to suit the idea; honor explicit delivery requests. About 100–180 words excluding directions, sparse repeated hooks and long instrumental space. For funny ideas, use specific everyday club mishaps, cheeky banter, setup and a clear punchline before a drop. Do not force jokes into serious ideas. Occasional tasteful ad-libs in parentheses and brief bracketed vinyl scratch cues between sections, never every line; omit them if requested. Use original lyrics, no recognizable sampled quotes, no forced slang or generic rap clichés. Keep rap phrasing locked to the house pulse, never turn it into a full hip-hop track. The vocal hook is the chorus, not a big sung pop chorus.",
    artDirection: "Bold underground tech-house record sleeve with hip-hop editorial attitude. Gritty flash photography, deep black, acid lime and electric violet club lighting, subtle grain, striking readable typography. For humorous songs, build a clear visual joke from the actual story; for confident or serious songs use the matching mood. No caricatures, no brand logos, no generic luxury-rap imagery. Include the exact track title and Terry Bevvan.",
    theme: "a cheeky late-night club story", breakdown: "two spacious groove-led breakdowns with short spoken or rap setups", footer: "A heavy groove. A little attitude. Nothing to prove."
  } ,
  summit: {
    suno: { weirdness: 25, styleInfluence: 90, variety: "Off" },
    banner: "VOCAL HOOKS · EUPHORIC CLUB ENERGY", arrangementTitle: "Build the tension. Feel the release.",
    name: "John Summit", label: "John Summit–inspired house", detail: "Driving · euphoric · 128 BPM",
    headline: "a rush.", intro: "Turn a late-night feeling into a big vocal hook, a driving groove and a euphoric release.",
    placeholder: "A magnetic connection. Losing yourself in the night. One more sunrise together…",
    seeds: ["I know this connection won’t last, but tonight I don’t want to let go. Emotional female vocal, euphoric drop.", "After months of feeling numb, the dance floor makes me feel alive again. Big melodic release and a driving bassline.", "One more night, one more sunrise, no promises. Darker tech-house groove with a short hypnotic vocal hook."],
    style: "Driving melodic tech house, 128 BPM, punchy four-on-the-floor kick, deep rolling syncopated bass, tight shuffled hats and crisp claps. Hypnotic synth plucks, expansive minor-key chords, atmospheric pads and bright melodic leads. Soulful expressive female lead, intimate short verses, one memorable repeated vocal hook. Dark late-night tension opening into euphoric melodic release. Club-focused groove and polished low end. Two spacious breakdowns, long risers, high-pass sweeps, brief pre-drop silence and powerful bass-led drops.  Leave room between vocal phrases; no dense pop arrangement.",
    lyricDirection: "English lyrics by default, follow requested language and voice. Soulful expressive female vocals unless otherwise requested. About 140–220 words excluding directions, short intimate verses and a clear repetitive sung hook, not rap by default. Themes follow the idea: attraction, escape, emotional vulnerability, freedom, late-night connection or the user's own story. Contrast longing in breakdowns with release in drops. Concrete fresh imagery, conversational singable words, no generic festival slogans or copied lyrics. Can lean darker and more tech-house or more melodic and euphoric according to the idea. Describe musical traits in the generated Suno prompt; never include artist names or ask to copy an existing track or singer's exact voice.",
    artDirection: "Original cinematic melodic-tech-house sleeve, electric cyan, cobalt blue and deep violet with bright white light, late-night energy opening into a luminous dawn. Emotional spacious composition and subtle photographic motion, imagery tailored to the song. Refined readable title typography and Terry Bevvan artist name. No likeness of John Summit, no artist logos, no imitation of existing sleeves, no extra artist names.",
    theme: "late-night connection and euphoric release", breakdown: "two spacious vocal-and-pad breakdowns building into driving melodic drops", footer: "Late-night tension. First-light release. Your sound."
  } ,
  hugel: {
    suno: { weirdness: 30, styleInfluence: 90, variety: "Off" },
    banner: "LATIN / AFRO PERCUSSION · HYPNOTIC HOOKS", arrangementTitle: "Let the percussion lead.",
    name: "HUGEL", label: "HUGEL-inspired Latin / Afro house", detail: "Hypnotic · sun-warmed · 124 BPM",
    headline: "a pulse.", intro: "A hypnotic vocal, warm bass and layered percussion. Give the night a little heat.",
    placeholder: "A slow-burning attraction. Dancing without explanation. A moment that lasts until sunrise…",
    seeds: ["She came alone and is dancing for herself. A confident Spanish female hook, sparse words and a deep percussion groove.", "We don’t speak the same language, but neither of us wants to leave. Sultry call-and-response over Latin and Afro-house drums.", "One last dance before the boat leaves. Bittersweet Spanish vocals, warm bass and hypnotic sunset percussion."],
    style: "Latin / Afro house, 124 BPM. Deep warm rolling bass, steady four-on-the-floor kick, interlocking congas, bongos, shakers, syncopated hand percussion and crisp claps. Hypnotic syncopation, spacious earthy groove, subtle nylon-string guitar or muted piano accents. Sultry confident female Spanish vocal, short memorable chant, intimate spoken phrases and sparse call-and-response. Percussion and bass lead; long instrumental passages between vocal hooks. Two spacious percussion-led breakdowns, gradual filter tension, brief pre-drop pause, deep groove-driven drops.  Warm sunset energy becoming a dark intimate club groove. No reggaeton dembow beat or oversized festival synth drop.",
    lyricDirection: "Natural idiomatic Spanish by default; honor requested language, bilingual delivery and voice. Sultry confident female delivery unless otherwise requested. About 80–140 words excluding directions, fewer words than a pop song, short repeated vocal hook, conversational fragments and space for percussion. Follow the user's story with believable details; desire, freedom and connection are possibilities, not mandatory themes. Use natural cadence rather than rhyming couplets; avoid stock Latin catchphrases, fake accents and cultural caricatures. Call-and-response can appear briefly, but no dense verse or default rap. Keep English bracketed arrangement directions. Describe sound traits in the Suno prompt without artist names, copied melodies, existing lyrics or requests for an exact singer's voice.",
    artDirection: "Original sophisticated Latin / Afro-house sleeve, deep ocean teal, burnt orange and warm gold, tactile photographic grain, intimate sunset-to-night atmosphere, rich shadow and restrained natural light. Suggest rhythm and sensuality through composition; tailor the scene to the song. Clean readable title and Terry Bevvan branding. No likeness of HUGEL, no existing artist logos or copied sleeves, no cultural stereotypes or tourist clichés.",
    theme: "a slow-burning dance-floor connection", breakdown: "two spacious percussion-led breakdowns with sparse vocal responses", footer: "Warm bass. Hypnotic percussion. Your own rhythm."
  } ,
  cali: {
    suno: { weirdness: 25, styleInfluence: 90, variety: "Normal" },
    banner: "CALI HEAT · SPANISH HOOKS · DANCEFLOOR ENERGY", arrangementTitle: "Turn up the heat. Keep it moving.",
    name: "Cali Latin House", label: "Cali, Colombia · dancefloor heat", detail: "Upbeat · sensual · 128 BPM",
    headline: "a spark.", intro: "Hot Cali nights. Playful Spanish hooks. A house groove that keeps your body moving.",
    placeholder: "A glance across a packed Cali dance floor. Close dancing. That one person you want another song with…",
    seeds: ["A woman catches my eye in a hot Cali club. She takes my hand before I can say anything. Playful Spanish call-and-response, pure dancefloor chemistry.", "She’s out with her friends, dancing for herself. Confident, sexy Spanish female vocals, piano montuno and a driving house drop.", "We said one dance. Now my friends are outside and neither of us is leaving. Sensual Spanish hook, cheeky spoken ad-libs and hot Cali nightlife energy."],
    style: "Upbeat Latin house, 128 BPM. Driving four-on-the-floor kick, chunky rolling bass, crisp claps and shuffled hats. Cali salsa-inspired syncopation: lively congas, timbale fills, cowbell, shakers, rhythmic piano montuno and short brass accents. House groove stays dominant. Confident sensual female Spanish vocals, playful spoken phrases, short infectious call-and-response hook, occasional intimate ad-libs. Hot crowded dancefloor energy, teasing tension and joyful release. Sparse vocals with long instrumental groove passages.  Two percussion-led breakdowns with piano accents, brief pre-drop pause, energetic bass-and-percussion drops.  No reggaeton dembow, no switch to a full salsa arrangement.",
    lyricDirection: "Idiomatic Spanish by default; honor requested language, bilingual delivery and voice. Confident sensual adult female lead unless otherwise requested. Upbeat, playful, flirtatious and danceable; express chemistry through small believable actions, teasing dialogue, proximity and movement rather than generic declarations. About 100–160 words excluding directions. Short conversational verses, a catchy rhythmic hook, brief call-and-response and optional sparse spoken ad-libs. Leave substantial space for the groove. Cali, Colombia nightlife is the setting when it fits the idea, not a requirement to name-drop the city in every song. Use Colombian phrasing sparingly and naturally; no fake accents, forced slang or cultural stereotypes. Follow the actual story. Keep English bracketed section directions. Avoid neat AA/BB rhymes and repetitive -ar/-ón endings; favor natural cadence, repetition and occasional internal rhyme. Original lyrics and musical traits only, no artist imitation or copied hooks.",
    artDirection: "Original vibrant Latin-house cover evoking an intimate, electric night in Cali, Colombia. Hot coral, fuchsia and amber against deep burgundy shadows, cinematic flash photography, sensual adult dancefloor movement, close details and tactile grain. Stylish, confident, playful nightlife energy; tailor imagery to the song. Clear readable exact track title and Terry Bevvan artist name. No extra text, logos, flags, cultural caricatures or generic tourist postcards.",
    theme: "playful chemistry on a hot Cali dance floor", breakdown: "two percussion-led breakdowns with rhythmic piano accents", footer: "Cali heat. Playful chemistry. One more dance."
  } ,
  underground: {
    suno: { weirdness: 30, styleInfluence: 95, variety: "Off" },
    banner: "AFTER HOURS · SPARSE HOOKS · DIRTY GROOVES", arrangementTitle: "Build the tension. Let the bass answer.",
    name: "Underground Tech House", label: "Underground tech house · after hours", detail: "Dark · hypnotic · 128 BPM",
    headline: "an obsession.", intro: "One hook that won’t leave. A slow climb in tension. A dirty groove deep into the after hours.",
    placeholder: "A whispered challenge. A strange encounter at 4 a.m. A few words you can’t get out of your head…",
    seeds: ["The lights come on, but nobody moves toward the door. A dry spoken hook, dark rolling bass and a huge tension build into a dirty, controlled drop.", "Someone leans in and says: don’t look yet. Build a teasing, memorable hook around that moment, with lots of instrumental space.", "My phone keeps vibrating in my pocket. I leave it there. Sparse intimate vocals over a gritty after-hours groove; one hook that keeps returning."],
    style: "Dark underground tech house, 128 BPM.  Tight four-on-the-floor kick, rolling syncopated sub-bass, shuffled hats, dry claps, metallic percussion, gritty stab accents, restrained acid texture. After-hours basement atmosphere. Sparse dry spoken or half-sung vocals, one catchy short recurring hook, brief verse fragments; more vocal presence than a dub mix. Long instrumental grooves. Two breakdowns; final build is climactic: layered percussion, rising filter tension, high-pass sweep, accelerating restrained snare roll, hook tease, one-beat silence. Dirty controlled drop: full kick, saturated bass and one gritty stab; groove-led, no maximal EDM leads or chaotic distortion. ",
    lyricDirection: "English by default; honor requested language and voice. Sparse dry spoken or low half-sung delivery with intimate after-hours character. About 60–100 vocal words including repetitions, excluding directions. One irresistible 3–7-word hook with a clear rhythmic identity, repeated strategically across 3–4 appearances, plus two tiny verse fragments of 1–3 lines each. Enough vocal identity to feel like a song, not a near-instrumental dub; no full rap verses or big sung pop chorus. Ground the hook in the user's idea, with specific conversational details, natural uneven phrasing and no forced end rhymes. Keep long instrumental spaces and silence around the hook. Two breakdowns, with the final build reaching a clear climax through increasing percussion, filter tension and a hook tease before a one-beat cut. Drop into dirty, weighty, controlled bass and drums rather than frantic effects. No commercial party slogans, festival countdowns or mandatory sexual themes. Use the selected DJ arrangement in English bracketed directions. No vocals or ad-libs in either mixing section.",
    artDirection: "Original underground tech-house record sleeve: near-black charcoal, weathered concrete, oxidized metal, a narrow acid-green light and smoky after-hours shadows. Minimal, gritty, intimate basement-club atmosphere, tactile grain and strong negative space. Imagery follows the actual song. Small confident readable exact title and Terry Bevvan artist name. No neon festival spectacle, luxury clichés, logos or extra text.",
    theme: "a hypnotic encounter deep in the after hours", breakdown: "two dark spacious breakdowns, the final one rising to a climactic build and a dirty controlled drop", footer: "Less talk. More tension. Deep into the after hours."
  } ,
  camelphat: {
    suno: { weirdness: 35, styleInfluence: 90, variety: "Off" },
    banner: "HAUNTING HOOKS · DEEP PROGRESSIVE GROOVES", arrangementTitle: "Let the tension unfold.",
    name: "CamelPhat", label: "CamelPhat-inspired melodic / progressive house", detail: "Dark · immersive · 124 BPM",
    headline: "a deeper pull.", intro: "A haunting hook, a hypnotic bassline, and tension that unfolds slowly into release.",
    placeholder: "A connection you can’t explain. A secret you almost shared. A feeling that follows you home…",
    seeds: ["We keep meeting in the same room but never leave together. A haunting female hook, dark rolling bass and a slow progressive build.", "I hear your voice in a crowded room, but you’re not there. Sparse intimate vocals and a deep, hypnotic melodic groove.", "The last train leaves while we’re still talking. A restrained emotional hook, evolving arpeggios and a powerful controlled drop."],
    style: "Dark melodic progressive house, 124 BPM. Deep rolling syncopated bass, firm four-on-the-floor kick, crisp shuffled hats, organic percussion and subtle metallic accents. Evolving analog arpeggios, haunting minor-key synth motifs, spacious pads and restrained chord movement. Intimate soulful vocals, short memorable hypnotic hook, sparse verses and long instrumental passages. Immersive late-night tension, slow progressive layering. Two atmospheric breakdowns; climactic final build with rising filters, percussion and vocal echoes, brief silence, then a powerful controlled bass-led melodic drop. No oversized festival leads.  ",
    lyricDirection: "English by default; honor requested language and voice. Intimate soulful female or low male vocals suited to the idea, no imitation of a specific singer. About 100–180 words excluding directions. Short conversational verses, one haunting memorable sung hook and spacious instrumental sections. Suggest emotional ambiguity, attraction or distance only when the user's idea calls for it. Use concrete human details and natural phrasing, occasional internal or slant rhymes, never neat rhyming couplets by default. Build intensity through arrangement and hook variation rather than more words. Keep English bracketed directions for the selected DJ intro, two atmospheric breakdowns and DJ outro. Generated Suno prompts must describe musical traits without artist names, copied melodies or existing lyrics.",
    artDirection: "Original cinematic melodic-progressive-house cover with charcoal, deep indigo, muted violet and a narrow amber glow. Surreal architectural depth, fog, subtle motion and a solitary human detail grounded in the actual song. Spacious, sophisticated, mysterious late-night mood. Readable exact song title and Terry Bevvan artist name. No CamelPhat likenesses, logos, copied sleeves or extra text.",
    theme: "an unexplained late-night connection", breakdown: "two atmospheric breakdowns with evolving arpeggios and a climactic final build", footer: "A deeper groove. A haunting hook. A slow release."
  },
  electro: {
    suno: { weirdness: 40, styleInfluence: 90, variety: "Off" },
    banner: "2005–2012 · DIRTY BASS · CHOPPED VOCALS", arrangementTitle: "Chop the vocal. Bring back the riff.",
    name: "Electro House", label: "Electro house · 2005–2012", detail: "Dirty saw bass · fidget bounce · 128 BPM",
    headline: "a riff.", intro: "Give me a line the crowd can sing back. Let the bass finish the sentence.",
    placeholder: "Your first DJ set. A voice on the answering machine. A line you want to chop up…",
    seeds: [
      "It’s 2005, my first DJ set. My hands are shaking until the front row starts singing the bassline. Give the riff a two-word answer.",
      "I keep going out because my apartment is too quiet. A low, half-sung confession over a filthy, playful electro drop.",
      "She says she can dance to anything. I cut the drums and she keeps perfect time. Chop her last word into the bass riff."
    ],
    style: "2005–2012 electro house club remix, 128 BPM. Dirty, funky fidget house bounce. Punchy four-on-the-floor kick, snappy claps, open offbeat hats, swung percussion. Build the hook from a two-bar bass riff with snarling distorted saws, octave jumps and rubbery pitch bends pumping against the kick. Short squealing synth stabs answer in the gaps. Laid-back half-sung vocal hook, chopped into syncopated hits. Two filtered vocal breakdowns. Loop the last syllable, cut for one beat, slam back into kick and bass alone. Flip the riff on the second drop. No big-room supersaws or trap breaks.",
    lyricDirection: "English by default. Honor the requested language and voice. Write 60–110 vocal words including repeats. Pull one short, original phrase from the story that sounds good both sung whole and chopped into syllables. Use two brief conversational verses and a laid-back, half-sung refrain. Let the full line hang over filtered chords in the break. Cut it short on the repeat so the bass riff finishes the rhythm. Leave long instrumental stretches for the DJ. Keep arrangement cues in English brackets. Avoid festival countdowns, artist names and borrowed lyrics or melodies.",
    artDirection: "Original late-2000s electro house sleeve with a candid direct-flash photo, hot pink halftone ink and torn black paper. Pick one striking detail from the song. Bold, tightly set track title and Terry Bevvan in the style of a club flyer. No logos or extra text.",
    theme: "the first time the whole club sings the bassline", breakdown: "two filtered vocal breakdowns that cut straight back to the bass riff", footer: "One beat of silence. Then that riff."
  }
} as const;
export const naturalLyricDirection = `Write lyrics that sound like a real person talking or singing, not a rhyming exercise. Prioritize meaning, character and natural cadence over rhyme. Avoid automatic AA/BB couplets, predictable end-rhyme chains and a rhyme on every line. Mix unrhymed lines with occasional slant rhymes or internal rhymes; vary line lengths while keeping them singable over the groove. Never twist syntax, add filler or choose an unnatural word just to complete a rhyme. Build memorable hooks through rhythm, repetition and a clear emotional or comic idea. Use small believable actions, observations and conversational details grounded in the user's story. Avoid stock dance lyrics such as "rhythm's our guide", "in the groove we glide", "more and more", "dusk till dawn", "feel alive" and "lost in the sound", unless the user explicitly asks to keep a phrase. For Spanish, write idiomatically rather than translating English phrasing; avoid strings of easy -ar or -ón endings. For rap, preserve flow and occasional internal or multisyllabic rhymes without forcing every pair of lines into matching endings. Before returning the lyrics, silently revise any verse that reads like a sequence of neat rhyming couplets or generic slogans. Preserve intentional hook repetition. Return only the finished song, not the critique.`;

export function sunoSettings(genre: Genre) {
  const { weirdness, styleInfluence, variety } = profiles[genre].suno;
  return [
    ["Weirdness", `${weirdness}%`],
    ["Style Influence", `${styleInfluence}%`],
    ["Variety", variety],
  ] as const;
}

export function sunoSettingsText(genre: Genre) {
  return sunoSettings(genre).map(([label, value]) => `${label} ${value}`).join(" · ");
}

export function writingBrief(genre: Genre, idea: string, introBars: IntroBars = 16) {
  const p = profiles[genre];
  const a = djArrangement(introBars);
  return `Write an original ${p.name} song for Terry Bevvan. Idea: ${idea}. Sound palette for the MAIN BODY AFTER the DJ intro: ${p.style} Lyrics: ${p.lyricDirection} Writing approach: ${naturalLyricDirection} No copying existing songs. DJ ARRANGEMENT: ${a.intro} After the intro, introduce bass first, then gradually reveal the melodic motif. Atmospheric, emotional and cinematic descriptions apply to the body and breakdowns, never the opening drums. ${a.outro} Use identical bar counts in both outputs. Provide a title, a Suno style prompt under 1000 characters and complete lyrics. The style field contains sound and arrangement instructions ONLY, never lyrics, dialogue or unfinished brackets. Put the DJ intro AND outro instructions FIRST in the style prompt, then concise genre, tempo, instruments, voice and mood. Begin lyrics with [${a.intro}], then verse, build, chorus, substantial instrumental drop, second verse, ${p.breakdown}, final chorus/drop, and end with [${a.outro}]. Keep vocals sparse and add instrumental groove passages for breathing room. Do not add vocals to mixing sections. Do not promise Suno obeys exact bar counts. Then provide a square cover-art prompt with the exact song title and artist Terry Bevvan. Art direction: ${p.artDirection} No logos or extra text.`;
}
export function coverBrief(genre: Genre, idea: string) {
  const p = profiles[genre];
  return `Square ${p.name} cover art for Terry Bevvan. Theme: ${idea || p.theme}. ${p.artDirection} Subtle elegant typography with artist Terry Bevvan. No streaming logos or extra text.`;
}
