# Portfolio agent guide

This file gives future assistants shared context for Kushal Sethia's portfolio. Read it at the start of a task, then inspect the current files and recent Git history. The repository and the user's latest instructions are the source of truth; this document can become stale.

## Working agreement

- This is Kushal's general portfolio for strategy, consulting, growth and business operations. Keep claims, figures and links accurate; do not invent achievements.
- Preserve the existing visual direction, animation and responsive behavior unless the user requests a change. Respect reduced-motion settings and the site's motion control.
- When the user asks for a preview before publishing, show a reviewable preview and wait for approval. An explicit later request to publish overrides that for the requested change.
- The user reports that the portfolio is now hosted through Vercel. Commits to `main` may trigger a production deployment; verify the actual deployment and custom domains before reporting publication. Never change DNS, domains, another site or hosting settings as a side effect of an unrelated edit.
- Before making changes, fetch the latest `main`, inspect recent commits and preserve other people's work. Don't overwrite changes made from another account. Verify the target branch's current head before pushing.
- After each completed change, add a concise entry to the change log below: date, change, relevant files, verification, and publication status if known. Use accurate details; mark uncertainty explicitly. Update this file in the same commit when practical. Git history remains the authoritative detailed record.
- Do not include secrets, credentials or private personal information in this public repository.

## Project

- Repository: `kushalsethia2027-lgtm/portfolio`; main branch: `main`.
- React, TypeScript and Vite. Run `npm install` or `npm ci`, then `npm run build`. The build output is `dist`.
- Main source is under `src/`; public assets are under `public/assets/`.
- `src/content.ts` holds hero copy and links; `src/Marquee.tsx` contains the moving image rows; `src/Value.tsx` contains the interactive boardroom; `src/Education.tsx` and `src/CameraRoll.tsx` render the education and camera-roll sections. Check the latest source for current behavior.
- The desired hero line is “I find where growth gets stuck and help move it forward.” without a dash between “stuck” and “and”.
- The Unwind After Nine marquee card should match the dimensions of the other cards. The user selected the newer stall photo in `public/assets/marquee/unwind-stall1.jpg`, cropped from the top.
- The user reported mobile image-row glitches and the page jumping to the top when a value card opens. Changes addressing those issues are in the repository; verify on a real mobile device when possible.

## Hosting and domain

- The user reports both portfolio domains now use Vercel, rather than Netlify. Hosting, DNS and certificate settings can change; verify their current state when needed.
- A successful GitHub push is not proof that a deployment or a custom domain is live. Check the deployment status and the exact URL when reporting publication.
- The user's previous Swiggy and other portfolio sites are separate projects. Do not modify them unless requested.

- The former Pioneer image-row card is now the alliantgroup team card; Jet Airways uses the provided project video. Both videos are muted, loop, pause off-screen and respect the motion control.

## Change log

### 2026-12-18

- Removed the fixed CSS canvas mask that clipped outward cheek drag; the shader silhouette continues to deform with the mesh. Added a pull-strength-driven squint and smile lift with spring release, retaining transparent-pixel cleanup and the static mask. Files: `src/LivingPortrait.tsx`, `src/style.css`. Production build passed; desktop 1440px and mobile 390px browser screenshots inspected, with no page overflow. User approved publication; physical-phone touch testing remains outstanding.


### 2026-12-18

- Aligned the visible centres of the lower About illustrations with the top pair on mobile, accounting for transparent image margins. File: `src/style.css`. Production build passed and 390px preview inspected; publication requested.


### 2026-12-18

- Removed extra bottom space in mobile boardroom cards by sizing the copy area to the selected card, and tightened the gap before the Work in Motion Matrix. Files: `src/Value.tsx`, `src/boardroom.css`, `src/projectMatrix.css`. Build and mobile geometry checked; not published.


### 2026-12-18

- Applied the existing portrait silhouette mask to the animated canvas as well as the static fallback, and cleared RGB on fully transparent pixels to prevent a rectangular compositing artifact. Files: `src/style.css`, `src/LivingPortrait.tsx`. Build passed; desktop and mobile local rendering checked, original reported artifact not reproduced locally; publication requested.


