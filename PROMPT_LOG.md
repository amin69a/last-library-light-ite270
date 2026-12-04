# Prompt log - The Last Library Light Assignment 2

Date: 5 December 2026. AI assistant: OpenAI Codex.

The student requested completion of Assignment2. The twelve five-part prompts below are exact messages the primary assistant sent to a reviewing AI assistant during actual production. They are **assistant-authored under student direction**, not twelve invented student messages. The context, goal, constraints, output and check appear explicitly in each prompt. Source-only reviews are kept distinct from browser tests.

Primary production work also used AI assistance to write the original animation generator, audio synthesizer, scene controller, Three.js drawer, recording tool and these logs. No own-voice recording has been fabricated.

## Prompt 1

Context: ITE270 Assignment2 production for seven-scene The Last Library Light in outputs/module9-assignment2. Goal: review the generated original illustration video sources against the existing story and identify factual scene mismatches. Constraints: read-only; do not control browsers, modify media or invent recordings; only assets that actually exist. Output: concise scene-by-scene consistency notes and any fixes. Check: inspect story-data.json and work/build-capstone2-media.cjs. This is actual prompt 1 for the assignment's five-part AI prompt log. Send result when complete.

### What came back

{
  "inspected": [
    "outputs/module9-assignment2/story-data.json",
    "work/build-capstone2-media.cjs",
    "outputs/module9-assignment2/site/media file names and byte sizes",
    "outputs/module9-assignment2/sources/three-version.json"
  ],
  "sceneFindings": [
    {
      "scene": 1,
      "finding": "Library window, rain, lamp, shelves and open book match the isolation setup. Rain reset is not seamless: t*380 modulo300 leaves an80px phase jump at the loop boundary.",
      "suggestion": "Change rain displacement to t*300 or another integer multiple of300."
    },
    {
      "scene": 2,
      "finding": "Open book, moving slip with lantern mark and warm lamp match the invitation scene. The marks on the slip are decorative strokes; the actual invitation words must remain in accessible HTML."
    },
    {
      "scene": 3,
      "finding": "Catalog drawers, cards and map match the recognition scene. This SVG background is flat artwork; it does not itself fulfill the separate Three.js or Meshy3D requirement.",
      "suggestion": "Retain the planned separate live Three.js drawer object, clear of the text."
    },
    {
      "scene": 4,
      "finding": "Empty chair, lamp and sign match the welcome scene. The sign is blank artwork; HTML carries its meaning."
    },
    {
      "scene": 5,
      "finding": "Map, note card and pencil match the planned two-path turning point. Actual choices may remain future branch work if this week's assignment only requires the motion stage."
    },
    {
      "scene": 6,
      "finding": "Morning window, sun and book on the chair match the storyboard's implied company. No filmed people or bag movement is represented, consistent with the existing illustrative shot plan. Stars are still emitted by window(true), which is a minor daytime inconsistency.",
      "suggestion": "Optionally omit stars for day=true."
    },
    {
      "scene": 7,
      "finding": "Book, new card, lamp and evening window match the generosity ending. Caption text must carry the readable card quote, as decorative card marks do not spell it out."
    }
  ],
  "crossSceneFindings": [
    "All seven MP4s and posters existed at review time. MP4 sizes ranged from53165 to101614 bytes. Duration and codec were not independently probed in this review.",
    "The existing story-data shot plan describes10-12 second clips and several filmed shots. Current generator creates8-second vector animations for every scene. Eight seconds is within Assignment2's5-20 second limit; logs and delivery notes should describe the actual production method.",
    "The existing story-data sound sources describe planned original field recordings. If the current audio is synthesized, logs must say so and must not claim those field recordings occurred.",
    "Three.js metadata reports version0.187.0 under the MIT license. This review did not independently verify the upstream license contents."
  ],
  "mutationsPerformed": "No project assets changed; only this explicitly requested report file was created.",
  "verificationLimits": "Source consistency and file existence review only; no browser playback, screenshot or audio listening performed."
}

### What was changed or checked

Changed rain displacement from380px to300px per loop and re-rendered scene1. Retained the original live3D model and documented vector/synthesized production instead of claiming filming.

## Prompt 2

