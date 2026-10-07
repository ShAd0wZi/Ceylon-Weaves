1. **Analyze checkout page async button**:
    - The checkout button `Proceed to Payment` is an asynchronous button where `isProcessing` state is active during the checkout redirect to Stripe.
    - Wait... I notice the button currently displays text like `Redirecting to Stripe...` but does NOT have a loading spinner (e.g. `Loader2` from `lucide-react`).
    - The "Add to Cart" button in other files uses an icon, the "ContactForm" has a loading spinner during submit.
    - As Palette, I will add a `Loader2` icon to the Checkout button when `isProcessing` is true. This will provide an immediate visual loading indicator for this async form submit, which is an important UX/a11y feedback mechanism.

2. **Wait, let's see if this is good**:
    - "When implementing async form submit buttons, always include an explicit visual loading indicator (e.g., a spinning `Loader2` icon from lucide-react) to provide immediate feedback that the action is processing." from Memory.
    - I will modify `src/app/checkout/page.tsx`.

3. **Check other files for micro-UX improvement opportunities**:
    - `src/components/layout/NewsletterForm.tsx`: uses `<span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />` instead of Loader2. (Maybe leave alone)
    - `src/app/checkout/page.tsx`:
      Currently:
      ```tsx
          <button
            type="submit"
            disabled={isProcessing}
            className="w-full py-4 rounded-full font-medium transition-colors bg-brand-green hover:bg-brand-green/90 text-white disabled:opacity-70 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:outline-none"
          >
            {isProcessing ? 'Redirecting to Stripe...' : `Proceed to Payment (£${total.toFixed(2)})`}
          </button>
      ```
      Will change to:
      ```tsx
import { Loader2 } from "lucide-react";

...

          <button
            type="submit"
            disabled={isProcessing}
            className="w-full py-4 flex justify-center items-center gap-2 rounded-full font-medium transition-colors bg-brand-green hover:bg-brand-green/90 text-white disabled:opacity-70 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:outline-none"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Redirecting to Stripe...
              </>
            ) : (
              `Proceed to Payment (£${total.toFixed(2)})`
            )}
          </button>
      ```

4. **Verify changes**:
    - `pnpm lint`
    - `pnpm test`
    - `pnpm build`

5. **Journal**:
    - Add to `.jules/palette.md`
