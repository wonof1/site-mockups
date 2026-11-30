# Checkout policies

Shopify shows these policies at checkout and at `/policies/...`. They are separate from the Privacy and Terms pages at `/pages/privacy` and `/pages/terms`, which come from `../legal-pages.json`.

The Shopify connector can't write these (it lacks the `write_legal_policies` scope), so paste them by hand in Shopify admin under **Settings → Policies**. Use the editor's HTML (`<>`) view and paste the file's contents:

| Shopify policy | File |
| --- | --- |
| Privacy policy | `privacy-policy.html` |
| Terms of service | `terms-of-service.html` |
| Refund policy | `refund-policy.html` |
| Shipping policy | `shipping-policy.html` |

The privacy and terms files are the page bodies without the page heading, because Shopify adds its own title. The refund and shipping files are the matching sections of the terms, with a contact block. Regenerate them whenever `legal-pages.json` changes.