Context: generated clips plus seven original synthesized ambience MP3s in outputs/module9-assignment2/site/media. Goal: audit audio construction and actual levels for narrative distinction and legal provenance. Constraints: no fake listening claims; inspect work/build-capstone2-audio.py and sources/audio-analysis.json only; read-only project, report file allowed. Output: findings and exact prompt in work/capstone2-review-02.json; concise summary to me. Check: verify 7 ambiences, one cue, fades, consistent RMS and no field-recording claims. Actual five-part prompt 2.

### What came back

{
  "inspected": [
    "work/build-capstone2-audio.py",
    "outputs/module9-assignment2/sources/audio-analysis.json"
  ],
  "findings": [
    "The generator and report contain exactly seven ambience tracks, each eight seconds at44100Hz, and one0.9-second choice-bell cue.",
    "Every source waveform is mean-centered, normalized toward0.055RMS, given a0.2-second edge fade-in and fade-out, and limited to0.85peak before writing mono16-bit WAV. The cue uses the shorter len/8 edge, about0.1125 seconds.",
    "Reported ambience RMS values range0.0540818 to0.0549632, approximately-25.34 to-25.20dBFS, a spread of about0.14dB. The loudest reported ambience peak is0.730934, leaving about2.72dB of source-waveform headroom. The cue's RMS is0.0360193 and peak0.146644, so it is quieter than the ambience in RMS terms.",
    "Construction supports at least three clearly different intended timbres: filtered-noise rain, low-frequency wood-like pulses and rustles, clock-like1100Hz ticks, and swept1700Hz bird-like chirps. Room-tone and paper/pencil textures provide additional scene variation. Actual perceptual distinction still needs a listening check; none was performed in this review.",
    "All audio is explicitly described as original procedural synthesis. No microphone audio, field recordings, commercial samples or student narration are fabricated in these inspected files. The source report uses the label Original project asset, which is an ownership/provenance statement rather than a grant of a standardized public license.",
    "The reported levels are calculated before MP3 encoding. They do not prove the decoded96kbps MP3 peaks or RMS; a post-encode decode measurement would be the stronger final verification.",
    "The write() function's loop argument is unused. Edge fades prevent an amplitude discontinuity at the boundary, but they also cause an8-second cyclic dip. This is not a seamless equal-power internal loop. Cross-fading between scenes must be implemented and tested separately in the web audio controller."
  ],
  "suggestedChecks": [
    "Listen to all seven encoded tracks at the site's actual gain, especially whether ambient2/ambient7 are perceptually distinct enough.",
    "Decode the final MP3s to verify peak/RMS after encoding; do not describe the source WAV metrics as MP3 measurements.",
    "Credit the sounds as original AI-assisted procedural synthesis in ASSET_LOG.md, not field recordings or Audacity edits unless those edits actually occur."
  ],
  "verificationLimits": "Source and existing numerical-report audit only. No audio listening, fresh signal measurement, browser playback or scene cross-fade test performed.",
  "mutationsPerformed": "Only this explicitly requested review report was created."
}

### What was changed or checked

Kept all ambient WAV metrics in audio-analysis.json and credited original synthesis. Browser cross-fades are a separate execution check; no listening claim is inferred from source.

## Prompt 3

Context: site/drawer-3d.js and locally downloaded vendor Three.js in outputs/module9-assignment2. Goal: verify original 3D object construction, license credit facts and non-overlap design. Constraints: source inspection only, no browser automation or file changes except report. Output: exact prompt and findings to work/capstone2-review-03.json. Check: actual imported version/license, real geometries and camera, reduced-motion event input, mobile slot CSS. Prompt 3.

### What came back

{
  "findings": [
    "drawer-3d.js imports local vendor/three.module.js, which imports local three.core.js. The core declares REVISION187, matching three-version.json version0.187.0.",
    "vendor/LICENSE contains the MIT grant and copyright2010-2026 three.js authors. The JavaScript carries an MIT license header. Preserve that file and credit the actual library version in ASSET_LOG.md.",
    "This is a real programmatically constructed3D model: BoxGeometry meshes build a cabinet, separate sliding tray, eight cards with tabs, and a brass handle. It uses MeshStandardMaterial, a PerspectiveCamera, hemisphere light and directional light. No borrowed model or Meshy output is claimed.",
    "The renderer is event-driven rather than a continuous animation loop. The story:3d detail.progress changes tray depth and model Y rotation; the moving field is currently unused.",
    "The coordinating story script sends a fixed0.55 progress when reduced motion is enabled, so scrolling should not move the3D object then. Initial progress is0.35 until the first event; this might cause a single pose change at first interaction. A browser check is needed.",
    "Desktop CSS positions the model slot at right4%, width43%, with the text panel occupying the left portion; their intended rectangles have a gap. On screens<=800px, the model slot becomes a normal-flow235px-high grid item ordered before the panel, so it should not cover text.",
    "If WebGL construction/rendering throws, the canvas is hidden and the original catalog background remains. This graceful fallback does not prove that the3D rubric item renders on the target browser."
  ],
  "verificationLimits": "Source inspection only; no browser execution, microphone use or listening performed.",
  "mutationsPerformed": "Only this explicitly requested report file was created."
}