### 2026-12-18

- Aligned the lower About illustrations with the visible centres of the upper pair on desktop. File: `src/style.css`. Production build passed; publication requested.


### 2026-12-18

- Replaced opaque portrait compositing with a hand-traced SVG silhouette sampled by WebGL and shared with the static fallback. Removed the background rectangle and foreground-title override; aligned both render paths to the portrait aspect ratio. Preserved gaze, blink, gentle cheek drag and motion controls without preview buttons. Files: `src/LivingPortrait.tsx`, `src/style.css`, `public/assets/portrait/silhouette.svg`. Production build passed; desktop 1440px and mobile 390px high-density browser screenshots inspected for outline, left/right gaze, cheek pull and pause, with no horizontal page overflow. Physical iPhone verification remains outstanding. Submitted for Vercel publication; deployment checked separately.

- Published the user-approved rebuilt portrait with cursor gaze, blink and gentle cheek drag, using an opaque background matched to the hero to avoid damaged transparent edges. Preserved the motion toggle, reduced-motion fallback and newer changes. Files: `src/LivingPortrait.tsx`, `src/main.tsx`, `src/content.ts`, `src/style.css`, `public/assets/portrait/rebuilt-opaque.webp`. Build passed and desktop/mobile browser layouts and pause state checked; physical iPhone verification remains outstanding.

### 2026-12-17

- Restored the original static hero portrait at the user’s request. Files: `src/main.tsx`, `src/content.ts`. Production build passed; publication requested.


### 2026-12-17

- Removed the dynamic SVG filter from the animated portrait canvas, keeping shader edge cleanup, and delayed hiding the static fallback until the first rendered frame. Files: `src/LivingPortrait.tsx`, `src/style.css`. Build passed and local mobile and desktop rendering checked; flicker on physical devices remains unverified. Publication requested.


### 2026-12-17

- Added shared portrait outline cleanup for animated and static rendering paths. Files: `src/LivingPortrait.tsx`, `src/style.css`. Production build passed; animated close-up and static mobile preview inspected; publication requested.


### 2026-12-17

- Increased the interactive portrait silhouette inset to address remaining edge contamination. File: `src/LivingPortrait.tsx`. Build passed; local desktop preview checked; static fallback unchanged. Publication requested.


### 2026-12-17

- Applied a subtle alpha-edge cleanup in the interactive portrait shader to reduce isolated edge speckles without changing the approved portrait image. File: `src/LivingPortrait.tsx`. Build passed; animated canvas screenshots checked at mobile and desktop widths; publication requested.


### 2026-12-17

- Removed the grey colour clamp from the interactive portrait shader; edge speckle cleanup remains unverified. File: `src/LivingPortrait.tsx`. Not published.


### 2026-12-17

- Integrated the newly approved refined portrait with gaze, blink and gentler cheek drag, without preview controls. Removed opaque preview background for hero integration. Retained current About spacing and other account changes. Existing motion toggle and reduced-motion fallback remain. Files: `src/LivingPortrait.tsx`, `src/main.tsx`, `src/content.ts`, `public/assets/portrait/refined-approved-v4.webp`. Build and mobile/desktop checks run before publication.

### 2026-12-17

- Reduced the mobile gap between About copy and the lower illustration row while keeping a visible separation, and tightened the transition to the boardroom. File: `src/style.css`. Production build passed and mobile screenshot checked at 390px; publication requested.


### 2026-12-17

- Rebalanced the lower About illustrations on mobile using their visible artwork bounds to better match the top pair. File: `src/style.css`. Production build passed; mobile layout visually checked at 390px; publication requested.


### 2026-12-17

- Adjusted the two lower About decorations on mobile, reserving space below the copy and balancing their size and positions around the contact button. File: `src/style.css`. Production build passed; publication requested.


### 2026-12-17

