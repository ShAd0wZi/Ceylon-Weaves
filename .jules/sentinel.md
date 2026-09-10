## 2026-09-08 - Fix Open Redirect and Information Disclosure in Checkout API
**Vulnerability:** The `/api/checkout` API route was susceptible to Open Redirect, allowing attackers to specify arbitrary URLs (`successUrl` and `cancelUrl`) in the request payload. In addition, errors returned from `err.message` in the `catch` block leaked internal details to the client.
**Learning:** Constructing redirects directly from client input exposes the application to Open Redirect attacks. Exposing specific error messages from catch blocks directly to the frontend exposes internal application behavior and configuration.
**Prevention:** Always construct redirect URLs on the server securely (using HTTP headers like `origin` or environment variables) and return generic error messages to the client for unexpected exceptions.

## 2026-09-09 - Fix Host Header Injection / Open Redirect in Checkout API
**Vulnerability:** The `/api/checkout` API route used `headersList.get('origin')` to construct the Stripe `success_url` and `cancel_url`. While this removed direct payload manipulation (fixed previously), the `Origin` HTTP header can still be easily spoofed in server-to-server POST requests, allowing an attacker to generate a malicious Stripe Checkout session for phishing.
**Learning:** HTTP headers like `Origin` or `Host` are client-controlled and must NEVER be trusted for constructing sensitive redirects or security-critical URLs. The previous assumption that using `Origin` was secure was flawed.
**Prevention:** Strictly use environment variables (e.g., `NEXT_PUBLIC_SITE_URL`) for constructing absolute URLs for redirects. Never fall back to client-provided headers for this purpose.

## 2026-09-10 - [CRITICAL] Fix Insecure Session Management / Shared State in API Route
**Vulnerability:** The `/api/orders` endpoint used a global server-side Supabase client singleton (`supabase.auth.getUser()`) without explicitly passing the user's token. In a Node.js/serverless environment, this could lead to cross-tenant data leakage if the singleton's state was ever mutated, as it shares memory across all requests. Furthermore, it completely failed to authenticate real users.
**Learning:** Never rely on implicit session state in a global singleton client on the server. Server environments handle multiple users concurrently, and stateful auth clients will leak sessions across requests if not carefully managed or instantiated per-request.
**Prevention:** Always explicitly pass the user's authentication token from the request headers to the Supabase client (e.g., `getUser(token)`), or use the officially supported `@supabase/ssr` package which correctly ties session state to the request cookies.
