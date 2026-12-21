# Kinora Web

Canonical public website source for the Kinora platform: World, Operator, Enterprise, Dialogue, Cognitive Engine and Research.

## Run locally

From the repository root:

```sh
python -m http.server 8000
```

Open http://localhost:8000. The website is static HTML, CSS and JavaScript with no dependencies or build step. The existing Social, Enterprise and Research pages and their stylesheet are retained.

## Deployment

Deploy from this repository's root on a static hosting service (for Vercel, select **Other**, no build command, output directory `.`). The GitHub repository is the source of truth; hosting must be connected to it separately.

## Integration lab

The public website runs a browser-only scripted enterprise demonstration. It is not AI inference. The optional local-runtime controls activate only when served over a loopback HTTP address by the separately distributed Kinora local gateway. That gateway, credentials, private engine implementations, model weights and desktop builds are intentionally not included in this repository.

Product and research directions are not statements of production availability or validated performance. Review branding, contact and legal pages before a public launch.

## Test

```sh
node --test tests/contract.test.mjs
```