- Restored the original static hero portrait in `src/main.tsx` and `src/content.ts`; removed interactive facial animation from the rendered hero. Build passed; not yet published.


### 2026-12-17

- Baked portrait edge cleanup into a new versioned WebP used by the static fallback and animated canvas. Removed runtime SVG filtering, avoiding mobile filter dependence and stale asset URLs. Original facial features and gaze assets retained. Build and desktop/mobile motion-toggle checks passed. Files: `src/content.ts`, `src/LivingPortrait.tsx`, `src/style.css`, `public/assets/portrait/neutral-clean-v2.webp`.

### 2026-12-17

- Centered all four mobile matrix visuals and reserved a consistent mobile boardroom copy height across all five selections to prevent layout-triggered scroll refresh/jumps. Files: `src/Value.tsx`, `src/boardroom.css`, `src/projectMatrix.css`.

- Removed coloured cutout fringe with a shared inset, feathered alpha filter on the static and animated portraits. Original facial pixels and interactions retained. Files: `src/LivingPortrait.tsx`, `src/style.css`. Build and responsive checks performed before publication.

### 2026-12-17

- Integrated the approved living portrait with left/right gaze, blinking and spring cheek drag, without preview buttons. Preserved the motion toggle and static fallback. Files: `src/LivingPortrait.tsx`, `src/main.tsx`, `src/style.css`, `public/assets/portrait/`. Production build passed; publication authorized, deployment verification follows.

### 2026-12-17

- Removed residual right-side portfolio footer marks from all five boardroom slides by extending the white footer cover while retaining the experience attribution. File: `src/boardroom.css`. Production build passed; deployment to be checked.

### 2026-12-17

- Changed Duolingo Code’s View the Pitch to open the user-provided YouTube video in an accessible in-page dialog, with close, Escape, backdrop and external YouTube fallback. Files: `src/Projects.tsx`, `src/projectMatrix.css`. Production build and desktop/mobile interaction checks passed; deployment verification follows.

### 2026-12-17

- Replaced the boardroom projector content with the five user-approved static consulting slides, including the revised GTM slide. Kept chair controls and desktop expand control; added readable mobile text accompanying the slides. Files: `src/Value.tsx`, `src/boardroom.css`, `public/assets/boardroom/slides/*.webp`. Production build passed. Browser checks at 1440, 800, 390 and 320px confirmed all five slides load and switch with no horizontal overflow; desktop expanded view checked. Publishing to GitHub main; Vercel status to be checked.

### 2026-12-17

- Linked the user-provided think-cell certificate to Duolingo Code and NMIMS Brandstorm certificate to Jet Airways in the Work in Motion matrix. Files: `src/Projects.tsx`, `public/files/thinkcell-certificate.pdf`, `public/files/nmims-certificate.webp`. Production build and local link checks passed; Vercel deployment to be verified.

### 2026-12-17

- Reverted the five-column rightward Camera Roll, restoring the preceding vertical scrolling panel at the user’s request. Files: `src/CameraRoll.tsx`, `src/closingSections.css`, `src/lifePhotos.ts`. Publication requested; deployment pending.


### 2026-12-17

- Made Camera Roll a pinned viewing panel, moving the scattered polaroid grid with page scroll; reduced-motion and paused modes use a static accessible gallery. Included a bundled United States flag graphic in the American Dream caption for platforms without flag emoji support. Files: `src/CameraRoll.tsx`, `src/closingSections.css`, `public/assets/camera-roll/us-flag.svg`. Scroll tested at 1440px and 390px; production build passed. User approved publication, Vercel deployment pending.


### 2026-12-17

- Allowed Camera Roll captions to expand and adjusted longer caption text on desktop and mobile, including Pratham Mittal. Files: `src/CameraRoll.tsx`, `src/closingSections.css`. User requested publication; build and deployment status to be checked.


### 2026-12-17

