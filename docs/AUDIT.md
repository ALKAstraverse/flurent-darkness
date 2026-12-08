# v0.1.0-beta.1 audit candidate

## Architecture and provenance

Choice B: integration layer on Fluent, not standalone. Fluent 1.4.4 (MIT) is required.
The package uses native components, extension methods and route metadata; it does
not vendor Fluent or third-party extensions. This retains the production header's
upstream behavior while keeping responsibility for upstream updates explicit.

Allowlist: package manifests, extension entry, authored JS integration, recreated
palette LESS, authored layout LESS, localization, licenses, docs, tests, CI, and
synthetic-demo screenshots. No production tree, history, config, settings export,
deploy scripts, credentials, uploads, avatars, private posts, backups or logs enter
the package. The extraction tool and the entire disposable lab are outside it.

Production dependencies audited: Flarum 1.8.19; Fluent 1.4.4; additional custom CSS,
UI integration script, night-mode bridge, admin custom LESS, mobile navigation,
widgets, brand assets, and extension-owned LESS. Auth, upload and DMCA scripts are
site behavior and excluded. The archived ChemGio stylesheet has no verified
redistribution license and is excluded; base palette/components are newly authored.
The original site's logo assets and third-party fonts/icons are not distributed.
Dynamic forum settings drive brand title/logo. A clean site may look less populated
than the source demo because widgets and content are installation-owned.

## Clean installation

Fresh Composer install, separate MariaDB 11.4 database, PHP 8.3.37; only synthetic
users/discussions/tags. No production database or configuration used. Bound locally
for testing, no public ingress/DNS. Installed via Composer path repository.

Validated `composer validate --strict`, installation, enable/disable and regenerated
Flarum assets. Optional packages enabled for the full 70-case browser matrix:

| Package | Version | Declared license |
|---|---|---|
| flarum/core | 1.8.19 | MIT |
| dalez/fluent-flarum | 1.4.4 | MIT |
| fof/nightmode | 1.6.0 | MIT |
| flarum/tags | 1.8.8 | MIT |
| flarum/subscriptions | 1.8.1 | MIT |
| fof/polls | 2.3.5 | MIT |
| fof/user-directory | 1.4.1 | MIT |
| fof/byobu | 1.4.7 | MIT |
| fof/pages | 1.0.8 | MIT |
| v17development/flarum-user-badges | 1.1.0 | MIT |
| askvortsov/flarum-categories | 3.1.0 | MIT |
| foskym/flarum-pagination | 0.3.0 | MIT |

Routes: home, users, private, following, polls, badges, categories; widths
390/768/1280/1536/1920, light/dark = 70 cases. Verified shared subheader, palette,
no document overflow, no new page errors, no failed JS/CSS/image assets. Actual
authenticated demo session used. Pane pin/unpin tested from index-to-discussion
navigation on wide screens, pin leftmost and native pinned geometry centred.
All optional extensions disabled together: home/discussion load without theme
errors. Disable theme: subheader and theme bundle disappear; enable restored.
Screenshots light.png/dark.png show synthetic data only and were inspected.

## Limits and dependency findings

- Browser QA uses Chromium's `--enable-blink-features=XSLT`: Flarum 1.8.19 core
  fails in this newer browser without it, before theme initialization. Consumer
  browser support depends on the core's formatter compatibility.
- Flysystem 1.1.10 in Flarum 1.8 dependency graph has low advisory
  GHSA-cxf4-7mrp-vvpr. Disposable test root explicitly bypassed Composer's blocker
  to test the requested version. No such override in package or consumer guidance.
- npm build audit: zero vulnerabilities after updating locked webpack to 5.113.0.
- No browser test of creating/editing/deleting polls or private messages; UI route
  and component integration does not establish complete business-operation coverage.
- Widgets core is guarded, but not installed in this clean matrix. Mobile Tab,
  Welcome Login, colored usernames and production-specific variants not validated.
- Subdirectory routing is generated from native forum routes but not exercised in
  a separate subdirectory installation. Other Flarum patches/2.x are not tested.
- Admin enable/disable lifecycle exercised through the native manager/CLI; no
  custom admin settings UI or admin styling is shipped.

## Publication gate

MIT for authored sources; upstream notices in THIRD_PARTY_NOTICES. Gitleaks scans
the sanitized candidate and final fresh Git history with redaction. Release-boundary
test additionally rejects known production markers from source/build directories.
No unresolved secret findings may be published. No historical public credential
claim is inferred from this fresh export scan.

Target repository: ALKAstraverse/flurent-darkness, public only after owner approval.
Version: v0.1.0-beta.1. Production has not been changed or redeployed by this task.
