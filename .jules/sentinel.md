## 2025-02-27 - [Add Security Headers]
**Vulnerability:** Missing important security headers like `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `X-XSS-Protection`, etc.
**Learning:** Next.js applications do not include security headers by default, making them susceptible to basic attacks like clickjacking, MIME-type sniffing, and XSS.
**Prevention:** Always add a `headers` function to `next.config.ts` returning standard security headers to establish baseline security across the entire application.
## 2025-02-27 - [Enforce Row Level Security]
**Vulnerability:** API routes utilizing the global `supabase` client for queries lack the request-specific session token. Consequently, PostgreSQL RLS policies evaluate `auth.uid()` as `null`, either failing to return data (causing logic bugs) or potentially bypassing intended access controls if RLS policies are misconfigured.
**Learning:** Using the global Supabase singleton on the server-side with Next.js does not automatically attach the user's JWT to subsequent database queries, even if `supabase.auth.getUser(token)` is called, because the global client is stateless.
**Prevention:** Always instantiate a request-scoped Supabase client (e.g., passing `global: { headers: { Authorization: \`Bearer \${token}\` } }` in `createClient`) to ensure that database queries correctly evaluate RLS policies against the authenticated user's session.
## 2025-02-27 - [Add Content-Security-Policy (CSP) Header]
**Vulnerability:** Missing `Content-Security-Policy` header in the Next.js application configuration.
**Learning:** Even with other security headers present, the lack of a CSP leaves the application vulnerable to Cross-Site Scripting (XSS) and malicious data injection, as browsers will execute any script or load any resource provided by the server or injected into the DOM.
**Prevention:** Always define a robust `Content-Security-Policy` header in `next.config.ts` to strictly whitelist allowed origins for scripts, styles, images, and other resources.
## 2025-02-27 - [Fix User Enumeration in Auth Endpoints]
**Vulnerability:** Leaking specific error messages from Supabase auth (e.g. "User already registered") directly into the UI state in login/signup flows allows malicious actors to enumerate existing email addresses.
**Learning:** Displaying `error.message` from authentication APIs directly to users creates a user enumeration vulnerability.
**Prevention:** Always catch authentication errors, log the actual error for server-side debugging, and return a generic error message (e.g., "Invalid email or password") to the client.
## 2025-02-28 - [Prevent Email Enumeration in Newsletter API]
**Vulnerability:** A PostgreSQL unique-violation error (code 23505) in `src/app/api/newsletter/route.ts` caused the server to return "Already subscribed!", leaking information about which emails are subscribed.
**Learning:** Returning specific error messages for unique constraints can lead to user enumeration vulnerabilities, where an attacker can determine if an email is registered or subscribed.
**Prevention:** Always use a generic success message (e.g. "Subscribed successfully!") to prevent leaking whether a user or email is already registered or subscribed.
## 2025-02-28 - [Prevent RLS/CAPTCHA Bypass on Insert]
**Vulnerability:** Even though the frontend API routes implemented Cloudflare Turnstile to prevent automated abuse (e.g., mass newsletter signups or spam contacts), the underlying Supabase tables (`contact_enquiries`, `newsletter_subscribers`) had Row Level Security (RLS) policies allowing `INSERT` for any unauthenticated user (i.e., using the public anon key). Attackers could bypass the API routes and submit data directly to the database.
**Learning:** Adding CAPTCHA or validation to a server-side proxy route is useless if the underlying database layer allows direct inserts from unauthorized external clients using the public API key.
**Prevention:** Always lock down Row Level Security (RLS) `INSERT` policies. If validation/CAPTCHA is required, deny public inserts via RLS and force all operations through a secure server-side API route that uses the `service_role` key to bypass RLS after successful validation.
## 2025-02-28 - [Fix Privilege Escalation via user_metadata]
**Vulnerability:** The application used `user.user_metadata?.is_admin` to check for administrative privileges in API routes, Next.js middleware (proxy), and login flow.
**Learning:** Supabase allows authenticated users to freely update their own `user_metadata` via the client API (`supabase.auth.updateUser({ data: { is_admin: true } })`). Using this for role-based authorization creates a critical privilege escalation vulnerability where any user can grant themselves admin access.
**Prevention:** Always use `app_metadata` (e.g., `user.app_metadata.is_admin`) for authorization checks and roles. `app_metadata` can only be modified by the server using a `service_role` key and is secure against client-side tampering.
## 2025-02-28 - [Prevent Open Redirect Vulnerabilities]
**Vulnerability:** The application blindly used a user-provided `redirect` query parameter to set `window.location.href`, allowing attackers to construct malicious links (e.g., `?redirect=https://evil.com`) that would redirect users to arbitrary external sites after login.
**Learning:** Never trust user input for redirects. Open redirects can be used in phishing attacks to steal credentials or distribute malware.
**Prevention:** Always validate that redirect parameters are safe relative paths before using them. Ensure the path starts with a single slash (`/`) and does not start with a double slash (`//`), which could be interpreted as a protocol-relative absolute URL.

## $(date +%Y-%m-%d) - [CRITICAL] Supabase Privilege Escalation via User Metadata
**Vulnerability:** The application was checking `user.user_metadata.is_admin` to determine if a user had administrator privileges. It also included auto-promotion logic that synchronized `user_metadata.is_admin` to `app_metadata.is_admin` upon login.
**Learning:** In Supabase, the `user_metadata` object is inherently user-modifiable via the client API (`supabase.auth.updateUser()`). If authorization logic relies on `user_metadata`, any authenticated user can trivially escalate their privileges by submitting a request to update their own metadata (e.g., setting `is_admin: true`).
**Prevention:** Always use `app_metadata` for authorization and RBAC roles, as this field can only be modified securely from the server-side via the Supabase Admin API. Never check `user_metadata` for sensitive roles, and never auto-promote based on client-modifiable flags.
