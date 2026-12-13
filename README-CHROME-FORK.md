# Chrome extension changes (unofficial fork)

Based on upstream `browser-v2026.11.1` (`18917c0e7b189e7231d073c6b28e4a3de3d212cb`). This is not an official Bitwarden build. Start with a separate Chrome profile and a disposable test account. Do not copy any vault exports or real credentials into the source tree.

- On an HTTP(S) tab, typing a searchable term in the popup searches only login items matching the active URL under the existing URI match settings. The unfiltered vault remains available when the search is cleared. On internal pages and in a detached popup without a page context, search remains vault-wide.
- The Chrome popup can generate and copy a time-based verification code on-device for an unlocked personal login item with an Authenticator Key. It does not activate a Premium subscription, grant access to organization secrets, or change server authorization. Add the key in the edit form, then open the item to see or copy the rotating code. Automatic copying after autofill is unchanged.

## Build and load for testing

Use Node.js 24 and run the following at the repository root:

```sh
npm ci
npm run build:prod:chrome --workspace apps/browser
```

Open `chrome://extensions` in the test profile, enable **Developer mode**, and use **Load unpacked** to load `apps/browser/build`. The open-source Chrome build is intended; do not use the separately licensed `build:bit:chrome` build. An unpacked extension is not updated by Chrome Web Store.

## Smoke test

1. Save two dummy logins with a shared search term and different HTTPS sites, for example `https://example.com/` and `https://example.org/`. On each site, open the popup and search for the shared term. Only the matching site's items should appear.
2. On the first dummy login, save a non-production TOTP seed using the Authenticator Key field and verify that the displayed code matches a separate local authenticator using the same seed. Copy it, confirm it rotates, and lock the vault; the code must no longer appear or be copyable.
3. Clear the query and verify you can still browse all vault items. Verify that a search on an internal Chrome page still searches the vault.

The changes use GPL-covered source. See the upstream license notices in `LICENSE.txt` and `LICENSE_GPL.txt`.
