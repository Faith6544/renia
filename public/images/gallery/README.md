# RENIA work photos

Only real photos of work carried out by RENIA SERVICES belong in this folder.

## Add a completed job

1. Save the photo here, for example `job-2026-001.jpg`.
2. Open `src/lib/galleryWork.ts`.
3. Add one entry to `GALLERY_WORK` with:
   - `src: "/images/gallery/job-2026-001.jpg"`
   - a short bilingual `title` and `alt`
   - `category: "home"` or `"pro"`
4. If you also have a "before" photo, add it as `before` with its `beforeAlt`.
   The gallery will show the pair automatically.
5. For a video, upload the clip to `public/videos/` and set
   `kind: "video"` plus an optional `poster` image from this folder.

The gallery shows a "photos on their way" panel while the list is empty, so
no stock or generated image is ever presented as RENIA's work.
