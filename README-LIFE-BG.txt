POSSIMIND — LIFE deployment package (aligned to existing Supabase setup)

Included files:
- index.html
- script.js

Deploy:
1. In the existing GitHub repository, branch main, replace index.html and script.js with these files.
2. Keep possimind-mark.png and all other existing files unchanged.
3. Commit the changes and wait for the existing Cloudflare deployment.
4. Sign in to POSSIMIND and test LIFE with a non-sensitive sample document.

Supabase:
- This build uses the existing private Storage bucket: possimind-life.
- It stores each user's files under <authenticated-user-uuid>/<generated-filename>.
- It expects owner-only SELECT, INSERT, UPDATE and DELETE policies on storage.objects for bucket_id = 'possimind-life', restricted to the first folder matching auth.uid()::text.
- The bucket should remain PRIVATE and have a 15 MB file size limit.
- Do NOT run the supplied life-storage-setup.sql from the original upload: it targets a different bucket name (possimind-life-documents) and would create a second bucket/policy set.
- Do not change Supabase Auth, public tables, existing user data, tasks, categories, or possimind-avatars.
- Never put a service_role key or other secret in script.js or GitHub.

LIFE features in this first stage:
- Upload PDF, images, DOC/DOCX, XLS/XLSX and TXT up to 15 MB.
- List own documents.
- Open a document using a 60-second signed URL.
- Delete own documents.
- OCR/AI extraction, expiry dates, warranty/subscription records, reminders and Possi integration are not included yet.

Test only with a non-sensitive sample document first. Confirm successful upload, listing, opening and deletion before using personal documents.
