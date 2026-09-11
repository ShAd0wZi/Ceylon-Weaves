## 2026-09-08 - Fix Open Redirect and Information Disclosure in Checkout API
**Vulnerability:** The `/api/checkout` API route was susceptible to Open Redirect, allowing attackers to specify arbitrary URLs (`successUrl` and `cancelUrl`) in the request payload. In addition, errors returned from `err.message` in the `catch` block leaked internal details to the client.
**Learning:** Constructing redirects directly from client input exposes the application to Open Redirect attacks. Exposing specific error messages from catch blocks directly to the frontend exposes internal application behavior and configuration.
**Prevention:** Always construct redirect URLs on the server securely (using HTTP headers like `origin` or environment variables) and return generic error messages to the client for unexpected exceptions.

## 2026-09-09 - Fix Host Header Injection / Open Redirect in Checkout API
**Vulnerability:** The `/api/checkout` API route used `headersList.get('origin')` to construct the Stripe `success_url` and `cancel_url`. While this removed direct payload manipulation (fixed previously), the `Origin` HTTP header can still be easily spoofed in server-to-server POST requests, allowing an attacker to generate a malicious Stripe Checkout session for phishing.
**Learning:** HTTP headers like `Origin` or `Host` are client-controlled and must NEVER be trusted for constructing sensitive redirects or security-critical URLs. The previous assumption that using `Origin` was secure was flawed.
**Prevention:** Strictly use environment variables (e.g., `NEXT_PUBLIC_SITE_URL`) for constructing absolute URLs for redirects. Never fall back to client-provided headers for this purpose.

## 2026-09-10 - Fix Missing Input Validation in Checkout API
**Vulnerability:** The `/api/checkout` endpoint previously accepted incoming JSON bodies directly as `CartItem[]` via a TypeScript cast, but did not perform runtime type validation or size constraints.
**Learning:** Typecasting at the boundary provides zero runtime guarantees. In critical financial pathways, blindly trusting client payloads can result in application crashes (500 errors), payload-based Denial of Service (unconstrained array iteration), or business logic bypasses (negative quantities).
**Prevention:** Strictly enforce data schemas (e.g., using `zod`) at the edge of every API route, particularly validating payload structure, maximum array sizes, and numerical constraints (e.g., positive quantities).