- Replaced the single-line Camera Roll with five scattered rows of three polaroids. Desktop uses three columns and phones use two for readable captions; the page scroll reveals each row. American Dream and NASA HQ start the gallery, A1 is in the middle, and beach and mountain remain adjacent. Files: `src/CameraRoll.tsx`, `src/closingSections.css`, `src/lifePhotos.ts`. Build passed; user approved publication; Vercel status pending.


### 2026-12-17

- Added 13 photos and two muted looping videos to Camera Roll using supplied filenames as captions, with one emoji per caption and requested adjacent pairs. Staggered the cards while arranging their scroll path to reveal every card. Files: `src/CameraRoll.tsx`, `src/lifePhotos.ts`, `src/closingSections.css`, `public/assets/camera-roll/`. Browser geometry checked at 1440px and 390px; build passed; user approved publication, Vercel status pending.


### 2026-12-17

- Matched desktop matrix column heading size to the row axis labels and centered the column headings. File: `src/projectMatrix.css`. Build passed; user approved publication, Vercel status pending.


### 2026-12-17

- Anchored the desktop boardroom “Your seat” contact box above the bottom edge of the image so it remains fully visible. File: `src/boardroom.css`. Production build passed; user approved publication, Vercel status pending.


### 2026-12-17

- Put “at NMIMS Brandstorm” on a new line in the Jet Airways result while retaining the shared result styling. File: `src/Projects.tsx`. User requested publication; build and Vercel deployment to be checked.


### 2026-12-17

- Reduced and matched desktop matrix result typography, widened the copy area and tightened vertical spacing. File: `src/projectMatrix.css`. Build passed; browser checks at 1440px and 1920px confirmed Jet Airways result takes two lines and CardIQ one, all four at 12px; mobile wraps naturally at 17px. User approved publication.

### 2026-12-17

- Restored compact desktop matrix dimensions, top-aligned contained artwork and kept pitch and certificate buttons together. File: `src/projectMatrix.css`. Production build passed; desktop screenshot and responsive browser checks completed; deployment to be verified.

### 2026-12-16

- Slightly enlarged the complete matrix illustrations: widened desktop artwork area from 53% to 58%, allowed copy to wrap at 40% width, and increased minimum cell height to 320px. Tablet/mobile artwork height increased to 240/260px. Kept contain sizing, no transforms, no negative desktop insets and no shading. File: `src/projectMatrix.css`. Production build passed; screenshots inspected at 1440 and 390px. Browser checks at 1440, 1051, 1024, 390 and 320px passed, including desktop image containment and separation from text. Publishing through GitHub main; deployment checked separately.

### 2026-12-16

- Fixed cropped matrix illustrations by replacing cover sizing with contain and removing the negative right inset. Widened the artwork area and narrowed the copy column for natural wrapping. Transparent images remain right-aligned with no left fade. File: `src/projectMatrix.css`. Production build passed; browser checks at 1440, 1051, 1024, 390 and 320px confirmed image loading, no copy clipping or page overflow. Desktop checks assert entire image boxes stay within cells and separate from text; screenshot inspected. Publishing through GitHub main; live deployment checked separately.

### 2026-12-16

- Removed the desktop matrix artwork’s left-edge gradient mask so transparent illustrations display clearly without dark fading. File: `src/projectMatrix.css`. Production build and browser checks at 1440, 1051, 1024, 390 and 320px passed with all images loaded, no copy clipping, horizontal overflow or runtime errors. Desktop screenshot inspected. Publishing through GitHub main; deployment checked separately.

### 2026-12-16

- Removed the baked-in backgrounds from all four matrix illustrations with transparent WebP assets; enlarged and right-aligned artwork to the desktop cell edges, allowing copy to wrap in a protected left column. Mobile retains stacked readable content and right-aligned transparent artwork. Files: `src/projectMatrix.css`, `src/Projects.tsx`, `public/assets/projects/{duolingo,jet,nimantran,cardiq}.webp`. Production build passed. Browser checks at 1440, 1051, 1024, 390 and 320px confirm all images load, no copy clipping, horizontal overflow or runtime errors; desktop/mobile screenshots inspected. Publishing through GitHub main; Vercel status checked separately.

