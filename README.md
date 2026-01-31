# Grievance / Request Submission – Multi-Step Form

A multi-step form application (grievance/request submission flow) built with **Next.js App Router**, **TypeScript**, **Zod**, and **Tailwind CSS**. It demonstrates form-heavy workflow with per-step validation, draft save/restore, a review step, and Server Actions for submission.

---

## Tech Stack

- **Next.js** (App Router)
- **React 18+**
- **TypeScript**
- **Zod** (validation)
- **Tailwind CSS** (styling)

---

## Features

- **Multi-step form** – Step 1: Personal details → Step 2: Grievance details → Review & Submit
- **Next / Back navigation** – Move between steps via buttons and links; edit from the review page
- **Validation per step** – Zod schemas validate each step before moving to the next; field-level errors are shown
- **Save draft & restore** – Data is saved to `localStorage` as you go; returning to a step or the review page restores the draft
- **Review & submit** – Read-only summary of all entered data with links to edit; submit only when the form is complete
- **Server Actions** – Final submission is handled by a Server Action with server-side validation

---

## Setup

### Prerequisites

- Node.js 18+ and npm (or yarn/pnpm)

### Steps

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd multistep-form-app   # or the folder name of your cloned repo
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

4. **Open in the browser**

   Visit [http://localhost:3000](http://localhost:3000). Click **Start** to begin the form.

### Build for production

```bash
npm run build
npm start
```

---

## How to Use (User Flow)

1. **Home** – Click **Start** to open the form.
2. **Step 1 – Personal details** – Enter name and email. Click **Next & Save**. Data is validated; if invalid, errors appear under the fields. Valid data is saved as a draft and you move to Step 2.
3. **Step 2 – Grievance details** – Enter subject, category, and description (min 10 characters). Use **← Back** to return to Step 1, or **Next & Save** to go to Review. Again, validation runs before advancing; draft is updated.
4. **Review** – See a read-only summary of all data. Use **Edit personal details** or **Edit grievance details** to change a step, or **Back to edit** to go to Step 2. When everything is complete, click **Submit Form**.
5. **Success** – After a successful submit, the draft is cleared and you see a confirmation page.

If you leave and come back (or refresh), opening any step or the review page will restore your saved draft from `localStorage`. Visiting the review page with no draft redirects you to Step 1.

---

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Home page (Start button)
│   ├── layout.tsx            # Root layout
│   ├── actions/
│   │   └── submitForm.ts     # Server Action for final submission
│   └── form/
│       ├── layout.tsx        # Form layout (header with step indicator)
│       ├── step-1/
│       │   └── page.tsx      # Personal details step
│       ├── step-2/
│       │   └── page.tsx      # Grievance details step
│       ├── review/
│       │   └── page.tsx      # Review & submit step
│       └── success/
│           └── page.tsx     # Success confirmation
├── components/
│   ├── FormStepIndicator.tsx # Step progress (Your details | Grievance details | Review)
│   ├── FormLayoutHeader.tsx  # Header wrapper for form routes
│   ├── Alert.tsx             # Warning/error messages
│   └── Loader.tsx            # Loading state (e.g. review while draft loads)
└── lib/
    ├── schema.ts             # Zod schemas (personalSchema, grievanceSchema, formSchema)
    ├── validation.ts         # zodIssuesToFieldErrors – map Zod errors to field messages
    └── storage.ts            # saveDraft, getDraft, clearDraft (localStorage)
```

- **Routes:** Each step is a separate route (`/form/step-1`, `/form/step-2`, `/form/review`, `/form/success`). Navigation is URL-based (Next.js router and `<Link>`).
- **State:** No global form context. Each step page reads the draft from `storage` on mount and writes back on “Next & Save” (merge with existing draft).
- **Draft:** Stored in `localStorage` under one key; no backend or database for drafts.

---

## How It Works (Implementation Notes)

### Validation

- **Step 1:** `personalSchema` – `fullName` (required), `email` (required, valid email). Validated on “Next & Save”; errors shown per field via `zodIssuesToFieldErrors`.
- **Step 2:** `grievanceSchema` – `subject` (required), `category` (enum: Care Request | Concern | Feedback), `description` (min 10 chars). Same pattern.
- **Review:** Full form is validated with `formSchema` (merge of step schemas). Submit button is disabled until validation passes; Server Action also validates before accepting.

### Draft Save & Restore

- **Save:** On “Next & Save” (Step 1 or Step 2), current step data is merged with `getDraft()` and passed to `saveDraft()`, which writes JSON to `localStorage`.
- **Restore:** Each step page and the review page run `getDraft()` in a `useEffect` on mount and prefill state. Review page redirects to `/form/step-1` if there is no draft.
- **Clear:** After a successful submit, `clearDraft()` is called so the next visit starts fresh.

### Submission

- **Client:** On Review, “Submit Form” runs `formSchema.safeParse(data)`. If valid, it calls the Server Action with `parsed.data` (typed, no cast).
- **Server:** `submitForm` in `src/app/actions/submitForm.ts` is a Server Action (`'use server'`). It accepts `unknown`, validates with `formSchema.safeParse`, and returns `{ success: true }` or `{ success: false, error: string }`. The payload is currently logged (no DB/API); ready to be wired to persistence later.

### TypeScript

- Types are derived from Zod (`z.infer<>` for `Step1Data`, `Step2Data`, `FormData`). Storage uses `Partial<FormData>` for drafts. Server Action takes `unknown` and returns a discriminated union. Strict mode is enabled in `tsconfig.json`.

---

## Assignment Requirements (Mapping)

| Requirement | Implementation |
|-------------|-----------------|
| Multi-step form with Next / Back navigation | URL-based steps: `/form/step-1`, `step-2`, `review`. Next via `router.push()` after validation; Back and Edit via `<Link>`. |
| Validation per step using Zod | `personalSchema` and `grievanceSchema` in `src/lib/schema.ts`; validated on “Next”; errors via `zodIssuesToFieldErrors`. |
| Ability to save draft and restore data | `saveDraft` / `getDraft` / `clearDraft` in `src/lib/storage.ts` (localStorage); save on Next, restore on step/review load. |
| Review & submit page | `/form/review` – read-only summary, edit links, Submit button; disabled until form valid. |
| Server Actions for final submission | `src/app/actions/submitForm.ts` with `'use server'`; called from Review with validated data. |
| Clean App Router folder structure | `src/app/` with routes and `actions/`; `src/lib/` for schema, validation, storage; `src/components/` for shared UI. |

---

## Enhancements (Future Ideas)

Possible improvements that can be added to the form, grouped by kind:

### Data & Backend

- **Backend persistence** – Save submissions to a database (e.g. PostgreSQL) or API; admin page to list and manage grievances.
- **Multiple drafts** – Allow more than one saved draft per user (list of drafts, restore by choice) via `localStorage` or backend.
- **Explicit “Save draft” button** – Button on Step 1 and Step 2 to save without going to the next step (“I’ll finish later”).
- **Global state** – Use React Context, redux, or similar to hold form data and current step in one place; sync with `localStorage` for draft; avoids reading from storage on every step mount and keeps state in memory across navigation.

### Form Fields & Content

- **File attachments** – Optional step or field for documents (evidence); validate type/size with Zod; upload via Server Action (e.g. S3, Vercel Blob).
- **Priority / urgency** – Dropdown or radio (e.g. Low / Medium / High) and show it on review.
- **Date picker** – “When did the issue occur?” with a date field and Zod validation.
- **Rich text / longer description** – Textarea with character count or simple rich text for long descriptions.

### Communication & Notifications

- **Email confirmation** – After submit, send a confirmation email to the user (e.g. Resend, SendGrid).
- **Email to support** – Notify an internal team when a new grievance is submitted.
- **Reference number** – Generate a unique reference (e.g. GRI-2025-001) after submit and show it on the success page and in the email.

### UX & UI

- **Loading states** – Skeleton or spinner on review while draft loads; disable buttons and show “Submitting…” during submit.
- **Toasts / inline messages** – “Draft saved” or “Submitted successfully” as a toast or dismissible banner instead of only a new page.
- **Retry on error** – If Server Action fails, show an error message with a “Try again” button.
- **Progress indicator** – Stepper showing “Step 1 of 3” (or dots) that reflects the current step and is visible on all form pages.

### Validation & Security

- **Rate limiting** – Limit how many submissions or drafts per IP/user per hour (e.g. in the Server Action or middleware).
- **Stronger validation** – Trim and sanitize inputs; max lengths; block obviously invalid data (e.g. script tags) in Zod or on the server.


---

## Repository

GitHub repository: **[https://github.com/vishu-agarwal/multistep-form-app](https://github.com/vishu-agarwal/multistep-form-app)**