### What was changed or checked

Bundled Three.js0.187.0 and MIT license. Built an original lit perspective drawer and verified data-rendered=true in a real browser; kept it in a separate visual slot.

## Prompt 4

Context: outputs/module9-assignment2/site/script.js. Goal: audit ambient cross-fade, mute, pause and asynchronous sound state for races. Constraints: source-only; distinguish potential defects from tested behavior; no project edits. Output: exact prompt and findings work/capstone2-review-04.json. Check: gesture unlock, context suspend, master gain, all seven gains and cues; failure cleanup. Prompt 4.

### What came back

{
  "findings": [
    "AudioContext is created and resumed from the sound-enable interaction, before decoding. Eight MP3s are decoded: seven ambiences and one choice bell. Seven looped buffer sources each have a per-scene gain routed through one master gain.",
    "The intended scene cross-fade ramps all seven gains over1.15 seconds, with active target0.56 and others0. Master fades up over0.25 seconds. Muting sets master to zero immediately and pauses narration. Pause All and document-hidden also suspend the context.",
    "audioRevision checks defend against stale initial decode completion restoring sound after mute/pause. A second check after context.resume prevents an older sync call from ramping master up.",
    "Potential failure cleanup defect in the inspected snapshot: the AudioContext is created/resumed before network loading, but a fetch/decode failure only clears audioPromise. The failed context is not closed, so repeated retry can leak running silent contexts.",
    "Potential cue omission: entering scene5 before sound has loaded calls bell(), which returns early. No pending bell is scheduled after loading, so a user who enables sound while already at scene5 may miss the cue.",
    "Existing narration plays through HTMLAudioElement rather than the master graph, but source controls explicitly pause it on mute, global pause and hidden state and reset outgoing scenes. This must be tested with actual supplied recordings before claiming complete narration control.",
    "The source does not prove perceived audio cross-fade quality or compatibility on mobile. No listening or browser test was performed."
  ],
  "verificationLimits": "Source inspection only; no browser execution, microphone use or listening performed.",
  "mutationsPerformed": "Only this explicitly requested report file was created."
}

### What was changed or checked

Closed failed contexts, guarded asynchronous resume and decoding, and queued the scene5 cue through per-visit state when audio becomes ready.

## Prompt 5

Context: site/script.js controls seven silent MP4 backgrounds. Goal: find autoplay, stale play promise, multi-video and reduced-motion defects. Constraints: source-only, no UI calls, no fabricated tests. Output: exact prompt and findings work/capstone2-review-05.json. Check: one active video, initial autoplay attribute absent, pause/resume and reduced-motion changes, focus/visibility. Prompt 5.

### What came back

{
  "findings": [
    "All seven video tags omit autoplay. Initialization sets muted=true, autoplay=false and pauses every video. activate() pauses all outgoing videos and requests play only for the active scene.",
    "Reduced-motion starts with posters: playVideo rejects automatic playback when reduce.matches is true, while explicit Play scene is permitted. The media-query change handler pauses all videos, finishes animations and shows manual controls.",
    "Potential stale-promise defect in the inspected snapshot: playVideo increments one global playToken and pauses the video if an older token resolves. If a newer play request targets the same currently active video, an older completion can pause that newer valid playback. The latest callback does not restart it. Guard actual active/paused/reduced/visibility state rather than every stale same-video token.",
    "The post-play continuation checks paused and active scene, but not document.hidden or a changed reduced-motion state. A pending play promise resolving after a visibility/reduced-motion transition could violate the new policy in some timing cases.",
    "When document becomes hidden, videos are paused; on return, the current scene is resumed subject to reduced-motion and Pause All. No focus/blur-only policy is implemented, which is not itself required by the assignment.",
    "Play failure exposes an explicit manual button. Actual one-video behavior, promise timing and browser autoplay restrictions remain untested in this source-only review."
  ],
  "verificationLimits": "Source inspection only; no browser execution, microphone use or listening performed.",
  "mutationsPerformed": "Only this explicitly requested report file was created."
}

