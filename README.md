# Louis Nyirongo & Faith Mugawa — Wedding Website

A mobile-friendly wedding invitation website prepared from the supplied Alexander and Tamandani template. The previous couple’s personal photographs and wedding video have been removed from this copy.

## Wedding details
- Couple: Louis Nyirongo & Faith Mugawa
- Date: Monday, 28 December 2026
- Officiation: Christ Embassy Excel Centre, Area 49 near PLFM — 08:00 AM
- Reception: Elian and Evelyn Events Centre, Area 49 — 01:30 PM
- The original venue direction links have been retained from the supplied template.
- Times are Malawi local time (CAT, UTC+2).

## Add Louis and Faith’s slideshow photographs
Replace the four placeholder slots by placing the couple’s photos in the `images` folder with these exact filenames: `photo1.jpg`, `photo2.jpg`, `photo3.jpg`, and `photo4.jpg`. The slideshow automatically advances every five seconds and also supports arrows and dots. Do not put the previous couple’s photos in this folder.

## Add the wedding video
Place the new wedding video in the `video` folder and name it `louis-faith-wedding-video.mp4`. The video section is already configured to use that path. The previous couple’s video has been removed.

## Supabase: create a separate backend for Louis and Faith
This copy has its own `supabase-config.js`, `supabase-setup.sql`, and setup guide. To keep guest photos and guestbook wishes separate from Alexander and Tamandani’s wedding, create a NEW Supabase project for Louis and Faith. Run this folder’s `supabase-setup.sql` in that new project, then enter its Project URL and publishable/anon key in `supabase-config.js`. Never put a service-role/secret key in the public website. See `SUPABASE_SETUP.md` for detailed instructions.

The supplied config currently contains placeholders, so shared online guestbook/photo uploads will not work until the new Supabase project is connected.

## Publish
Upload the contents of this folder to a new GitHub repository or your hosting provider, preserving the folder structure. For GitHub Pages, enable **Settings → Pages → Deploy from a branch**, select `main` and `/(root)`, then save.

## Features retained
- Invitation opening screen and responsive design
- Countdown to 28 December 2026
- Couple photo slideshow
- Wedding video section
- Background music control
- Officiation and reception details with directions
- Wedding programme
- Shared Supabase guestbook and photo gallery (after separate project setup)
- Invitation sharing and celebration animation


### Faster guest photo uploads
Guest JPG and WebP photos larger than 700 KB are optimized in the browser (maximum 2000 px, WebP quality 82%) before upload when supported. Two photos upload at a time. PNG and GIF files are uploaded unchanged to preserve transparency and animation.


### Private guest photo manager
The private `admin.html` dashboard now includes a Guest Photo Manager. The organiser can view, download, and permanently delete guest uploads. The main navigation includes a PHOTO ADMIN shortcut to the same sign-in-protected dashboard.

After deploying this update, run `PHOTO-ADMIN-DELETE-POLICY.sql` once in Supabase Dashboard > SQL Editor. It grants delete permission only to the organiser email configured by this project (`khomdeza@gmail.com`). Do not add a public delete policy or put a Supabase service-role key in the website.