### 2026-12-16

- Revised matrix artwork to fill and blend into the right side of each desktop quadrant with a dark overlay protecting full text. Preserved published matrix dimensions: 604.34px height at 1440px, mobile unchanged at 2367.75px. File: `src/projectMatrix.css`. Browser checks confirm image loading and no horizontal overflow at 1440px and 390px. Regenerated all four illustrations as square compositions with complete subjects and no embedded headings, using contain sizing to avoid cropping. Updated WebP assets and image dimensions in `src/Projects.tsx`. Desktop screenshot confirms the same 604.34px matrix height. User approved the actual browser preview. Production build passed; approved for publication through GitHub/Vercel.

### 2026-12-16

- Updated the Jet Airways pitch link to the user-provided revised deck, hosted locally at `public/files/jet-airways-revised-deck.pdf`. File: `src/projects.ts`. PDF text extraction verified. Added the four approved colourful WebP project visuals with separate readable copy/art columns on desktop and stacked mobile layouts (`src/Projects.tsx`, `src/projectMatrix.css`, `src/projects.ts`, `public/assets/projects/`). Production build passed; screenshots checked at 1440×900 and 390×844, all images loaded and no horizontal overflow. User approved publication; pushing to GitHub for Vercel.

### 2026-12-16

- Removed Camera Roll heading punctuation, matched its grey gradient to Work in Motion, and matched Education heading sizing to the matrix with natural wrapping. Files: `src/CameraRoll.tsx`, `src/closingSections.css`, `src/education.css`. Production build passed; approved for publication, Vercel status pending.

### 2026-12-16

- Matched the Camera Roll heading colour and full stop to the Work in Motion heading grey. File: `src/closingSections.css`. Production build passed; approved for publication, Vercel status pending.

### 2026-12-16

- Centred the Camera Roll heading to match the Work in Motion typography, and kept the Education heading on one line. Files: `src/CameraRoll.tsx`, `src/Education.tsx`, `src/closingSections.css`, `src/education.css`. Production build passed; browser checks at 320px, 390px and 1440px confirm matching Camera Roll and matrix heading sizes and centered alignment, with Education on one line. Approved for publication; Vercel deployment status pending.

### 2026-12-15

- Matched Work in Motion, Education and Camera Roll headings to the boardroom heading’s responsive display typography, and reduced top spacing before Press a Key. Files: `src/projectMatrix.css`, `src/education.css`, `src/closingSections.css`. Production build passed; visual verification pending. Approved for publication, Vercel status pending.

### 2026-12-15

- Compacted the desktop Work in Motion matrix, reducing its width, row height and spacing while keeping text and controls readable. File: `src/projectMatrix.css`. Production build passed; browser measurements show a 480px matrix height at 1440×900 and 1280×720. Approved for publication; Vercel status pending.

### 2026-12-15

- Kept education all education card content at full opacity throughout the scroll so all cards retain consistent colour. File: `src/Education.tsx`. Production build passed; approved for publication, Vercel status pending.

### 2026-12-15

- Kept achievement bullets within consistent card padding during reveal by replacing vertical movement with a fade. File: `src/Education.tsx`. Production build passed; browser measurements confirm consistent programme-to-first-bullet spacing at desktop and mobile widths. Approved for publication; Vercel status pending.

### 2026-12-15

- Combined Masters’ Union scholarship details into one bullet and added the user-provided CommerceX role and events result as the third bullet. File: `src/education.ts`. Production build passed; approved for publication, Vercel status pending.

### 2026-12-15

- Kept education programme labels at a consistent distance from the location while retaining their fade reveal. File: `src/Education.tsx`. Production build passed; approved for publication, Vercel status pending.

### 2026-12-15

- Replaced the Masters’ Union and Osmania education logos with the corresponding transparent assets from the user-provided saiharsha.in reference; displayed the white artwork in black on light cards. Files: `src/education.ts`, `src/education.css`, `public/assets/education/masters-reference.webp`, `public/assets/education/osmania-reference.webp`. Production build passed; browser verification pending. Approved for publication, Vercel status pending.

