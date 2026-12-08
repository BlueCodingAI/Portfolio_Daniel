# Daniel Johnson, Attorney: portfolio website and résumé

A static website with no build step. Open `index.html` in a browser to view it.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The website: all page text lives here |
| `assets/css/styles.css` | Design, layout and animations |
| `assets/js/main.js` | Bookshelf, catalog card, scroll effects. The shelf's data is the `SETS` list at the top |
| `resume.html` | Source of the downloadable résumé |
| `assets/resume/Daniel-Johnson-Resume.pdf` | The résumé visitors download |
| `assets/resume/resume-preview.png` | Résumé preview shown on the site |
| `scripts/build-resume.ps1` | Rebuilds the PDF and preview from `resume.html` |
| `doc/` | The original LinkedIn résumé, unchanged |

## Common changes

- **Add your headshot:** save a portrait photo (about 900 × 1125 px) as `assets/images/portrait.jpg`. The About section switches to it automatically.
- **Edit the résumé:** change `resume.html`, then run
  `powershell -ExecutionPolicy Bypass -File scripts\build-resume.ps1`
  to regenerate the PDF and the preview image. It uses Microsoft Edge or Google Chrome.
- **Skip the opening animation** when sharing a link: add `?nointro` to the address. The animation also plays only once per browser session.

## Publishing

Upload the whole folder to any static host (GitHub Pages, Netlify, Cloudflare Pages, or your own server). After you have a domain, change `og:image` in `index.html` to a full URL (for example `https://yourdomain.com/assets/resume/resume-preview.png`) so link previews show the image.

## Credits

- Photographs from [Unsplash](https://unsplash.com), free to use under the Unsplash License.
- Fonts: Libre Caslon Display, Libre Caslon Text and Libre Franklin (SIL Open Font License), self-hosted in `assets/fonts`.
