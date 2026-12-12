# RENIA work videos

Only real video clips of work carried out by RENIA SERVICES belong in this
folder. Use MP4 (H.264) for the widest browser and mobile support; WebM is also
supported.

## Add a clip

1. Save the video here, for example `job-2026-001.mp4`.
2. Save a still frame in `public/images/gallery/` if you have one.
3. Open `src/lib/galleryWork.ts` and add an entry to `GALLERY_WORK` with:
   - `kind: "video"`
   - `src: "/videos/job-2026-001.mp4"`
   - `poster: "/images/gallery/job-2026-001.jpg"` (optional)
   - a bilingual `title` and `alt`
   - `category: "home"` or `"pro"`

Videos play directly in the gallery lightbox with native controls and work on
mobile. Do not upload stock footage or generated clips.
