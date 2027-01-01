# Enquiry email setup (CAPTCHA-free)

The website submits both enquiry forms to the Supabase Edge Function `send-enquiry`. The function sends notifications to `almaasonlinequranacademy@gmail.com` through Resend. It does not use CAPTCHA; it uses the existing hidden `_honey` honeypot and server-side field validation.

## One-time provider setup

1. Create a Resend account at https://resend.com/.
2. Add and verify the academy domain `almaasonlinequranacademy.online` in Resend. Publish the DNS records Resend provides before sending production email.
3. Create a Resend API key. Do not put this key in React code, GitHub, or a `REACT_APP_*` variable.
4. In Supabase Dashboard → Edge Functions → Secrets, add:
   - `RESEND_API_KEY`: the Resend API key
   - `MAIL_FROM`: a sender on the verified domain, e.g. `Almaas Academy <website@almaasonlinequranacademy.online>`

## Deploy

Deploy `supabase/functions/send-enquiry/index.ts` as the Edge Function named `send-enquiry` with JWT verification disabled for this public form endpoint. The function applies origin checks, required-field validation, size limits, HTML escaping, and honeypot filtering. CAPTCHA is intentionally not included.

After deployment, test one enquiry from the production domain and confirm it arrives at `almaasonlinequranacademy@gmail.com`. The visitor's email is configured as Reply-To.

## Important

Until the Resend domain is verified, both secrets are configured, and the function is deployed, the form intentionally returns a clear temporary-unavailable error rather than falsely reporting that an email was sent.
