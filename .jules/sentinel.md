## 2025-02-27 - [Add Security Headers]
**Vulnerability:** Missing important security headers like `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `X-XSS-Protection`, etc.
**Learning:** Next.js applications do not include security headers by default, making them susceptible to basic attacks like clickjacking, MIME-type sniffing, and XSS.
**Prevention:** Always add a `headers` function to `next.config.ts` returning standard security headers to establish baseline security across the entire application.
