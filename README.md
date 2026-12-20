# Department of Mathematics — Chittagong College

A React + TypeScript departmental website and CMS release candidate, designed for GitHub Pages with Supabase authentication, database, storage and Edge Functions.

## What is implemented

### Public website
- Responsive homepage and shared institutional navigation/footer.
- Department pages for Why Mathematics, Honours, Masters, Research, Faculty & Staff, News & Events, Resources and About.
- Public faculty directory reads published faculty records from Supabase.
- News and notice feed reads published records from Supabase.
- Results lookup asks for academic session, examination, roll and registration number; the server returns only the matching published record.
- Additional page slugs can render through the generic page route.

### Administrator workspace
- Supabase email/password login; no public registration screen.
- Role-aware workspace: Super Administrator, Department Staff, Content Editor and Read Only.
- Super Administrator page manager: edit page title, section title/body/image URL, visibility, order, add/remove sections and draft/published status.
- Faculty CRUD for authorized staff, including biography, education, research interests, contact details, photo URL/path and publication status.
- Student directory CRUD for authorized staff. Student directory data is not publicly selectable.
- Notices and news CRUD with draft/review/published states and attachment/image URL fields.
- Staff invitations and role activation/deactivation through a protected Edge Function. Super Admin cannot be created/promoted through the normal staff screen.
- Page revision snapshots and content audit triggers are included in migration 002.

### Examination results
- Staff can upload PDF, XLSX or XLS files.
- Excel data and selectable PDF text are extracted in the browser. Scanned PDFs can use browser-side Tesseract OCR.
- AI-assisted extraction is performed server-side. The AI prompt explicitly forbids guessing or calculating marks and grades.
- Staff can edit extracted names, roll, registration, GPA, status and subject JSON before saving.
- Records are stored in a private bucket and remain unpublished until staff verification.
- Public lookup requires session, examination, roll and registration number and returns one matching published record.

## Important limitations / launch status

This is a substantially implemented release candidate, **not a certified production deployment**. A live build could not be verified in this environment because the npm package registry connection timed out. Install dependencies and run the build locally before publishing.

The CMS uses structured content sections rather than a free-form WordPress/Gutenberg canvas. It supports section text, image URL, visibility and ordering; it does not yet provide drag-and-drop visual positioning, an in-dashboard page revision restore interface, or a fully editable global theme/navigation/footer settings screen. The page editor is restricted to Super Administrators. Header/footer branding and the main navigation are currently maintained in source code.

Image and document fields accept a URL or a Supabase storage path; the current CRUD forms do not include a polished media-library picker. Upload files to the appropriate Supabase bucket and paste their public URL or storage path. Private examination source files are uploaded by the result-import workflow.

AI extraction is not authoritative. Staff must compare every row and every subject mark/grade against the original source before publishing. OCR quality depends on scan quality and language. Tesseract is configured for English; Bengali or mixed-language result sheets may need a Bengali OCR model and additional testing. GPA/grade calculations are not performed by AI and must follow the official National University grading rules if added later.

The included lookup rate limiter is a basic safeguard, not a substitute for CAPTCHA, monitoring, abuse detection and an institutional privacy review. Before publishing real student results, the college must approve which fields may be displayed and for how long. Do not upload real student data until security policies and access have been tested with separate accounts.

## Requirements

- Node.js 20+ (Node 22 recommended)
- npm
- A Supabase project dedicated to this department
- An OpenAI API key if AI-assisted extraction is required
- GitHub repository with GitHub Actions and Pages enabled

## Local development

1. Extract this folder.
2. Copy `.env.example` to `.env`.
3. Fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (the publishable/anon key only).
4. Run `npm install`.
5. Run `npm run dev`.
6. Before deployment, run `npm run build` and fix any errors.

Never put the Supabase service-role key or OpenAI API key in `.env` variables prefixed with `VITE_`, frontend source code, or GitHub Pages assets.

## Supabase setup

Create a new Supabase project. Do not reuse another club or department project's database unless the institution has explicitly approved shared infrastructure and the access model.

### 1. Apply database migrations

In Supabase Dashboard → SQL Editor, run these files in order:

1. `supabase/migrations/001_initial_schema.sql`
2. `supabase/migrations/002_production_workflows.sql`

The first migration creates profiles, roles, pages, faculty, student directory, notices, news, examination sessions, results, audit logs and the two storage buckets. The second adds page revision snapshots, content audit triggers and tighter news publishing permissions.

### 2. Create the first Super Administrator

1. In Supabase → Authentication → Users, create/invite the first administrator.
2. Copy that user's UUID.
3. Run this SQL after replacing the values:

```sql
insert into public.profiles (id, full_name, role, is_active)
values ('AUTH-USER-UUID', 'Administrator Name', 'super_admin', true);
```

Disable public sign-ups in Supabase Authentication settings. Invite subsequent staff through the dashboard after the `manage-staff` function is deployed.

### 3. Configure Auth URLs

In Supabase → Authentication → URL Configuration:
- Set Site URL to the final public website URL.
- Add the GitHub Pages URL and any custom domain URL to Redirect URLs.
- For a project repository, the default URL is `https://USERNAME.github.io/REPOSITORY/`.

### 4. Deploy Edge Functions

Install the Supabase CLI, sign in and link your project:

