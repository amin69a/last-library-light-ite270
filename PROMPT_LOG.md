# Prompt log — The Last Library Light

5 December 2026. AI tool: OpenAI Codex.

AI assistance was used for code, original illustrations and animation, procedural ambience, and production review. The twelve entries below record actual assistant-authored review prompts under student direction. They are not represented as twelve student-written messages. Outputs are summarized for readability.

## Prompt 1

Context: ITE270 Assignment2 production for seven-scene The Last Library Light in outputs/module9-assignment2. Goal: review the generated original illustration video sources against the existing story and identify factual scene mismatches. Constraints: read-only; do not control browsers, modify media or invent recordings; only assets that actually exist. Output: concise scene-by-scene consistency notes and any fixes. Check: inspect story-data.json and work/build-capstone2-media.cjs. This is actual prompt 1 for the assignment's five-part AI prompt log. Send result when complete.

**Result:** The first rain loop had a phase jump. Scene 3 also needed a separate live 3D model; the flat background alone did not meet that requirement.

**Changes and checks:** Changed rain displacement from380px to300px per loop and re-rendered scene1. Retained the original live3D model and documented vector/synthesized production instead of claiming filming.

## Prompt 2

Context: generated clips plus seven original synthesized ambience MP3s in outputs/module9-assignment2/site/media. Goal: audit audio construction and actual levels for narrative distinction and legal provenance. Constraints: no fake listening claims; inspect work/build-capstone2-audio.py and sources/audio-analysis.json only; read-only project, report file allowed. Output: findings and exact prompt in work/capstone2-review-02.json; concise summary to me. Check: verify 7 ambiences, one cue, fades, consistent RMS and no field-recording claims. Actual five-part prompt 2.

**Result:** The ambience tracks were original procedural synthesis with consistent measured levels; cross-fading still needed a browser check.

**Changes and checks:** Kept all ambient WAV metrics in audio-analysis.json and credited original synthesis. Browser cross-fades are a separate execution check; no listening claim is inferred from source.

## Prompt 3

Context: site/drawer-3d.js and locally downloaded vendor Three.js in outputs/module9-assignment2. Goal: verify original 3D object construction, license credit facts and non-overlap design. Constraints: source inspection only, no browser automation or file changes except report. Output: exact prompt and findings to work/capstone2-review-03.json. Check: actual imported version/license, real geometries and camera, reduced-motion event input, mobile slot CSS. Prompt 3.

**Result:** The original Three.js drawer had the expected case, tray, cards and handle. Its separate slot was checked so it did not cover the story text.

**Changes and checks:** Bundled Three.js0.187.0 and MIT license. Built an original lit perspective drawer and verified data-rendered=true in a real browser; kept it in a separate visual slot.

## Prompt 4

Context: outputs/module9-assignment2/site/script.js. Goal: audit ambient cross-fade, mute, pause and asynchronous sound state for races. Constraints: source-only; distinguish potential defects from tested behavior; no project edits. Output: exact prompt and findings work/capstone2-review-04.json. Check: gesture unlock, context suspend, master gain, all seven gains and cues; failure cleanup. Prompt 4.

**Result:** Audio loading needed stale-request guards, failed-context cleanup and a delayed cue check when sound became ready.

**Changes and checks:** Closed failed contexts, guarded asynchronous resume and decoding, and queued the scene5 cue through per-visit state when audio becomes ready.

## Prompt 5

Context: site/script.js controls seven silent MP4 backgrounds. Goal: find autoplay, stale play promise, multi-video and reduced-motion defects. Constraints: source-only, no UI calls, no fabricated tests. Output: exact prompt and findings work/capstone2-review-05.json. Check: one active video, initial autoplay attribute absent, pause/resume and reduced-motion changes, focus/visibility. Prompt 5.

**Result:** Rapid scene changes could let an earlier video play promise affect the wrong scene. Current scene and playback intent needed checking after play resolved.

**Changes and checks:** Replaced global stale-token pausing with current wanted/active/paused/visibility/reduced state checks. Browser showed exactly one playing video and zero after Pause All.

## Prompt 6

Context: site/script.js and styles.css, Assignment2 requires four different scroll effects plus title animation. Goal: map each implemented effect to its narrative purpose and identify missing distinct effects. Constraints: source-only; do not claim visual verification. Output: exact prompt and findings work/capstone2-review-06.json. Check: mood wash, paragraph stagger, route drawing, lamp drift, title; reduced-motion policy. Prompt 6.

**Result:** Four scroll effects had separate narrative jobs. Reduced motion needed static large elements and no automatic title or video motion.

**Changes and checks:** Retained four distinct effects and their narrative jobs. Title animation is separate. Reduced motion uses a static3D pose, full route and no title/line motion.

## Prompt 7

Context: site/index.html and styles.css for the library story. Goal: review mobile readability and keyboard access. Constraints: source-only; no browser, report potential defects honestly. Output: exact prompt and findings work/capstone2-review-07.json. Check: panel widths at phone size, type sizes, controls, semantic headings, focus styles, no hidden essential script, decorative objects cannot block text. Prompt 7.

**Result:** The page needed a phone-size layout check and readable baseline text without JavaScript.

**Changes and checks:** Phone-size browser inspection at390px found no horizontal overflow; all panels remained inside the available width. All narrative text has a visible no-JavaScript baseline.

