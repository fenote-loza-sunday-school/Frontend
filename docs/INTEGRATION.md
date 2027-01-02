# Backend integration

The v2 frontend talks **only** to the backend team's REST API ([ADR-0009](adr/0009-frontend-consumes-backend-rest-api-only.md)).
It has no database, Supabase or other BaaS access, and holds no secrets.

> **Status: proposed contract.** The backend endpoints are being built. Everything below is what the
> UI needs, written down so the backend team can **confirm or change it**. Until an endpoint ships, the
> frontend runs against MSW mocks that return exactly these shapes.

## How the frontend calls the backend

```mermaid
sequenceDiagram
  participant B as Browser
  participant N as Next.js (frontend server)
  participant A as Backend API
  B->>N: GET /api/students?page=1 (cookie: session)
  N->>A: rewrite → API_BASE_URL/students?page=1 (cookie forwarded)
  A-->>B: 200 { items, total, page, pageSize }
  Note over N: Server Components call API_BASE_URL directly<br/>(serverFetch), forwarding the user's cookies + x-request-id
```

| Where                          | Use                                                                           | Goes to                               |
| ------------------------------ | ----------------------------------------------------------------------------- | ------------------------------------- |
| Client component               | `apiFetch(ENDPOINTS.x, { schema })` (usually inside a feature's `queries.ts`) | `/api/x` → rewrite → `API_BASE_URL/x` |
| Server Component / server code | `serverFetch(ENDPOINTS.x, { schema })`                                        | `API_BASE_URL/x` (cookies forwarded)  |
| File upload with progress      | `uploadForm(ENDPOINTS.x, formData, { onProgress, signal })`                   | `/api/x` → rewrite                    |

- **Every path is in `src/lib/api/endpoints.ts`.** Never write a path anywhere else.
- **Every response is parsed with a zod schema** (the feature's `schemas.ts`). A mismatch throws `AppError{kind:"contract"}`, so contract drift fails loudly instead of rendering wrong data.
- Every request sends an **`x-request-id`** header. Please log it and return it in error bodies so issues can be traced across both sides.

## Environment

| Variable                | Where                   | Purpose                                                                                                 |
| ----------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------- |
| `API_BASE_URL`          | server + **build time** | Backend origin + base path, e.g. `https://api.example.org/v1`. The `/api` rewrite is compiled at build. |
| `SESSION_COOKIE_NAME`   | server                  | Name of the backend's httpOnly session cookie (default `fl_session`).                                   |
| `API_TIMEOUT_MS`        | server                  | Timeout for server-side calls (default 15000).                                                          |
| `NEXT_PUBLIC_USE_MOCKS` | dev                     | `true` = MSW answers all backend calls (`src/tests/mocks`).                                             |

## Conventions we propose

**JSON, camelCase.** Dates are `YYYY-MM-DD` (Gregorian). The UI converts them to the Ethiopian calendar for display.

**Lists:** `GET /things?page=1&pageSize=25&search=&sort=field&order=asc|desc` → `{ "items": [...], "total": 120, "page": 1, "pageSize": 25 }` (1-based pages).

**Errors:** any non-2xx response with this body:

```json
{
  "error": {
    "kind": "validation",
    "code": "phone_taken",
    "messageKey": "errors.account_exists",
    "fieldErrors": { "phone": ["validation.phone"] },
    "requestId": "…"
  }
}
```

- `kind` is one of `unauthorized | forbidden | not_found | conflict | validation | payload_too_large | rate_limited | server | unavailable`.
- `messageKey` is optional. If present, it's an i18n key the UI can show (see `src/i18n/locales/*.json` → `errors.*`).
- `fieldErrors` is optional and maps form field names to message keys.
- Without this body, the frontend falls back to the HTTP status (401 → unauthorized, 422 → validation, …).
- The UI never shows raw server text.

**Auth:**

- The backend sets an **httpOnly, Secure, SameSite=Lax** session cookie on login and clears it on logout.
- Login and `/auth/me` return the session object below. No tokens in JSON bodies.
- A 401 from any non-auth endpoint makes the UI send the user to `/login`.
- **The backend enforces all permissions.** UI role checks only decide what to show.

## Endpoints (proposed)

| Method & path                      | Request                                                                      | Response                                                                                                                             | Used by                                        |
| ---------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------- |
| `GET /auth/me`                     | cookie                                                                       | `Session` or 401                                                                                                                     | every protected layout/page (`requireSession`) |
| `POST /auth/staff/login`           | `{ email, password }`                                                        | `Session` + cookie                                                                                                                   | staff login                                    |
| `POST /auth/parent/login`          | `{ phone, password }`                                                        | `Session` + cookie                                                                                                                   | family login                                   |
| `POST /auth/parent/register`       | `{ phone, password, parentName }`                                            | `Session` + cookie (409 if the phone exists)                                                                                         | family sign-up                                 |
| `POST /auth/student/login`         | `{ studentId, password }` (ID like `G2-2019-0001`)                           | `Session` + cookie                                                                                                                   | student login                                  |
| `POST /auth/logout`                | —                                                                            | 204, clears cookie                                                                                                                   | sign-out button                                |
| `GET /students`                    | list params; `search` matches names/ID                                       | `Paginated<Student>` (only students this user may see)                                                                               | staff & family lists                           |
| `GET /students/{id}`               | —                                                                            | `Student`                                                                                                                            | student detail                                 |
| `GET /students/{id}/announcements` | —                                                                            | `StudentAnnouncement[]`, newest first (`TODO(backend)`, issue #15)                                                                   | student page                                   |
| `GET /classes`                     | —                                                                            | `SchoolClass[]`                                                                                                                      | class pickers, attendance                      |
| `GET /attendance?classId&date`     | —                                                                            | `AttendanceMark[]`                                                                                                                   | attendance sheet                               |
| `PUT /attendance`                  | `AttendanceMark` (upsert one)                                                | 204                                                                                                                                  | attendance marking (optimistic UI)             |
| `GET /dashboard/admin`             | —                                                                            | `AdminSummary`: `{ students: { total, newThisWeek }, attendance: { present, total } or null, pendingRegistrations, upcomingEvents }` | admin dashboard stat cards                     |
| `POST /registrations`              | multipart: fields below + `photo` and `parentPhoto` (JPEG/PNG/WebP, ≤ 10 MB) | 201 `RegistrationResult`                                                                                                             | child registration (parent session)            |

**Shapes** (source of truth: the zod schemas named here):

```ts
// src/lib/auth/schemas.ts → sessionSchema
Session = { userId: string; firstName: string; lastName: string;
            roles: ("student"|"parent"|"teacher"|"coordinator"|"admin"|"super_admin")[];
            studentId: string | null }            // set for a student's own login

// src/features/students/schemas.ts → studentSchema
Student = { id: string; studentNumber: string | null /* KG|G1–G5-YYYY-NNNN, never changes */;
            firstName; lastName; amharicName; baptismName: string;
            gender: "male"|"female"|null; dateOfBirth: "YYYY-MM-DD";
            enrollmentStatus: "active"|"inactive"|"graduated"|"withdrawn"; photoUrl: string | null;
            currentClass?: "KG"|"G1"|"G2"|"G3"|"G4"|"G5"|null }
// TODO(backend): currentClass is proposed for the family home (issue #13), not agreed yet. It is the
//   class the student is in now; studentNumber keeps the class of the first registration.
//   Also confirm: for a parent, GET /students returns only their own children, even when the
//   same account is also a teacher's.

// src/features/classes/schemas.ts → schoolClassSchema
SchoolClass = { id; name: string; ageGroupMin; ageGroupMax: number; telegramUrl: string | null; academicYearId: string }

// src/features/attendance/schemas.ts → attendanceMarkSchema
AttendanceMark = { classId; studentId: string; sessionDate: "YYYY-MM-DD";
                   status: "present"|"absent"|"late"|"excused"; notes?: string | null }

// TODO(backend): proposed for the student page (issue #15), not agreed yet.
// The page shows "Not added yet" for a missing Student field.
StudentAnnouncement = { id: string; date: "YYYY-MM-DD"; title: string; body: string }
Student also has: guardianName?; teacherName?; classTime?: string | null   // classTime is free text

// src/features/dashboard/schemas.ts → adminSummarySchema (see the endpoint table)

// src/features/family/schemas.ts → registrationFieldsSchema (request) / registrationResultSchema (response)
RegistrationFields = { englishName?; amharicName; baptismName; gender; dob; secularGrade; parentName;
                       phone; address; confessorName; needsTransport: "yes"|"no"; parentOccupation?;
                       hasHealthCondition?: "yes"|"no"; healthDetails?; attendedOtherSchool?: "yes"|"no";
                       otherSchoolName?; certificateSubmitted?: "yes"|"no"; studentPassword }
// + files: photo (the child) and parentPhoto, each JPEG/PNG/WebP ≤ 10 MB
// TODO(backend): changed for the school's kids form (issue #14), not yet agreed:
//   confessor (yes/no) → confessorName; service (church) → needsTransport (the school's transport
//   service); relationship removed; parentPhoto and the optional fields added. Empty optional
//   fields are left out, and follow-ups are sent only when their question is answered "yes".
RegistrationResult = { studentId; studentNumber; classId; className: string; telegramUrl: string | null }
```

`GET /students` filters, `TODO(backend)`: proposed for the admin student list (issue #17), not agreed yet.

- `class=G2` returns only students whose `currentClass` is G2.
- `year=2019` returns only students enrolled in that Ethiopian school year.
- `search` also matches the parent's or guardian's name.

Business rules the UI already assumes (please confirm they live in the backend):

- Class is assigned from age: KG 4–6, G1 7, G2 8, G3 9, G4 10, G5 11+.
- The student ID is `CLASS-YEAR-SEQ` and never changes when the student moves class.
- Uploaded photos are checked server-side by content, not just by extension.

## Not defined yet (backend gaps)

These screens exist in the UI as placeholders. They need endpoints before they can be built:

| Feature                 | Screens                     | Needs                             |
| ----------------------- | --------------------------- | --------------------------------- |
| Exams & results         | staff exams, family results | exams, scores, report cards       |
| Finance                 | admin finance               | fees, payments, receipts          |
| Schedules               | schedules, calendar         | classes/events by Ethiopian date  |
| Property                | property register           | items, assignments                |
| CMS / public site       | home, news, hymns, gallery  | public content (no auth)          |
| Messages                | messages                    | inbox, send to class/parents      |
| Settings & activity log | settings, audit log         | org settings, audit entries       |
| Account settings        | my account (view only)      | edit own details, change password |
| Staff management        | staff list, roles           | staff CRUD, role assignment       |
| Reports                 | reports                     | aggregated exports                |

## Requests to the backend team

1. **An OpenAPI document** for the API. We would then generate types and drop the hand-written zod shapes, or keep zod for runtime checks only.
2. Confirm or change the **endpoints and shapes** above, the **error body**, and the **list** convention.
3. Confirm the **session cookie name**. Confirm it is httpOnly + Secure + SameSite=Lax, and that the API accepts it when the frontend rewrites `/api/*` to it.
4. Confirm the **role strings** and the **attendance / enrollment status** values.
5. Echo **`x-request-id`** in logs and error bodies.
6. A **staging URL** and seeded **test accounts** for each role, for E2E tests.

## When an endpoint ships: integration checklist

1. Update the path in `src/lib/api/endpoints.ts`, and remove `TODO(backend)` if it matches.
2. Record a real response into `src/tests/fixtures/…json`, and update the feature's zod schema until `pnpm test` (contract test) passes.
3. Update the MSW handler in `src/tests/mocks/handlers/` so dev and tests keep matching.
4. Run against the real API: set `API_BASE_URL` and `NEXT_PUBLIC_USE_MOCKS=false` in `.env.local`, then `pnpm dev`.

## Mock mode (until the backend is live)

With `NEXT_PUBLIC_USE_MOCKS=true` (the default in `.env.example`), MSW answers every backend call in dev, preview/staging builds and E2E (never when `NEXT_PUBLIC_APP_ENV=production`): in the browser (service worker) and on the server (`src/instrumentation.ts`). Mock logins set a mock session cookie, so the whole sign-in → role → page flow works:

| Login                                                                                                                             | Signs in as             |
| --------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| Staff: `admin@mock.local` / `teacher@mock.local` / `coordinator@mock.local` / `super_admin@mock.local`, any 8+ character password | that role               |
| Family: any phone + password                                                                                                      | parent                  |
| Student: any ID + password                                                                                                        | student                 |
| Password `wrong-password`                                                                                                         | 401 invalid credentials |