### 2026-12-15

- Consistent education logo-to-title spacing, visible achievement bullets and removed white logo containers using transparent styling and blending. Files: `src/Education.tsx`, `src/education.css`. Production build passed; browser verification pending. Approved for publication; Vercel deployment status pending.

### 2026-12-15

- Widened and left-aligned the closing biography for a shorter desktop layout, preserving readable text and natural wrapping on mobile. File: `src/closingSections.css`. Production build passed; browser measurements confirm three desktop lines and left alignment, with natural mobile wrapping. Approved for publication; Vercel deployment status pending.

### 2026-12-15

- Reduced the education-to-camera-roll gap and removed unnecessary timeline pinning when all cards fit; retained scroll distance where horizontal travel is needed. Files: `src/Education.tsx`, `src/education.css`. Production build passed; browser verification pending. Approved for publication; Vercel deployment status pending.

### 2026-12-15

- Aligned education card logos by removing their initial vertical reveal offset while retaining the fade animation, and reordered the cards chronologically from 2017 to 2026. File: `src/Education.tsx`. Production build passed; browser measurements confirm matching logo top offsets across all four cards at desktop and mobile widths. Approved for publication; deployment status pending.

### 2026-12-15

- Reduced education card width, typography and internal spacing while keeping text readable; preserved horizontal scrolling. File: `src/education.css`. Production build passed. Desktop and mobile screenshots checked; horizontal scrolling can show partial cards between stops. Approved for publication; deployment status pending.

### 2026-12-15

- Reduced gaps around the about, boardroom, matrix and education sections; hid the desktop boardroom selector while retaining chair controls and mobile selector; changed the education background to black. Files: `src/style.css`, `src/boardroom.css`, `src/projectMatrix.css`, `src/education.css`. Production build passed; visual verification pending. Approved for publication; deployment status to be checked.

### 2026-12-15

- Corrected horizontal education route fill to use the measured SVG path length and scroll progress in `src/Education.tsx` and `src/education.css`. Production build passed; visual verification pending. Publishing through GitHub; Vercel status to be checked.

### 2026-12-15

- Adapted the education timeline to a horizontal scroll journey with a curved progress path while retaining the original cards, node animation and content reveals. Files: `src/Education.tsx`, `src/education.css`. Production build passed; browser verification pending. Approved for publication; Vercel deployment status to be checked.

### 2026-12-15

- Restored the original vertical education timeline, scroll-following fill, expanding nodes and content reveals in `src/Education.tsx` and `src/education.css`, retaining the current education data. Production build passed; browser verification pending. Publishing through GitHub; deployment status to be checked.

### 2026-12-15

- Fixed education pathway progress to reveal the dotted stroke continuously as the visitor scrolls. Files: `src/Education.tsx`, `src/education.css`. Production build passed; browser verification pending. Approved for publication through GitHub; deployment status to be checked.

### 2026-12-15

- Replaced the education timeline with a horizontal curved dotted pathway, progressing through four chronological stops as the visitor scrolls down. Preserved the existing education copy, anchor and Lenis lifecycle. Removed the abandoned car draft and its added dependencies. Files: `src/Education.tsx`, `src/education.css`. Production build passed. Desktop 1440×900 and mobile 390×844 browser checks found no page errors or horizontal page overflow. Reduced-motion and paused mode use a normal flowing list. Pushed implementation commit `9bba854` to GitHub main. Live deployment verification is blocked because requests to the custom domain return HTTP 403 from this environment.


### 2026-12-15

- Replaced the closing bio placeholder with the user-approved third-person profile. Deployment status to be checked after push.


### 2026-12-15

- Renamed Work in Motion matrix axes to Strategy Projects and Business & Operations at the user's request; project positions and content remain unchanged. Deployment status to be checked after push.


### 2026-12-15

