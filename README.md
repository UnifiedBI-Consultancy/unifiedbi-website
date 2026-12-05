# UnifiedBI Consultancy

Public application source for the UnifiedBI Consultancy website and inquiry API.
This repository starts with a clean history and contains application code,
tests, deployment configuration and required licenses only.

## Local Docker Desktop

With Docker Desktop running Linux containers:

```powershell
.\scripts\Start-Docker.ps1
```

| Service | Address |
|---|---|
| Website | http://localhost:8088 |
| Backend | http://localhost:3001 |
| Captured development email | http://localhost:8025 |
| Administration | http://localhost:8088/admin |

The script generates a local admin key in the ignored root `.env`. MongoDB
persists in a Docker volume; Mailpit captures mail without delivering it.
Do not expose this development stack publicly or commit its credentials.

## Development

Use Node.js 22 and npm. Install dependencies with `npm ci` in the root,
`frontend` and `backend` directories. Copy `backend\.env.example` to
`backend\.env` and configure it privately, then run `npm run dev` from the root.

Run backend tests with `npm test --prefix backend`, frontend storage tests with
`node --test frontend\src\lib\brandStorage.test.js`, and the frontend build with
`npm run build --prefix frontend`. The CI workflow also reports existing
frontend lint findings.

## Vercel deployment

Create two Vercel projects from this repository, with `main` as the production
branch. Review current plan eligibility, business-use terms and quotas before
deploying. Nothing in this repository purchases hosting or changes DNS.

| Setting | Website project | API project |
|---|---|---|
| Root directory | `frontend` | `backend` |
| Framework | Vite | Express |
| Node.js | 22.x | 22.x |
| Install command | `npm ci` | `npm ci` |
| Build command | `npm run build` | Framework default |
| Output directory | `dist` | Framework default |

The API exports its Express app and uses `backend\vercel.json`. Do not deploy
the Docker Compose stack to Vercel. Start with the API project, then use its
actual production HTTPS URL when configuring the website.

Set these variables **only in the API project's environment settings**:

| Variable | Value |
|---|---|
| `NODE_ENV` | `production` |
| `MONGODB_URI` | Atlas connection string for a dedicated application database |
| `MONGODB_DB_NAME` | `unifiedbi_db` (Vercel default); use a separate name for isolated preview data |
| `ADMIN_KEY` | A fresh cryptographically random secret, not the Docker key |
| `EMAIL_PROVIDER` | `resend` |
| `RESEND_API_KEY` | A restricted sending key |
| `EMAIL_FROM` | A sender on a domain verified in Resend |
| `RECEIVER_EMAIL` | The inbox receiving inquiries |
| `ALLOWED_ORIGINS` | Exact website HTTPS origin; comma-separate intentional additional origins |

Leave SMTP credentials unset when using Resend. On Vercel, API requests await
database readiness and notification completion. A notification failure does
not discard a saved inquiry; there is no automatic delivery retry queue.
Rate limits are shared through MongoDB rather than per-function memory.
On Vercel the database defaults to `unifiedbi_db` even if the driver connection
string omits its database path; standalone Docker keeps its URI-selected database.
Use the direct Vercel API endpoint; an additional proxy needs a separate review
of client-IP forwarding.

Vercel's default outbound IPs are dynamic. For production database IP
allowlisting, use an approved static-egress option and allow its actual IPs
in Atlas; this can require paid hosting features. Atlas access from
`0.0.0.0/0` is a broader-network-access tradeoff, not a secure default, and
must be a deliberate owner decision. Always use TLS and a strong dedicated
database account limited to the application's database.

Set **`VITE_API_URL` in the website project** to the actual API HTTPS origin
followed by `/api`, then rebuild. Without this setting, the default `/api`
does not automatically connect the two Vercel projects. Never put backend
secrets in a `VITE_` variable. Add the website's real origin to the API's
`ALLOWED_ORIGINS` and redeploy the API.

Use Vercel's native Git integration for deployments; GitHub Actions runs checks
only. Keep preview credentials and data separate from production. Public form
requests must not be blocked by Vercel login protection; do not put protection
bypass secrets in browser code.

Before using the website publicly, verify deep-link refresh, contact and booking
submissions, persisted records in `/admin`, email receipt and rejection of an
incorrect admin key. `GET /` returning `OK` verifies HTTP availability only.

## Namecheap domain

After both projects work, add `unifiedbiconsultancy.com` and
`www.unifiedbiconsultancy.com` to the **website** project. Redirect `www` to the
apex. Keep Namecheap nameservers and use the exact DNS values Vercel provides;
replace only conflicting website records. Preserve existing email MX, SPF,
DKIM, DMARC and verification records.

Verify a separate sending subdomain in Resend if needed. Add only its requested
DNS records; do not replace the existing mailbox configuration or create
duplicate SPF records at the same hostname.

## Licenses

Retain the original MIT copyright notice in `LICENSE`. The bundled Outfit font
license is in `frontend\public\fonts\OFL.txt`. Example analytics and case studies
on the website are illustrative, not verified client results.
