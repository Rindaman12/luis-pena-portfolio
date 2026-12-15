# Luis Peña — Professional Portfolio

Responsive, English-language portfolio built with HTML, CSS and JavaScript for Cloudflare Workers Static Assets.

This version intentionally launches **without a demo reel section or empty video player**. The homepage leads from the introduction directly into the project statistics and selected work. Add the reel later using the instructions below.

## Files

- `index.html` — page structure and content.
- `styles.css` — responsive visual design and ready-to-use future demo reel styling.
- `script.js` — mobile navigation and project detail dialogs.
- `wrangler.jsonc` — Cloudflare Workers configuration.
- `package.json` — Wrangler dependency for Cloudflare's remote build.
- `assets/` — add your resume, project stills and future demo reel here.

## Deploy through GitHub and Cloudflare (no local Node.js)

1. Create a GitHub repository and upload the contents of this folder to its root.
2. In Cloudflare, open **Workers & Pages** and choose **Create application**.
3. Choose **Import an existing Git repository**, authorize GitHub and select this repository.
4. Confirm the Worker name is `luis-pena-portfolio`, matching `wrangler.jsonc`.
5. Leave the build command empty.
6. Use `npx wrangler deploy` as the deploy command if Cloudflare does not fill it automatically.
7. Save and deploy. Cloudflare builds and publishes the site in its own environment.
8. Future commits to the connected production branch trigger deployments automatically.

## Add your demo reel later

When your reel is ready:

1. Export an optimized MP4 (ideally 1920×1080, 16:9, H.264 video with AAC audio).
2. Upload it to `assets/` as `demo-reel.mp4`.
3. In `index.html`, find the `.hero-actions` block inside the hero section.
4. Immediately after the closing `</div>` of `.hero-actions`, insert:

```html
<div class="demo-reel">
  <video class="demo-reel-video"
         controls
         playsinline
         preload="metadata"
         poster="/assets/demo-reel-poster.jpg">
    <source src="/assets/demo-reel.mp4" type="video/mp4">
    Your browser does not support HTML video.
  </video>
  <p class="section-footnote">Selected work · Demo reel</p>
</div>
```

5. Upload a poster image as `assets/demo-reel-poster.jpg`. If you do not have one, remove the `poster` attribute.
6. Commit the changes to GitHub. Cloudflare will publish the update automatically.

The `.demo-reel-video` styling is already included in `styles.css`, but nothing is displayed until you add the HTML above.

**Video hosting note:** large video files can consume bandwidth. For a longer or high-bitrate reel, consider embedding it from a video hosting platform rather than storing the MP4 in the repository.

## Customize before publishing

### Project thumbnails
Cards currently use abstract typographic placeholders, not campaign footage. Replace them with authentic project stills in `assets/` and descriptive alt text. Do not present stock imagery as your own client work.

### Resume
Upload your PDF as `assets/luis-pena-resume.pdf`. Replace the resume mail link in `index.html` with:

```html
<a class="button button-secondary cv-button"
   href="/assets/luis-pena-resume.pdf"
   download>Download Resume <span>↗</span></a>
```

### Project credits
Review project details in `script.js` and replace placeholder role text with confirmed credits. Add video links and further details only when verified and approved for public display.

### Contact
Current contact actions use `mailto:` links. A working form that receives and stores submissions requires an additional service or protected Worker endpoint.

## Notes

- No project photos, campaign videos or demo reel are fabricated or included.
- The website is English-only.
- Google Fonts requires an internet connection; system font fallbacks are included.