- Removed the black panels behind the five boardroom visuals with transparent WebGL backgrounds and transparent static fallback assets. Existing motion and reduced-motion behavior are retained. Deployment status to be checked after push.


### 2026-12-15

- Changed boardroom chair selection to update the projector in place instead of automatically enlarging it. The optional full-story control remains available; mobile behavior is unchanged. GitHub deployment status to be checked after push.


### 2026-12-15

- Added the user-supplied P. Obul Reddy school logo as a locally hosted WebP and updated the education entry. Publication and live image verification follow the GitHub push.


### 2026-12-15

- Replaced How I Create Value with the approved black-background boardroom, renamed “What I bring to the table.” Preserved the original room and added the sixth contact chair. Five accessible chair controls open full projector slides with approved capability copy, results and short 3D animations. Mobile uses an enlarged slide below the room. Content is in `src/boardroomContent.ts`; implementation in `src/Value.tsx`, `src/BoardroomGraphic.tsx`, `src/boardroomScene.js`, `src/boardroomScene.d.ts`, `src/boardroom.css`; optimized assets in `public/assets/boardroom/`. Preserved the newer Work in Motion Matrix from the other account. Production build passed. Browser checks covered 320–1440px, all five selections without scroll jumps or overflow, animation frames, live reduced-motion changes, the existing motion toggle and the sixth-chair contact link. User approved GitHub main publication through existing Vercel integration; deployment status is checked separately after push.

### 2026-12-14

- Removed matrix heading size overrides in `src/projectMatrix.css` to restore the original Work in Motion responsive font sizing and line height. All heading words share the same size and wrap naturally. CSS-only change, publishing through GitHub to Vercel.

- Replaced the stacked projects with the approved Work in Motion Matrix in `src/Projects.tsx` and `src/projectMatrix.css`. Preserved original heading font, existing links and other sections. Updated project copy and Duolingo's 384-team result. Certificate buttons await uploads. Desktop and mobile checks passed with four projects and no horizontal overflow. Production build passed. User approved publication through GitHub main to Vercel.


The following entries summarize verified Git commits, not a complete account of earlier work. Commit dates use UTC. Git history contains the exact changes.

### 2026-12-13

- Rebalanced desktop value proof and project cards between their prior sizes, with taller visual areas. Files: `src/valueMobile.css`, `src/projects.css`. Production build passed; desktop visual and deployment verification pending.

- Replaced a corrupted P. Obul Reddy logo asset reference with the school’s Instagram profile image supplied by the user. File: `src/education.ts`. Build passed; remote image loading and deployment status need verification.

- Made the desktop value proof box narrower, targeting 50% width with a 700px lower bound to preserve the side-by-side layout. File: `src/valueMobile.css`. Build and visual verification pending.

- Positioned the five value visuals alongside their copy on desktop and reduced desktop project card width to 75% with a smaller image area. Files: `src/valueMobile.css`, `src/projects.css`. Production build passed; desktop layout and deployment verification pending.

- Widened desktop value visuals to their available column width to relieve cramped layouts. File: `src/value.css`. Production build passed; visual and deployment verification pending.

- Gave mobile value figures the full available card width and reduced their desktop width by 25% from the previous 85% sizing. File: `src/value.css`. Production build passed; desktop/mobile visual overflow and deployment checks pending.

- Removed the value-visual zoom wrapper after reports of stretching and overflow; constrained figures and reduced mobile copy size without distorting the scene layouts. Files: `src/Value.tsx`, `src/value.css`. Production build passed; visual verification and Vercel deployment status pending.

- Reduced the five desktop value card visuals by 50% and restored the earlier mobile 50% sizing as requested. File: `src/value.css`. Production build passed; desktop visual and Vercel deployment verification pending.

- Reduced the five mobile value visuals by a further 20% from their previous size. File: `src/value.css`. Production build passed; mobile visual and Vercel deployment verification pending.

- Reduced the five value card visuals by 50% on mobile using a scaled layout wrapper. Files: `src/Value.tsx`, `src/value.css`. Production build passed; mobile visual and Vercel deployment verification pending.

