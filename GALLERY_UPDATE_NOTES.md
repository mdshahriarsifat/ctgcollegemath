# Gallery and admin portal update notes

## Changes made

1. Replaced the empty Gallery placeholder with the supplied hover-fan event-stack design: stacked photo previews, hover fan-out, event popup grid and full-view lightbox with previous/next navigation.
2. Connected the public Gallery page to Supabase. It reads published albums from `gallery_events`, reads related images from `gallery_photos`, and resolves each image through the existing `department-public` Storage bucket. Demo images and localStorage fallback content are not used.
3. Added a Gallery management tab to Staff Login for `super_admin` and `content_editor` users. Staff can create/edit/delete event albums, set dates/descriptions/display order/status, upload multiple photos, edit captions and delete photos.
4. Added migration `004_gallery_management.sql` to create the gallery tables, indexes, row-level security policies, access grants and audit triggers. The migration reuses the existing database roles and Storage bucket.
5. Updated the page router so it creates a gallery mount point and signals the gallery script when the Gallery navigation item is selected. This prevents the router from overwriting the gallery UI.
6. Redesigned the complete Staff Login page: updated sign-in and recovery cards, department branding, responsive sidebar navigation, role indicator, workspace layout, content tables, forms, gallery album cards, upload controls and mobile navigation.
7. Kept the admin entry path (`admin.html`), Supabase client configuration (`assets/db.js`), existing email/password authentication, recovery flow, sign-out behavior, profile role check and role-specific tab logic. No new account system or broader permissions were introduced.
8. Preserved the existing shared site navigation, footer and other public pages apart from the gallery routing needed to render the new page.

## Existing files changed

- `gallery.html`
- `admin.html`
- `assets/app.js`
- `assets/admin.js`
- `docs/CONTENT_MODEL.md`

## New files

- `assets/admin.css`
- `assets/gallery.css`
- `assets/gallery.js`
- `supabase/migrations/004_gallery_management.sql`
- `docs/GALLERY_IMPLEMENTATION_GUIDE.md`
- `GALLERY_UPDATE_NOTES.md`

## Implementation order

1. Apply `supabase/migrations/004_gallery_management.sql` in the existing Supabase project's SQL Editor.
2. Upload the update-only ZIP's extracted contents to the root of the existing GitHub repository, preserving the `assets`, `docs` and `supabase` paths. The ZIP file itself should not be uploaded as a repository file.
3. Let the existing GitHub Pages workflow complete.
4. Open the existing Staff Login link, sign in, check role-based tabs, and create a test album.

See `docs/GALLERY_IMPLEMENTATION_GUIDE.md` for detailed instructions.