## Prompt 8

Context: site/narration-studio.html and recordings/READ-THIS-FIRST.txt. Goal: review own-voice recording workflow and privacy. Constraints: no microphone use or permission requests, source-only. Output: exact prompt and findings work/capstone2-review-08.json. Check: seven exact scripts, separate scene filenames, playable preview, local download, microphone stopped, no upload endpoint, browser failure messages. Prompt 8.

**Result:** The recording tool needed to prevent duplicate microphone requests and clean up its tracks. It was a production tool, not a required final website page.

**Changes and checks:** Corrected the recording-tool lifecycle during production. The recorder itself is omitted from this final package.

## Prompt 9

Context: site/voice-manifest.js, site/story-script.json and original story-data.json. Goal: verify word-for-word narration readiness and honest missing-voice status. Constraints: no synthetic voice, no assumption recorded files exist. Output: exact prompt and findings work/capstone2-review-09.json. Check: 317 script words, all seven scenes unchanged, headings excluded from spoken text, only real supplied audio paths can be loaded. Prompt 9.

**Result:** The seven-scene script matched the original narrative. Narration was missing at the time of this review and could not be replaced with generated speech.

**Changes and checks:** Preserved the exact seven-scene narrative and prepared the read-aloud script. Later, all seven student-supplied recordings were integrated.

## Prompt 10

Context: seven produced MP4s and posters under outputs/module9-assignment2/site/media. Goal: verify file specifications and uniqueness. Constraints: read-only, use existing work/video-tools/package/ffmpeg.exe for metadata if useful, do not claim playback testing. Output: exact prompt and findings work/capstone2-review-10.json. Check: 5-20 sec, <=1920x1080, <20MB, H.264 browser compatibility, corresponding seven posters and unique hashes. Prompt 10.

**Result:** Seven distinct H.264 MP4 files and seven posters met the duration, resolution and size limits. Scene 1 had been re-rendered after the loop fix.

**Changes and checks:** Kept seven unique8-second1280x720 H.264/yuv420p MP4s and corresponding unique posters; every file is under20MB. Fixed scene1 loop phase after review01.

## Prompt 11

Context: site/ASSET_LOG.md and README.md now exist in outputs/module9-assignment2. Goal: audit every public asset category against provenance, license and credit claims. Constraints: no network/UI; no project edits; do not infer missing voice exists. Output: exact prompt and findings work/capstone2-review-11.json. Check: MP4/posters, 7 ambience plus bell, Three.js license and version, fonts licenses, template credit, original vs stock/generated status. Prompt 11.

**Result:** Three.js and both fonts needed their actual MIT/OFL license files. Synthesized ambience needed accurate credit rather than a field-recording claim.

**Changes and checks:** Retained all actual MIT/OFL license files and added explicit Three.js0.187.0 provenance. Listed synthesized audio honestly. Missing narration stays explicitly uncredited/pending.

## Prompt 12

Context: Assignment2 requires 7 matching clips, >=4 own clips, 3D, ambience crossfades, own voice, 4 distinct scroll effects, title/reduced motion and honest logs. Goal: final source-based completion audit with specific remaining user action. Constraints: no browser or microphone; never describe the preview as fully complete if voice is absent; distinguish reviewed source from executed tests. Output: exact prompt and findings work/capstone2-review-12.json, plus list all 12 report paths. Check: real files, manifest null entries, recording workflow, public vs local delivery boundary and any remaining blockers. Prompt 12.

**Result:** Pausing an unfinished opacity reveal could leave essential words faint. Those reveals needed to finish before the rest of the motion paused.

**Changes and checks:** Finished essential text/title reveals before freezing other motion. The later browser check confirmed readable text during Pause All.

## Final integration and checks

Seven real student-supplied OGG recordings were converted to MP3 using libopus, with conservative silence trimming, short fades and consistent loudness. All seven played in their matching scenes during local browser checks. The public site loaded seven videos and the live 3D model; Sound On and Pause All were checked there without captured console errors. Voice-to-text transcription was not performed. Reduced-motion behavior was reviewed in source, not verified using an actual browser preference.


## Assignment 3 continuation - 7 December 2026

User direction: continue the same project for Capstone Assignment 3. AI-assisted implementation added three story discoveries, a reversible two-ending choice, dynamic ending navigation, a making-of page and a checks report. The actual earlier live page was captured before editing; no before image was reconstructed. Browser keyboard tests used Tab, Enter and Space, not simulated test outcomes. Source-color contrast calculations are separate from Lighthouse measurements.

Production review prompt: Context: Assignment 3, existing story and CSS. Goal: calculate real text contrast and locate original storyboard assets. Constraints: read-only audit; no browser, invented scores or changes to source. Output: measured contrast JSON and copies of two original sketches. Check: inspect declared colors and existing Assignment 1 sketches. Result: all measured text combinations passed 4.5:1; original scene 1 and 3 sketches were found and copied.


Final browser observations: actual Chrome DevTools reduced-motion emulation stopped all automatic videos and exposed manual controls. The preference was reset. A published-site mobile Lighthouse audit reported Performance 42, Accessibility 100, Best Practices 100 and SEO 100, with an installed-extension performance warning. The attempted private-window follow-up was not completed; no result was invented. The student walkthrough still needs the student's own voice and explanation.