- Changed value accordion position correction on touch devices to use native scrolling rather than Lenis. File: `src/Value.tsx`. Production build passed; mobile device verification and deployment status pending.

### 2026-12-12

- Adjusted the value accordion to keep the selected heading in place when another row closes. Files: `src/Value.tsx`, `src/value.css`. Production build passed; desktop and mobile browser interaction requires verification. Vercel deployment status to be verified.

- Added the provided Duolingo final deck PDF and linked it from the Duolingo Code project. Files: `public/files/duolingo-final-deck.pdf`, `src/projects.ts`. Production build passed; Vercel deployment status to be verified.

- Added the user-approved Jet Airways result: Top 5 nationally among 300+ teams at NMIMS Brandstorm, alongside the six decision gates, in `src/projects.ts`. Achievement checked against the user's résumé. Production build passed; Vercel deployment status to be verified.

- Updated CardIQ’s result in `src/projects.ts` to the user-approved wording: built and launched a credit card rewards platform reaching 45 active users managing multiple cards in its first month. Production build passed locally. Pushed to GitHub main; Vercel deployment status not yet confirmed.

- Updated CardIQ’s result in `src/projects.ts` to 45 active users with multiple credit cards within one month of launch, as reported by the user. Strengthened the wording to connect building and launching the product with this first-month traction; removed the repeated CardIQ name from the result at the user’s request. Preserved the existing product context and shared typography. Publishing through GitHub main to Vercel; verify deployment separately.

- Added a Nimantran social gathering discovery project card and link using user-provided details, without mentioning the product pivot as requested. Updated the project count. Files: `src/projects.ts`, `src/Projects.tsx`, `AGENTS.md`. Revised the description to “Built and developed” at the user’s request. Uses the shared project-card typography. Strengthened the result to “Built, launched and reached 50+ users within two weeks” following the user’s explicit clarification that this is an actual result; not independently verified. User approved publication. Production build passed; submitted through GitHub main for Vercel deployment. Verify live deployment separately.

- Removed the Coca-Cola Bottling Process and NourishLoop project cards, adjusted the project count, and removed an obsolete Netlify-specific redirect. Kept the Jet Airways Netlify deck URL at the user’s request; it returned 404 when checked. Updated hosting context to Vercel per the user. Files: `src/projects.ts`, `src/Projects.tsx`, `src/projects.css`, `public/_redirects`, `AGENTS.md`. Production build passed; deployment status to be verified. Nimantran details are pending from the user.

- Replaced the Pioneer image-row card with the alliantgroup team video and added the Jet Airways video to its card, removing its last seven seconds. Files: `src/Marquee.tsx`, `public/assets/marquee/alliant-team.mp4`, `jet-airways.mp4` and their poster images. Production build passed locally; deployment status should be verified after pushing.

### 2026-12-11

- `26b420b` and `0c75586`: commits titled “Improve scrolling and work card responsiveness.” Inspect their diffs for exact scope.
- `534e9d7`: “Reduce gap before camera roll.” Inspect the diff for exact scope.
- `015a6cd`: smoothed image-row scroll movement and removed a mobile scroll correction when value cards open; changed `src/Marquee.tsx` and `src/Value.tsx`. Local production build passed before push; physical-phone verification was not confirmed.
- `4fb939f`: replaced the Unwind marquee image with the user-provided stall photo, restored same-size card framing, and positioned the photo crop. Netlify deployment was observed as ready.
- `25dc262` and `560b5e4`: removed the dash from the hero introduction and matching page description. Netlify deployment was observed as ready; users may need to refresh cached copies.
- `8561377`: commit titled “Fix corrupted approved portrait asset.” Inspect the diff for exact scope.
- Earlier photo framing commits `501aa8a`, `285150a`, and `fd78219` were superseded by the later photo replacement above.
- This guide was added to share verified context and establish the ongoing change-log process.


- Updated the browser tab title to “Kushal Sethia - Portfolio” in `index.html`.
