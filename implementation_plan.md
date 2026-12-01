# Release source downloads: content types

## Scope

Let the Vercel Blob asset synchronizer upload `.docx` and `.md` files with their own content types, so that a white paper offered from an article page (first use: the Security fundamentals white paper, Herbert's decision relayed by FRANS, Matrix event `$PbrQO6-Is_9DsbBNGpL2bdYBSY1q7HRsY_AX6sJav-Q`) downloads correctly. The content-type map moves into `scripts/blob-content-types.mjs`; existing types and the fallback are unchanged. No post, page or asset is added by this change.

## Steps and validation

1. Extract the content-type map, add `.docx` and `.md`, import it from `sync-blob-assets.mjs`.
2. Add `tests/blob-content-types.test.mjs` covering new and previous types.
3. Run `npm test` and `npm run build`, review the focused diff, merge to `main` before the first release preview stages download files (Blob sets content type on first upload).

## Expected outcome

Downloads under `/downloads/<slug>/` are served as DOCX and Markdown instead of `application/octet-stream`.

## Risks and recovery

- A file already uploaded with the wrong type keeps it; mitigated by merging before any download is staged.
- Recovery: revert this commit; the synchronizer returns to its previous map.
