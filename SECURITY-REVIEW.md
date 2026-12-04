# Security Review Summary

Reviewed: 2026-12-04

| # | Severity | File | Lines | Vulnerability | Confidence |
|---|----------|------|-------|---------------|------------|
| 1 | 🟠 HIGH | index.html | 3-4, 59-60 | Third-party JavaScript loaded from jsDelivr without Subresource Integrity or a restrictive script CSP. **Resolved:** Three.js and OrbitControls are now served from local vendor files, inline application JavaScript was extracted into `app.js`, and a CSP restricts script sources to the application origin. | 9/10 |

## Recommended Fix

Prefer vendoring verified copies of the pinned Three.js scripts locally. If CDN loading is retained:

1. Pin exact package files.
2. Add valid `integrity` hashes to both `<script>` tags.
3. Add `crossorigin="anonymous"`.
4. Add a restrictive Content Security Policy allowing scripts only from the application origin and jsDelivr.

## Scope

The review covered browser security concerns in `index.html` and `usthb-map-data.js`, including external scripts, unsafe HTML injection, URL handling, geolocation/privacy, storage, third-party tiles, and user-controlled inputs.
