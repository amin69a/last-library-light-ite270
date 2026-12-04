# The Last Library Light - Assignment 2

Seven-scene visual story built from the instructor's Interactive MP4 Story Template, retaining the original Assignment 1 script. This revision replaces all temporary course footage with seven original, AI-assisted vector animations and adds original synthesized sound, a live Three.js catalog drawer, scroll motion and an animated title.

## Narration integrated

All seven student-supplied recordings, voice1.ogg through voice7.ogg, have been integrated into the corresponding scenes as MP3 files. They use the actual supplied voice, without generated speech. Leading silence was trimmed conservatively and short edge fades were applied. Integrated loudness is approximately -18.4 LUFS, with true peaks below -2 dBTP. Original recordings and the measured processing report are included in the submission package. No automatic word-for-word speech transcription was performed; story-script.json contains the exact on-screen text used as the recording script.

The seven clips are eight seconds at 1280 by 720 pixels, encoded as H.264 MP4 with fast-start metadata. They are original illustrations animated in code. They are not filmed library footage. Scene 3 also contains a live original Three.js drawer with index cards. Its pose follows scrolling and is static under reduced motion. A static original poster remains if WebGL is unavailable.

## Four scroll effects and their jobs

1. A continuous chapter color wash follows scrolling from cool isolation to warm welcome, then separates the two endings.
2. Narrative sentences arrive in a short stagger when their panel enters view, pacing the three ideas in each scene.
3. Scene 3's route draws as the reader scrolls, turning the discovered map into a path toward the reading room.
4. Scene 4's lantern shifts gently with the scroll, drawing attention toward the place kept for a newcomer.

The opening story title also animates into view. Pause All freezes video, Web Audio, narration and active title/text animations. Muted controls all sound, including the bell and narration. Videos never contain their own competing soundtracks.

## Narration workflow (for future revisions)

Open `narration-studio.html` over HTTPS or localhost. Record each scene in your own voice, exactly matching the story text, preview it and save the take. Recording remains local to the device; there is no upload endpoint. Name the files voice1.webm through voice7.webm (or .m4a if that is the supported format). Phone recordings are also acceptable. Place the real files in media/, run the provided page builder to refresh the manifest, and recheck all scenes with sound on.

Each narration track plays once on entering its scene; mute/pause can resume it, while leaving its scene resets it. All on-screen narrative paragraphs remain readable with sound muted and without JavaScript.

## Provenance and logs

Read ASSET_LOG.md and PROMPT_LOG.md. The new ambient tracks are original procedural synthesis with trimmed lengths, soft edges and consistent levels. No field recordings or student's narration have been invented. The Assignment 1 filming and Blender descriptions were a plan; this production uses animated original vectors and a live Three.js object instead. Both endings remain linear for Assignment 2; branching belongs to the later assignment.

Serve this directory through an ordinary static web server; opening index.html directly as file:// will prevent ES module and audio loading. Third-party fonts and Three.js are hosted locally with their licenses.
