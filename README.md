# Studio-Portfolio

## Aryan Studio

A single-page wedding photography and film portfolio for Aryan Studio in Pukhrayan, Kanpur Dehat.

## Preview and build

Use Node.js 22.12 or newer and npm. From this directory run

```sh
npm ci
npm run dev
```

Run `npm run build` for the production website. Serve the contents of `dist/` at the root of the intended domain. Run `npm run preview` to check the build on localhost. The generated `portfolio`, `services` and `contact` directories support requests to the former page paths. The React app also recognizes these paths on hosts that serve a single HTML fallback.

Run `npm run standalone` to regenerate both the production build and `Aryan-Studio.html`. Open this file directly for an offline preview. `Frameshift.html` is a copy for existing local bookmarks. Calling, directions and WhatsApp need an appropriate app or connection.

## Portfolio

- `src/Studio.jsx` contains the introduction to the studio, services, enquiry form and address. `src/Navigation.jsx` contains the phone, WhatsApp and navigation links. Also update the local business metadata in `index.html` when the contact details change.
- `src/Services.jsx` and `src/services.css` animate the six service descriptions and the generated monochrome equipment sheet in `public/equipment.png`. These illustrations represent equipment types. Visitors can use numbered shortcuts, and short screens and reduced motion use a static list.
- The enquiry form validates details and opens a draft in WhatsApp. The visitor reviews the message and sends it there. The site has no separate submission database, booking calendar or payment system.
- `src/photographs.js` contains the shared photograph order, captions, categories and orientation. The final flag in a photo entry rotates a sideways original for display. Keep assets in `public/work/` with literal paths in the source for the standalone build.
- The work is drawn from the [Vercel album](https://aryan-studio.vercel.app/portfolio) and [Pages highlights](https://aryanstudio.pages.dev/). The gallery includes nine album photos and six highlights. It excludes a blank image and a low-resolution thumbnail. The original social links and placeholder videos were omitted. The [services](https://aryan-studio.vercel.app/services) and [contact details](https://aryan-studio.vercel.app/contact) are adapted from the Vercel site.
- The gallery supports touch swipes, arrow keys, Escape and automatic playback. The studio intro and the gallery slideshow are distinct from client videos.

## The scene

Scroll in either direction or select Play intro for the 12-second sequence. Wheel, touch scrolling and navigation keys take over from playback. The studio mark returns to the beginning. Sound is off on first load. The reduced motion preference replaces the camera movement with a crossfade.

- `src/main.jsx` waits for both photographs to decode and the typefaces to load. A short animated wordmark appears if this takes longer than 120 ms.
- `src/useTimeline.js` blends overlapping scroll steps on Motion's frame loop. Touch and fine trackpad steps use shorter easing times than mouse wheel clicks. Playback uses fractional progress and yields to user input.
- `src/Hero.jsx` controls the typography and timecode. React Scroll Parallax animates the viewfinder. If rendering slows for several frames, the hero hides some reflections and glints for the rest of the page visit.
- `src/Camera.jsx` prepares three reusable lens layers at startup and moves the reflections in response to the pointer. `src/Iris.jsx` draws nine curved blades and a brushed steel texture on Canvas.
- `src/Portal.jsx` aligns the wedding photograph by the measured center of the light trail at (991, 665) in the 1999 × 1333 source. On wide screens a second crop keeps the arch in view. The old eclipse has been archived outside the public build.
- `src/Collage.jsx` and `src/collage.css` hold the full wedding photo after the first two thirds of the sequence, dim it from 70% to 81.5%, then fade in three automatic rows from 83% to 98.2%. Their dimensions and spacing vary once per page load. The collage ignores pointer input and pauses offscreen. Reduced motion displays a stationary arrangement.
- The three silent MP4s in `public/films/` are original motion edits of the existing portfolio photographs, created with `../checks/make-films.cjs`. They are not recordings of the events. To substitute client footage, replace the clips with silent MP4s of the same names and adjust the matching posters in `Collage.jsx`. The strips crop to fill their frames. The current clips are 480 × 300.
- `src/Controls.jsx` handles Web Audio and fullscreen. `src/styles.css` contains the desktop and portrait layouts, light reflections and atmospheric animations.

## Artwork

The built-in image generator refined the two original images. The current intro uses [the lens](public/prime.webp) and [the studio wedding photograph](public/work/photo9.jpg). The original eclipse is in [the artwork archive](artwork/totality.webp). Reference images from the first version are in the workspace checks folder. All fonts, images, scripts and styles are local.

<details>
<summary>Lens refinement prompt</summary>

Use case: true product photography. Revision of the reference image of the black cine camera lens. Keep it strictly centered, same scale and same perfectly perpendicular straight-on circular view with same margin, on white. IMPORTANT: elevate this to a real PHOTOGRAPH. Think a very expensive, lightly used professional cinema prime from an actual movie set photographed with a medium format high-res macro setup. Avoid the look of an illustration, avoid CG, toy-like plastic, unreal rainbow swirls, oversaturated pops and brightly glowing red rings. Tactile, photographic, imperfect, precise. Maintain a square centered design with a complete circular, evenly spaced deeply toothed black machined follow-focus gear on white, centered at 50% x 50%, occupying 96% of the square frame. The glass front element is still huge. The center of the deep iris aperture must be exactly dead center. 
Make the black anodized aluminum body surface far more physically convincing with fine decentered specular highlights across the metal, fine concentric circular lathe striations, tiny signs of wear, microscopic lint speckles here and there, intricate narrow stepped ridges on the baffles, subtle highlight hairline at the blackened steel ridges. A single slender authentic muted burnt orange index ring immediately beside the outer teeth, anodized with slight wear, never glowing. Discreet white precision etched lettering and crammed little fine calibration marks. Engraving at top "CINE PRIME" and bottom "35mm T1.4" with very small distance numbers along the sides, no brand. 
Optics must look like actual coated cinema glass with true depth and a very dark recessed aperture inside at center with visible textured overlapping curved steel shutter iris leaves, the black opening has a diameter of 10% of the image. Deep layered real world studio lighting softly reflected across the glass in subtle curved oblong softboxes, luminous complex highlights of midnight blue, soft violet, cyan, small patches of reflected golden amber with dust flecks on the surface. Richer shadows with many tiny hard specular glints. Unretouched luxurious realism, high microcontrast and fine grain, authentic character. Only the outermost extreme edge is near white, the entire background beyond the object plain pure #ffffff white. One individual physical object. Absolutely round and centered, no shadows on background, no body. Square, maximum resolution.

</details>

<details>
<summary>Eclipse refinement prompt</summary>

Use case: photorealistic-natural. Edit this wide landscape film still, keeping the idea, palette, one tiny orange-hooded explorer, dark ridges and orange annular eclipse but making it feel like truly extraordinary, tactile, real large-format cinematography photographed in Iceland. Wide 16:9 aspect ratio. Most important: recompose it so center of the circular eclipse is EXACTLY at the center of the entire image on both the horizontal and vertical axes, at 50% x 50%. Put more richly layered night sky above it so the entire horizon is LOWER, the top of the eclipse is one third of the height down from the top, the bottom of the eclipse is two thirds down, the explorer is standing further down at 79% image height. Keep the eclipse perfectly circular, TOTAL diameter of eclipse = 33 percent of IMAGE HEIGHT. The optical center of the glowing ring should exactly match the optical center of a camera pointing straight into the scene.
Improve realism of the eclipse: a sharp obsidian moon silhouette with an irregular, razor-thin incandescent gold-orange annular sun edge, truthful diamond-ring solar highlights and subtle coronal streamers burning through broken wisps of clouds, velvety deep blacks. One narrow flare, no thick neon tube or graphic strokes. Dramatic slate blue and petrol grey cloud cover overhead. Retain the subdued stormy mood and mysterious quality, with wonderful light spill naturally hitting the ice and snow on the peaks on the sides. Rich wet basalt rock detail and fine textured black shale in foreground, wind whipping the figure's bright orange technical jacket, real atmospheric mist between the steep jagged mountain peaks. Back view of explorer in the horizontal center placed significantly below the eclipse, the explorer very small, full body 8 percent of image height. No illustration, CGI render, fantasy artwork or AI soft plastic texture, no typography or extra graphics. A somewhat grainy, cinematic sharp 35mm film still with landscape widescreen framing and deeply layered scale.

</details>
