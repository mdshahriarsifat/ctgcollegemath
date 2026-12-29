# Content and permission model

## Page editor
Each page has a stable slug, title, publication status, SEO metadata and an ordered JSON array of content sections. Section types are intended to include: hero, rich text, image/text split, programme cards, faculty grid, news feed, statistics, quote, CTA, downloadable resource and contact block. The current editor supports text fields and visibility; the next milestone is a visual preview and drag/drop block editor.

## Roles
- `super_admin`: all pages, design/navigation, staff accounts, roles, all operational records, publishing and audit history.
- `department_staff`: faculty/students, notices, examination uploads, verification and publication; page content access according to assigned permissions.
- `content_editor`: news/events and the public photo gallery; gallery albums and photos can be drafted, published, archived and managed in the Gallery tab.
- `read_only`: review access only.

For production, enforce per-module and per-page permissions in database policies, not only by hiding dashboard buttons. Add a page assignment table for scoped editors and a revision table for rollback.

## Results data lifecycle
`uploaded → processing → needs_review → approved → published` (or `failed`). Only `published` sessions are eligible for public lookup. Preserve the source file, upload identity, AI extraction output, verification identity and timestamps. GPA calculations must use the department's approved grading scheme, not AI output.


## Gallery data model
- `gallery_events` stores one album per department event: title, description, date, display order and publication status.
- `gallery_photos` stores each image and optional caption, linked to its album through `event_id`.
- Image files are stored in the public `department-public` Storage bucket under the `gallery/` folder. Only published album photos are selectable by public visitors.
- Apply `supabase/migrations/004_gallery_management.sql` after the initial schema and production workflow migrations.
