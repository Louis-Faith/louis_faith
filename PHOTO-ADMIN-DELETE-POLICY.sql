-- Louis & Faith: allow only the authorised organiser to delete guest photos.
-- Run this once in Supabase Dashboard > SQL Editor.

drop policy if exists "Organiser can delete wedding gallery photos" on storage.objects;
create policy "Organiser can delete wedding gallery photos"
on storage.objects for delete
to authenticated
using (
  bucket_id = 'wedding-gallery'
  and (storage.foldername(name))[1] = 'uploads'
  and (auth.jwt() ->> 'email') = 'khomdeza@gmail.com'
);