```bash
supabase login
supabase link --project-ref YOUR_PROJECT_REF
supabase functions deploy student-result-lookup
supabase functions deploy normalize-result
supabase functions deploy manage-staff
```

Set function secrets (replace placeholders locally; never commit these values):

```bash
supabase secrets set SUPABASE_URL=https://YOUR_PROJECT.supabase.co
supabase secrets set SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
supabase secrets set SUPABASE_SERVICE_ROLE_KEY=YOUR_SUPABASE_SERVICE_ROLE_KEY
supabase secrets set OPENAI_API_KEY=YOUR_OPENAI_API_KEY
```

The service-role key is used only inside trusted Edge Functions. The OpenAI key is needed only for AI extraction. AI-provider usage may incur separate charges.

## GitHub publishing — recommended method

You can upload the **whole project folder**. Do not upload only `src`, and do not upload `dist` as the source repository. GitHub Actions builds `dist` automatically.

### Option A: GitHub Desktop (easiest for a complete folder)

1. Extract `math-dept-website-starter.zip`.
2. Install GitHub Desktop and sign in.
3. Choose **File → Add Local Repository**. Select the extracted `math-dept-website` folder. If it is not already a repository, choose **Create a repository** and select that folder.
4. Name the repository, for example `chittagong-college-math`.
5. Commit all files with a message such as `Initial department website`.
6. Choose **Publish repository** and publish it to your GitHub account. A public repository is fine for source code because secrets are not stored in it.

### Option B: GitHub website upload

1. Create a new empty repository on GitHub.
2. Open the repository and choose **Add file → Upload files**.
3. Open the extracted `math-dept-website` folder on your computer and upload its contents, including the hidden `.github` and `supabase` folders. Hidden folders may not be selected by some file pickers; GitHub Desktop is safer.
4. Commit the files to the `main` branch.

### Add GitHub Actions secrets

In your repository → Settings → Secrets and variables → Actions → New repository secret, add:

- `VITE_SUPABASE_URL` = your Supabase project URL
- `VITE_SUPABASE_ANON_KEY` = your Supabase anon/publishable key

Do not add the service-role key or OpenAI key to GitHub Actions frontend secrets.

### Enable Pages deployment

1. Open repository → Settings → Pages.
2. Under Build and deployment, choose **GitHub Actions** as the source.
3. Open the Actions tab and watch the `Deploy website to GitHub Pages` workflow.
4. When the workflow completes successfully, GitHub shows the published URL.
5. Each push to `main` triggers a new build and deployment.

The website routes use hash-based URLs for GitHub Pages compatibility.

## Optional custom domain

In GitHub repository → Settings → Pages, enter the custom domain you want to use and follow the DNS records GitHub displays. Add the domain's DNS records at your domain registrar, wait for DNS propagation, then enable HTTPS after GitHub verifies the domain. A subdomain such as `math.example.com` can be used without buying separate hosting; it still uses the same GitHub Pages deployment. Do not point the domain until the GitHub Pages URL is working.

## First launch checklist

- [ ] Apply both SQL migrations successfully.
- [ ] Create the first Super Administrator profile.
- [ ] Disable public sign-up and configure Auth redirect URLs.
- [ ] Deploy all three Edge Functions.
- [ ] Configure Supabase function secrets.
- [ ] Add GitHub Actions secrets.
- [ ] Run `npm install` and `npm run build` locally.
- [ ] Publish the repository and confirm the Actions workflow succeeds.
- [ ] Test login with separate accounts for all four roles.
- [ ] Test that student records and unpublished results cannot be read directly from the browser.
- [ ] Test result upload, OCR, row correction, verification and public lookup using fake test data.
- [ ] Replace all placeholder copy, imagery, statistics and contact details with approved departmental information.
- [ ] Obtain institutional approval and privacy review before publishing personal/student data.

## Useful commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

## V3 visual-editor additions

This release adds a drag-to-reorder page section editor, an in-dashboard live content preview, page revision snapshots, and a Super Administrator-only Global Website Settings screen. Global settings are stored in `public.site_settings` and can control the shared college/department identity, header action label, public contact details, footer introduction, and primary/accent theme colours.

### Additional database migration

After applying migrations `001` and `002`, also apply:

`supabase/migrations/003_visual_editor_and_site_settings.sql`

The first page save after this migration creates a revision snapshot of the previous saved page. The revision panel lets a Super Administrator load an earlier snapshot into the editor; click **Save changes** to make that version current. Snapshots are not a substitute for database backups.

### Editor limitations in this release

The editor provides structured section editing, drag-to-reorder, visibility toggles, a content preview, and shared site settings. It is not a free-form pixel-perfect page builder: it does not yet support arbitrary drag-and-drop columns, block-specific design controls, an integrated media-library picker, or restoring a version with a single click. Image URL fields remain available. The public site uses the stored global identity, footer text and theme colours after settings are saved.

### Account access and secrets

Do not share account passwords, recovery codes, service-role keys, or AI API keys in chat or commit them to GitHub. Use Supabase's dashboard to create the project and initial Auth user. Keep the service-role key only in Supabase Edge Function secrets. The frontend may use only the Supabase publishable/anon key. The assistant cannot sign into a user's private accounts in this chat; account-owner actions must be completed by the user, with guided steps.
