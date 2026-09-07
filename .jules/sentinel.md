## 2024-05-18 - Price Tampering Vulnerability in Checkout
**Vulnerability:** The `/api/checkout` endpoint previously trusted the `price` property of `CartItem` provided directly by the client payload to create a Stripe checkout session. This allowed malicious users to manipulate item prices before checkout.
**Learning:** Client-provided prices should never be trusted for order total calculations or payment processing, especially in e-commerce apps that calculate final amounts purely based on the request body without backend verification.
**Prevention:** Always re-fetch the product details (specifically price) from the database (`Supabase` in this case) using product IDs before calculating line items and totals for payment gateways.
