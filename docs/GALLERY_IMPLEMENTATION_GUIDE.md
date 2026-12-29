# Gallery and admin redesign — implementation guide

This update replaces the empty Gallery placeholder with the event-stack gallery shown in the supplied `Gallery.html` reference. It also gives the existing Staff Login / management portal a complete visual redesign. The public Gallery reads published albums from Supabase; it is not demo content and is not stored in a visitor's browser.

## What this update includes

### Public gallery
- Event albums with a title, event date, description, display order and publication status.
- Multiple photos per event album (JPG, PNG and WebP; up to 10 MB per image, matching the existing `department-public` bucket limit).
- An optional caption for each photo. Captions can be edited after upload.
- Draft, published and archived states. Only published albums and their photos are visible publicly.
- Hover fan-out on desktop, tap-to-fan / tap-again-to-open on touch devices, an event photo grid popup and a full-screen lightbox with previous/next controls.

### Staff management portal
- A new sign-in screen and responsive management workspace with a left navigation sidebar, role indicator, content area, styled forms and data tables.
- Existing access URL (`admin.html`), Supabase client configuration, email/password sign-in, password recovery flow and sign-out behavior are retained.
- Existing roles and role-based permissions remain controlled by the same database profile check: `super_admin`, `department_staff` and `content_editor`.
- Existing management actions remain available according to role: notices, teacher records, website text, gallery, results, messages, activity and version history.

The gallery is a photo gallery, so its upload workflow accepts image files only. It does not add PDF or other document attachments to gallery events.

## 1. Apply the Supabase migration first

1. Open the Supabase project already configured in `assets/db.js`.
2. Open **SQL Editor** and create a new query.
3. Open `supabase/migrations/004_gallery_management.sql` from this project, copy the entire file and paste it into the SQL Editor.
4. Run the query once. It creates `gallery_events` and `gallery_photos`, adds their row-level security policies, and grants gallery editors permission to remove files from the `gallery/` folder in the existing `department-public` Storage bucket.
5. In **Table Editor**, confirm that `gallery_events` and `gallery_photos` now exist. In **Storage**, confirm that the existing `department-public` bucket is still present.

This migration is designed to run after the project's existing migrations `001_initial_schema.sql`, `002_production_workflows.sql` and `003_visual_editor_and_site_settings.sql`. Do not rerun the old migrations just for this update. If Supabase reports that `publish_status`, `app_role` or `write_content_audit()` is missing, stop and check that the existing schema migrations have been applied before running migration 004.

## 2. Update the existing GitHub repository

Keep using the existing `ctgcollegemath` repository and the branch already configured for GitHub Pages. Do not create a new repository, change the Pages source, or replace `assets/db.js`.

### Recommended: upload only the update files

Extract the update-only ZIP. The extracted folder will contain `admin.html`, `gallery.html`, `assets/`, `docs/` and `supabase/`. Open that extracted folder, select everything inside it (Ctrl+A), then drag the selected contents into the upload area opened with **Add file → Upload files** on the repository root. Do not drag the ZIP itself or place the files inside a new repository subfolder. Keep the relative folders (`assets`, `docs`, and `supabase`) intact. This updates only the gallery/admin files and leaves unrelated repository files alone.

Existing files to replace:

- `gallery.html`
- `admin.html`
- `assets/app.js`
- `assets/admin.js`
- `docs/CONTENT_MODEL.md`

New files to add:

- `assets/admin.css`
- `assets/gallery.css`
- `assets/gallery.js`
- `supabase/migrations/004_gallery_management.sql`
- `docs/GALLERY_IMPLEMENTATION_GUIDE.md`
- `GALLERY_UPDATE_NOTES.md`

### If using the complete website ZIP instead

Extract it, open the inner `ctgcollegemath-main` folder, then select and upload the files and folders inside it to the repository root. Do not upload the ZIP file itself and do not upload the outer `ctgcollegemath-main` folder as a new subfolder. Uploading the complete project will replace repository files with matching paths; files not present in the ZIP are not automatically deleted. For that reason, the update-only ZIP is the safer option when the current repository may contain additional or newer work.

GitHub's browser upload currently permits up to 100 files per upload and 25 MiB per file. This update-only package is well below those limits. After uploading, review the file list and commit with a message such as `Add dynamic gallery and refresh admin portal`.

Do not delete other site files, the existing `images/` folders, `.github/workflows/`, `src/`, or any other repository-only files. They may be needed by the current deployment or later site features.

## 3. Deploy and test the admin portal

1. Allow the existing GitHub Pages workflow to complete.
2. Open the same Staff Login link on the website. The access path remains `admin.html`.
3. Sign in using an existing account. No new account, role, Supabase project or login URL is introduced by this visual redesign.
4. Check that the tabs visible to the account match its existing role.
5. Open the Gallery tab, choose **Add event album**, enter its title and optional details, then save.
6. Choose one or more JPG, PNG or WebP files and select **Upload selected photos**. Each selected photo is uploaded to `department-public/gallery/<event-id>/...` and connected to the event in `gallery_photos`.
7. Edit photo captions with **Save caption**. Publish the album when it is ready to appear publicly.

## Access and data notes

- `super_admin` and `content_editor` can create, edit, publish, archive and delete gallery albums and photos.
- `department_staff` retains its existing content permissions but is not given the Gallery tab by this update.
- Visitors can read only published albums and their photos.
- The public image bucket remains public because the visitor-facing gallery must load photos without signing in. Uploading and deleting still require an authorised staff session.
- Photo rows are stored in `gallery_photos`; album metadata is stored in `gallery_events`; image binaries live in Supabase Storage.
- Removing an album deletes its photo rows and then attempts to remove the corresponding Storage files. If Storage cleanup fails, the album will still be removed from the public page and the unused files can be cleaned up by a Super Admin.
- The visual redesign does not alter the database role definitions or widen the access permissions.