### What was changed or checked

Replaced global stale-token pausing with current wanted/active/paused/visibility/reduced state checks. Browser showed exactly one playing video and zero after Pause All.

## Prompt 6

Context: site/script.js and styles.css, Assignment2 requires four different scroll effects plus title animation. Goal: map each implemented effect to its narrative purpose and identify missing distinct effects. Constraints: source-only; do not claim visual verification. Output: exact prompt and findings work/capstone2-review-06.json. Check: mood wash, paragraph stagger, route drawing, lamp drift, title; reduced-motion policy. Prompt 6.

### What came back

{
  "findings": [
    "Four distinct source mechanisms are present: a scroll-interpolated chapter color wash; IntersectionObserver-triggered paragraph stagger; SVG route stroke drawing tied to scene3 progress; and a lantern layer translated by scene4 progress. The separate3D drawer movement provides an additional scroll response.",
    "Narrative jobs: color moves from cool isolation toward warmer welcome; stagger lets the invitation and discoveries be read in sequence; route drawing traces Mira finding the reading room; lantern drift guides attention toward the welcoming light. These are defensible purposes, not a claim of visual polish.",
    "The first-screen story title animates opacity, vertical offset and blur over1050ms with easing. The actual story title, not just the first chapter title, appears as h1.",
    "Reduced motion skips title/stagger animation, fully draws the route, fixes lantern drift to zero and fixes3D progress. Videos wait for manual action. Large CSS transitions/animations are disabled by the media query.",
    "The wash still interpolates with scroll under reduced motion. This is a color change, not large spatial movement, and fits the assignment provided contrast remains sufficient.",
    "Pause All freezes current Web Animations at their current play time. A paragraph paused at the start of its fade could remain transparent or partially transparent. Consider finishing text reveals before pausing other motion to keep essential words readable.",
    "Paragraphs remain visible in baseline HTML/CSS and after their observer animations finish. No essential script text is permanently hidden by the source."
  ],
  "verificationLimits": "Source inspection only; no browser execution, microphone use or listening performed.",
  "mutationsPerformed": "Only this explicitly requested report file was created."
}

### What was changed or checked

Retained four distinct effects and their narrative jobs. Title animation is separate. Reduced motion uses a static3D pose, full route and no title/line motion.

## Prompt 7

Context: site/index.html and styles.css for the library story. Goal: review mobile readability and keyboard access. Constraints: source-only; no browser, report potential defects honestly. Output: exact prompt and findings work/capstone2-review-07.json. Check: panel widths at phone size, type sizes, controls, semantic headings, focus styles, no hidden essential script, decorative objects cannot block text. Prompt 7.

### What came back

{
  "findings": [
    "At<=800px the text panel becomes100% of the scene content width, with25px inner padding and16px body text at1.75 line height. Scene padding leaves43px left for the fixed progress dots. Actual narrow-phone wrapping still needs browser verification.",
    "The first screen has one h1 containing the story title and a subordinate h2 opening chapter; subsequent scene titles are h2. Scenes are named regions, controls are native buttons and dots have descriptive aria-labels.",
    "Keyboard focus has a visible3px gold outline. The skip link becomes visible on focus. Pause and mute expose aria-pressed. Scene buttons are keyboard operable. Dot hit targets are30px square, above the24px target minimum but below a44px comfort target.",
    "Text lives in solid#132722 panels and is not hidden at baseline. Decorative video, color layers, SVG map and lantern are aria-hidden and pointer-events:none.3D uses a named role=img wrapper and an aria-hidden canvas.",
    "Desktop3D is positioned separately to the right of text. On mobile it becomes a normal-flow slot above the panel. This avoids intended rectangle overlap, but actual model/map geometry placement still needs screenshots.",
    "Secondary controls and labels are mostly12-14px, smaller than body copy but readable in principle. Fixed header could be crowded at extremely narrow widths; test at320px as well as common375px.",
    "Potential essential-text readability issue from the motion controller: pausing an in-progress opacity reveal can leave words faint until Resume. Finish text reveals on pause if necessary."
  ],
  "verificationLimits": "Source inspection only; no browser execution, microphone use or listening performed.",
  "mutationsPerformed": "Only this explicitly requested report file was created."
}

