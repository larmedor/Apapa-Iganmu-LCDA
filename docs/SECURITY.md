# Security Review

## Scope

This is a frontend-only React and Vite application deployed as static files. It has no backend, database, authentication system, server-side rendering or credential-bearing API.

## Findings

- No `dangerouslySetInnerHTML`, server-side rendering or unsafe HTML rendering was found.
- No repository credentials or environment files were found.
- External links open in a new browser context with `noopener noreferrer`.
- Images are loaded from the LCDA official domain and the Google Fonts CDN is used for typography.
- Production dependencies audited without vulnerabilities.
- The application does not collect form submissions or personal information.

## Implemented protections

Vercel headers are configured in `vercel.json`:

- Content-Security-Policy
- HSTS
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy`

The CSP allows only self-hosted application resources, the official LCDA image domain and Google Fonts. Inline styles remain permitted where required by React and animation rendering.

## Outstanding risks

- Third-party LCDA images are not locally controlled. Asset availability and domain changes can affect reliability.
- Google Fonts is an external privacy and availability dependency.
- Security headers are deployment configuration and must be checked against the deployed Vercel response.
- Official content, identities, projects, documents and contact details require institutional confirmation.

## Deployment requirements

- Deploy through an HTTPS Vercel domain.
- Do not enable source maps unless explicitly required and protected.
- Keep secrets out of `VITE_*` variables because Vite values are visible in the browser bundle.
- Add the canonical domain only after official domain approval.
- Verify CSP and security headers after deployment using browser network tools or HTTP headers.
