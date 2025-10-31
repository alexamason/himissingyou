# With Love — Small Anniversary Gallery

A warm, simple photo gallery you can open in a browser. Designed for personal pictures — replace the placeholder SVGs in `images/` with your own photos (keep the same filenames or update `index.html`).

What I added
- `index.html` — gallery layout + lightbox
- `styles.css` — warm, soft theme
- `script.js` — lightbox behavior and keyboard nav
- `images/*.svg` — 4 warm placeholder images you can replace

How to use
1. Copy your photos into the `images/` folder. You can replace `photo1.svg`, `photo2.svg`, `photo3.svg`, `photo4.svg` with your JPEG/PNG files. Keep names or update `index.html`.
2. Open `index.html` in your browser (double-click or right-click -> Open with -> your browser).

Tips
- For best layout, use horizontal images ~1200px wide. The gallery uses `object-fit: cover` so images will fill cards.
- If you add or remove photos, call `window.refreshGallery()` in the console to resync the lightbox indexing.

Congratulations on your anniversary — 9/15/23 ❤️

Personalization added
- The gallery header now shows names: `Mason & Alexa`.
- There's a "Show nicknames" toggle in the header to reveal affectionate nicknames ("baby", "princess") — your choice is persisted locally.

Privacy note
- The names/nicknames are stored only in the files and the toggle preference is saved in your browser's LocalStorage. If you'd like the files to be anonymous or to remove names, edit `index.html` and remove or change the text in the header.

New favorite placeholders
- I added three extra placeholder images you asked for (in `images/`):
	- `photo5.svg` — "My favorite of her" (Alexa)
	- `photo6.svg` — "My favorite of us"
	- `photo7.svg` — "My favorite funny pic"

To replace them
- Put your real photo files into `images/` and overwrite those filenames, or change the `src` attributes in `index.html` to point to your new filenames.
- After changing the DOM (adding/removing `.card` entries), open the browser console and run `window.refreshGallery()` to keep the lightbox navigation in sync.

Making iPhone photos fit
- The gallery now detects each image's natural aspect and sets the card size to match, so portrait iPhone photos (taller) and landscape photos will display without odd stretching.
- Tips:
	- If a photo still looks cropped, open it in your editor and move the crop area slightly, or use a slightly wider crop so the important part stays centered.
	- iPhone photos work great at full resolution — the gallery uses `object-fit: cover` so images fill the card while preserving aspect ratio.

	Default 2x3 layout
	- The gallery defaults to a 2 rows × 3 columns view (six visible cards) to keep the layout tidy. If you have more than six images a "Show more" button appears below the grid to reveal the rest.
	- Your choice (expanded/collapsed) is saved in the browser so the gallery will remember whether you wanted to see all images.