### What was changed or checked

Phone-size browser inspection at390px found no horizontal overflow; all panels remained inside the available width. All narrative text has a visible no-JavaScript baseline.

## Prompt 8

Context: site/narration-studio.html and recordings/READ-THIS-FIRST.txt. Goal: review own-voice recording workflow and privacy. Constraints: no microphone use or permission requests, source-only. Output: exact prompt and findings work/capstone2-review-08.json. Check: seven exact scripts, separate scene filenames, playable preview, local download, microphone stopped, no upload endpoint, browser failure messages. Prompt 8.

### What came back

{
  "findings": [
    "The studio loads seven scene scripts from local story-script.json, asks the student to read only that text and downloads separate voiceN.webm files or voiceN.m4a when recording as audio/mp4. A native audio preview is shown after Stop.",
    "Recording starts only after the user activates Start recording and grants getUserMedia audio permission. The code has no voice upload endpoint: the completed Blob is previewed with an object URL and downloaded through an anchor.",
    "Normal onstop cleanup stops every microphone track; pagehide also stops tracks. Source-only review did not use a microphone or request permission.",
    "Potential microphone cleanup defect: if getUserMedia succeeds but MediaRecorder construction/start fails, catch only displays the error and does not stop the granted tracks. Stop tracks in catch as well.",
    "Potential rapid-click race: Start is disabled only after the asynchronous permission operation and recorder.start. Multiple clicks while permission is pending can create multiple streams. Disable Start immediately when handling the first click.",
    "Potential rapid-stop/restart race: Stop re-enables Start before the asynchronous onstop callback completes, while recorder/stream/chunks are shared globals. A new recording can be confused with the previous callback. Re-enable Start only after onstop cleanup, or capture each recorder/stream locally.",
    "Start is initially enabled before story JSON loads; clicking it immediately can record without a valid scene filename. Initialize it disabled and enable only after successful script loading.",
    "Errors are surfaced to the status region; the guide accurately requires real student voice and does not claim supplied narration already exists."
  ],
  "verificationLimits": "Source inspection only; no browser execution, microphone use or listening performed.",
  "mutationsPerformed": "Only this explicitly requested report file was created."
}

### What was changed or checked

Disabled Start until script loading and while permissions are pending; stopped tracks on failure/stop/pagehide; re-enabled Start only after stop cleanup. No microphone permission was accepted and no student voice was invented.

## Prompt 9

Context: site/voice-manifest.js, site/story-script.json and original story-data.json. Goal: verify word-for-word narration readiness and honest missing-voice status. Constraints: no synthetic voice, no assumption recorded files exist. Output: exact prompt and findings work/capstone2-review-09.json. Check: 317 script words, all seven scenes unchanged, headings excluded from spoken text, only real supplied audio paths can be loaded. Prompt 9.

### What came back

{
  "findings": [
    "Computed script word count is317. There are7 scene records. Exact id/title/text comparisons to the joined original scene lines are[True, True, True, True, True, True, True].",
    "The spoken text field excludes chapter titles, scene numbers, sound plans, button labels and closing/decorative text. The guide explicitly says not to read headings.",
    "voice-manifest.js currently lists seven null entries and says Real student recordings only. Null means not supplied yet. The runtime skips null paths rather than creating seven404 requests or fabricated narration.",
    "No own-voice files are asserted to exist by the current manifest. This is an honest pending state, not completion of the8-point narration criterion.",
    "Future real paths must be added after the files are actually supplied and integrated. The runtime trusts non-null manifest strings; it does not independently prove their authorship or existence."
  ],
  "verificationLimits": "Source inspection only; no browser execution, microphone use or listening performed.",
  "mutationsPerformed": "Only this explicitly requested report file was created.",
  "scriptWords": 317,
  "sceneCount": 7,
  "exactMatches": [
    true,
    true,
    true,
    true,
    true,
    true,
    true
  ],
  "manifest": "/* Real student recordings only. Null means not supplied yet. */\nwindow.STORY_VOICES = [null,null,null,null,null,null,null];\n"
}

### What was changed or checked

Kept all317 exact narrative words and seven null voice entries until real recordings arrive. Added an exact per-scene read-aloud script and local recording page.

## Prompt 10

