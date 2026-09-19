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

## 2024-03-24 - [RLS Bypass in CAPTCHA Endpoints]
**Vulnerability:** The contact form and newsletter endpoints used Turnstile CAPTCHA for validation but relied on the public Supabase anon key to insert data. Because RLS allowed inserts from anyone, attackers could bypass the Next.js API (and CAPTCHA) entirely and insert data directly into Supabase.
**Learning:** Even if an API route implements security controls like CAPTCHA or rate limiting, those controls are bypassed if the underlying database layer allows public inserts.
**Prevention:** When using CAPTCHA or custom API validation before inserting into Supabase, drop public "Allow insert for everyone" RLS policies and use a `supabaseAdmin` service role client inside the secure API route.
