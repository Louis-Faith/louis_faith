# RSVP setup — Louis & Faith

This adds RSVP submissions, a private organiser dashboard, CSV export, and email notifications while retaining the existing site design. It does not replace your guestbook or gallery.

## 1. Supabase database
1. Open the Supabase project used by this website.
2. Open **SQL Editor** and run the updated `supabase-setup.sql` in this package (it includes the existing gallery/guestbook setup plus the RSVP table and access policies). If you already ran the earlier SQL, running this updated file is safe for the RSVP additions.
3. The updated SQL also creates the secure `submit_wedding_rsvp` database function. This is required by the form and returns only the new submission ID, without allowing guests to read other guests' private RSVP details.
4. Confirm `wedding_rsvps` appears under Table Editor and `submit_wedding_rsvp` appears under Database → Functions. Public visitors can insert RSVPs; only the authenticated organiser email `khomdeza@gmail.com` can read or update them.

## 2. Configure organiser sign-in
1. In Supabase **Authentication → Users**, create/invite the organiser account `khomdeza@gmail.com`.
2. Set a strong password and keep it private. Do not put it in website files.
3. The dashboard is at `/admin.html`. It checks the signed-in email and the database enforces the same organiser email in RLS.

## 3. Configure email delivery (Resend)
1. Create a Resend account and verify a sending domain/address you control. Follow Resend's domain verification instructions.
2. In Supabase project settings, deploy the Edge Function in `supabase/functions/send-rsvp-email` (Supabase CLI deployment is the recommended route).
3. Set Edge Function secrets: `RESEND_API_KEY` = your Resend API key; `RSVP_FROM_EMAIL` = the verified sender, e.g. `Louis & Faith <rsvp@your-verified-domain.com>`. Supabase provides `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to Edge Functions automatically; never add the service role key to the public website.
4. Deploy function: `supabase functions deploy send-rsvp-email`. The function sends one notification to `khomdeza@gmail.com` and one confirmation to the guest.

## 4. Website configuration
1. Keep your real Supabase Project URL and publishable/anon key in `supabase-config.js`. The copy in the source package currently contains placeholders; replace them with the same working values from your deployed site. Never use a service-role/secret key in this file.
2. Upload all package contents to the same GitHub Pages repository/hosting location, preserving folders.
3. Test an RSVP using an email address you can access, then sign in at `/admin.html` and confirm it appears. Test the CSV export.

## 5. WhatsApp
The RSVP page includes a click-to-chat link to the supplied number (+265 999 403 413). It does not send automatic WhatsApp alerts. That requires WhatsApp Business Platform/API setup later.

## Notes / launch checklist
- The guest form collects name, email, optional phone, attendance, event selection and guest count (maximum 6). Adjust this limit in both SQL and form if the couple wants a different maximum.
- Email notifications are not active until Resend is configured and the Edge Function is deployed. RSVP records still save to Supabase without email.
- Add CAPTCHA/rate limiting before broad public promotion to reduce spam submissions.
- The dashboard currently provides view/search/CSV export. Editing and deleting records can be added after the initial workflow is tested.
- Do not publish real API keys, service-role keys, or organiser passwords in GitHub.