Context: seven produced MP4s and posters under outputs/module9-assignment2/site/media. Goal: verify file specifications and uniqueness. Constraints: read-only, use existing work/video-tools/package/ffmpeg.exe for metadata if useful, do not claim playback testing. Output: exact prompt and findings work/capstone2-review-10.json. Check: 5-20 sec, <=1920x1080, <20MB, H.264 browser compatibility, corresponding seven posters and unique hashes. Prompt 10.

### What came back

{
  "findings": [
    "All seven specification checks passed:[True, True, True, True, True, True, True]. Each metadata record identifies8-second1280x720 H.264 video in yuv420p format, with a corresponding JPEG poster.",
    "All seven MP4 SHA256 hashes are unique:True. All seven poster hashes are unique:True.",
    "The MP4 byte sizes are far below20MB. The generator requests +faststart, appropriate for progressive web loading; atom order was not independently inspected in this review.",
    "FFmpeg metadata inspection does not prove playback in the target Chrome/mobile browser or that a poster appears immediately on a slow connection."
  ],
  "verificationLimits": "Read-only FFmpeg metadata and SHA256 checks performed. No browser playback or visual poster review performed in this numbered audit.",
  "mutationsPerformed": "Only this explicitly requested report file was created.",
  "allSpecificationChecksPass": true,
  "media": [
    {
      "scene": 1,
      "bytes": 98947,
      "sha256": "3dece762dffc3a8fb6d9f87968bd412b47e3a1dc6c006085d8292441be9f4b72",
      "durationSeconds": 8.0,
      "videoStream": "Stream #0:0(und): Video: h264 (High) (avc1 / 0x31637661), yuv420p, 1280x720 [SAR 1:1 DAR 16:9], 95 kb/s, 24 fps, 24 tbr, 12288 tbn, 48 tbc (default)",
      "width": 1280,
      "height": 720,
      "posterExists": true,
      "posterBytes": 41973,
      "posterSha256": "459a22a529155d73952b38e55d6e5af970018db39d1eadb8e1042b43f3efb834"
    },
    {
      "scene": 2,
      "bytes": 67617,
      "sha256": "afdd5248442196dd233f6ada5dfdc63e20aeadbd38b62d1837bffcb53980fb20",
      "durationSeconds": 8.0,
      "videoStream": "Stream #0:0(und): Video: h264 (High) (avc1 / 0x31637661), yuv420p, 1280x720 [SAR 1:1 DAR 16:9], 64 kb/s, 24 fps, 24 tbr, 12288 tbn, 48 tbc (default)",
      "width": 1280,
      "height": 720,
      "posterExists": true,
      "posterBytes": 30262,
      "posterSha256": "2d637e96e9f8d04a895d330a8cd1fde19f14e6d0ecb210a226e97b9bc935abc1"
    },
    {
      "scene": 3,
      "bytes": 60335,
      "sha256": "e64aac48a35c7b0a2f57d125a3804d8dfb6d8b36a148d20e056e0830c3adbb86",
      "durationSeconds": 8.0,
      "videoStream": "Stream #0:0(und): Video: h264 (High) (avc1 / 0x31637661), yuv420p, 1280x720 [SAR 1:1 DAR 16:9], 57 kb/s, 24 fps, 24 tbr, 12288 tbn, 48 tbc (default)",
      "width": 1280,
      "height": 720,
      "posterExists": true,
      "posterBytes": 36477,
      "posterSha256": "01abbeac963e9b6d27de0894a95bca2c7e7cb4e62a7eadaa3556f42e75aeffc9"
    },
    {
      "scene": 4,
      "bytes": 53165,
      "sha256": "27f672d9769e9e057be6b58f5cdde0f049cd238b023c7b81feda86eeb9421cb7",
      "durationSeconds": 8.0,
      "videoStream": "Stream #0:0(und): Video: h264 (High) (avc1 / 0x31637661), yuv420p, 1280x720 [SAR 1:1 DAR 16:9], 50 kb/s, 24 fps, 24 tbr, 12288 tbn, 48 tbc (default)",
      "width": 1280,
      "height": 720,
      "posterExists": true,
      "posterBytes": 27625,
      "posterSha256": "89665869cbab367527f8b2817c0422022e7335a5b4713d9a969b87bd53ee3462"
    },
    {
      "scene": 5,
      "bytes": 56250,
      "sha256": "20ca1451706e56ba9c279c1ecbfd863bb9d457f6480c7b61343c0201ed1a6178",
      "durationSeconds": 8.0,
      "videoStream": "Stream #0:0(und): Video: h264 (High) (avc1 / 0x31637661), yuv420p, 1280x720 [SAR 1:1 DAR 16:9], 53 kb/s, 24 fps, 24 tbr, 12288 tbn, 48 tbc (default)",
      "width": 1280,
      "height": 720,
      "posterExists": true,
      "posterBytes": 25867,
      "posterSha256": "66468e2b4267edc06a299cf7723ab0035488e900f55a45f37459001d367c3077"
    },
    {
      "scene": 6,
      "bytes": 71886,
      "sha256": "761d5bfdf1fbbc7f46b2f63c17a05e313428d79d104e81fcd01ce4389ffd4ac8",
      "durationSeconds": 8.0,
      "videoStream": "Stream #0:0(und): Video: h264 (High) (avc1 / 0x31637661), yuv420p, 1280x720 [SAR 1:1 DAR 16:9], 68 kb/s, 24 fps, 24 tbr, 12288 tbn, 48 tbc (default)",
      "width": 1280,
      "height": 720,
      "posterExists": true,
      "posterBytes": 42579,
      "posterSha256": "4b02cf95139e059d9ec344fc645b9d0c905882e801b12e9dc04546ae4a3c7176"
    },
    {
      "scene": 7,
      "bytes": 53357,
      "sha256": "c0ef6dc62bb0a6de0425662ca113c76c190e5c8f6d4f009ad13f614aef54bf1a",
      "durationSeconds": 8.0,
      "videoStream": "Stream #0:0(und): Video: h264 (High) (avc1 / 0x31637661), yuv420p, 1280x720 [SAR 1:1 DAR 16:9], 50 kb/s, 24 fps, 24 tbr, 12288 tbn, 48 tbc (default)",
      "width": 1280,
      "height": 720,
      "posterExists": true,
      "posterBytes": 31536,
      "posterSha256": "c77c6c72cc423027a687a82606f8e1e4adba32589bf6a17ba56912be5c94c578"
    }
  ]
}

