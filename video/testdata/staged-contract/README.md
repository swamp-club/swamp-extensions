# Staged contract fixture

The same two files live in ops' `@swamp/staff/youtube` test suite (platform-swamp), byte for byte: `upload-urls.json` is what its `sign_upload_urls` records and what `@swamp/video/stage` reads; `manifest.json` is what stage writes and ops' `verify_staged`/`publish_staged` read. Change both copies together or neither. The signatures are dummies: the fixture pins the shape, not the cryptography.

The URL set's roles are the manifest's file roles plus `manifest` (for the manifest.json entry). The manifest's own `files[]` roles are only `video`, `captions`, `transcript`, `thumbnail` and `edit`; the manifest never lists itself. This asymmetry is deliberate: don't "fix" it.