### What was changed or checked

Kept seven unique8-second1280x720 H.264/yuv420p MP4s and corresponding unique posters; every file is under20MB. Fixed scene1 loop phase after review01.

## Prompt 11

Context: site/ASSET_LOG.md and README.md now exist in outputs/module9-assignment2. Goal: audit every public asset category against provenance, license and credit claims. Constraints: no network/UI; no project edits; do not infer missing voice exists. Output: exact prompt and findings work/capstone2-review-11.json. Check: MP4/posters, 7 ambience plus bell, Three.js license and version, fonts licenses, template credit, original vs stock/generated status. Prompt 11.

### What came back

{
  "findings": [
    "ASSET_LOG.md covers all seven original MP4s, their seven posters, each of the seven synthesized ambience tracks, the choice bell, pending narration, the original model code, both Three.js modules/license, both fonts/licenses, favicon, adapted site code, script export, narration manifest and recording studio.",
    "The audio entries accurately say procedural synthesis rather than field recording. README explicitly distinguishes the earlier proposed filming/Blender plan from the actual vector-animation and live-Three.js production. No stock or retained practice video is asserted.",
    "The local Three.js core declares revision187 and source metadata gives version0.187.0. vendor/LICENSE is MIT with copyright2010-2026 three.js authors, and the module header agrees. The asset log retains the license and credit but could state version0.187.0 directly instead of pointing to ../sources/three-version.json, which may sit outside a site-only publication.",
    "Inter-OFL.txt contains Copyright2020 The Inter Project Authors and SIL OFL1.1. LibreBaskerville-OFL.txt contains Copyright2012 The Libre Baskerville Project Authors, its reserved font name, and SIL OFL1.1. Generic project-author credits in the log are supported by the retained full licenses.",
    "The instructor starter is credited as a course-supplied educational template. No unsupported MIT or public-domain license is invented for it. Tool executables are identified as creation tools rather than media to be served.",
    "Original project asset entries identify authorship/method and AI assistance rather than a standardized redistribution license. That is honest provenance for original coursework; external asset licenses are separately retained.",
    "Both README and the asset log explicitly say real student narration is not yet provided. The current manifest has seven null entries. The voice requirement must remain pending.",
    "README references PROMPT_LOG.md, but that file was not yet present in the site directory at the instant of this review. It still needs to be generated from the actual numbered prompt reports before final publication."
  ],
  "verificationLimits": "Source and file-existence audit only. No browser, microphone, listening, network or deployment verification performed.",
  "mutationsPerformed": "Only the explicitly requested review report was created."
}

### What was changed or checked

Retained all actual MIT/OFL license files and added explicit Three.js0.187.0 provenance. Listed synthesized audio honestly. Missing narration stays explicitly uncredited/pending.

## Prompt 12

Context: Assignment2 requires 7 matching clips, >=4 own clips, 3D, ambience crossfades, own voice, 4 distinct scroll effects, title/reduced motion and honest logs. Goal: final source-based completion audit with specific remaining user action. Constraints: no browser or microphone; never describe the preview as fully complete if voice is absent; distinguish reviewed source from executed tests. Output: exact prompt and findings work/capstone2-review-12.json, plus list all 12 report paths. Check: real files, manifest null entries, recording workflow, public vs local delivery boundary and any remaining blockers. Prompt 12.

### What came back

{
  "findings": [
    "Seven unique original scene MP4s and seven unique posters exist. Read-only FFmpeg metadata checks passed for all seven:8 seconds,1280x720,H.264/yuv420p and well below20MB. The generator is original AI-assisted vector animation, satisfying the permitted creation method rather than claiming filming.",
    "The separate Three.js drawer is genuine box-geometry3D with lights, perspective camera, cards and a sliding tray. Non-overlap and reduced-motion behavior are designed in source, but actual WebGL rendering and phone layout were not browser-verified by this reviewer.",
    "Seven synthesized ambience tracks and a bell cue exist. Source construction has soft edges and closely matched pre-encode RMS. Cross-fades and central audio controls are implemented in source; audible behavior and decoded MP3 levels remain separate checks.",
    "Four distinct scroll effects plus the story-title animation are implemented in source. Their narrative purposes are documented in README and review06. Reduced motion is handled for video, text/title animation, lamp drift, route and3D pose.",
    "The primary remaining user action is seven real own-voice recordings, read exactly from the317-word scene script. The manifest is all null. No narration playback/caption match can be honestly marked complete until those recordings are supplied, integrated and checked.",
    "The recording studio provides exact per-scene text, local preview and downloads. A fresh source read confirms the earlier fixes: Record starts disabled until scripts load, is disabled during permission, microphone tracks stop in catch/onstop/pagehide, and Start is re-enabled only after stop cleanup. No microphone was used in this audit.",
    "A fresh controller source read confirms improvements after earlier reviews: stale global video-token pausing was replaced with current wantsVideo/active/paused/visibility/reduced checks; failed audio contexts are closed; and scene5 bell can run after initial sound loading with a per-visit guard.",
    "Potential issue still present in inspected source: Pause All pauses text/title opacity animations at their current play times. An essential paragraph can remain faint or transparent if paused early. Finish text reveals before freezing other motion or verify a readable paused state.",
    "Twelve actual parent-to-reviewer prompt messages have now been received and individually recorded. PROMPT_LOG.md still needs to be generated with these exact prompts, actual findings, fixes and honest verification limits. These prompts are assistant-authored under student direction, not twelve invented student messages.",
    "This audit establishes local files and source intent only. It does not verify that this Assignment2 revision is public, that the existing live URL has been updated, or that a final email was sent. Final delivery must distinguish preview/local package from deployed work, and must not describe missing narration as complete."
  ],
  "verificationLimits": "Source and file-existence audit only. No browser, microphone, listening, network or deployment verification performed.",
  "mutationsPerformed": "Only the explicitly requested review report was created.",
  "requiredUserAction": "Supply seven real student voice recordings, one per exact scene script."
}

### What was changed or checked

Finished text/title opacity reveals before pausing other motion so paused words remain readable. Prepared preview and narration workflow; full submission remains dependent on seven real recordings.


## Production update after the twelve reviews

The reviews above describe the state before real narration arrived. On 5 December 2026, the student supplied seven original OGG recordings and they were integrated into scenes 1–7. The early reviews' missing-voice findings are now resolved by actual files, not substituted generated speech. The initial native Opus decoder reported frame errors on some inputs; conversion was repeated using FFmpeg's libopus decoder without those errors. Seven MP3 outputs were checked for successful decoding, consistent loudness and peak headroom. Narration state was added to the existing read-only browser diagnostics to check scene switching, mute and pause. No automatic transcription was performed.
