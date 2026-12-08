# Flurent Darkness

A modern, minimal, monochrome and responsive theme for Flarum.

**v0.1.0-beta.1 — pre-release, local audit candidate.** This is an integration
layer on Fluent Flarum, not a standalone fork and not a Flarum 2 theme.

## Features

- Neutral light surfaces and warm charcoal/cream dark mode.
- Shared header, functional page subheaders and a dynamic forum brand hero.
- Vertical desktop navigation, responsive cards, lists, empty states and pagination.
- Normal discussion layout with an unpinned overlay; fixed-centre three-column
  discussion layout only while the native pane is pinned on wide screens.
- Leftmost pin control in the FoSkym pagination toolbar, using native Pane state.
- Conditional integrations for members, private/following feeds, polls, badges,
  categories, tags and pages. Missing optional integrations do not require installation.

## Screenshots

![Light demo](docs/light.png)
![Dark demo](docs/dark.png)

Only synthetic demo discussions are used. ALK Astraverse is the originating demo
deployment; its database, assets and authentication integrations are not included.

## Requirements and installation

Test target: **Flarum 1.8.19**, PHP 8.3. Composer accepts 1.8.19–1.8.x;
other patches are not a tested compatibility claim. Required: Fluent Flarum ~1.4.4.
Use FoF Night Mode 1.6.0 for live switching, or the native dark-mode setting.

After this repository is approved/published, add its VCS URL to your forum's Composer
repositories (Packagist registration is separate), then:

```sh
composer require alk-astraverse/flurent-darkness:0.1.0-beta.1
php flarum extension:enable dalez-fluent-flarum
php flarum extension:enable alk-astraverse-flurent-darkness
php flarum cache:clear
```

The theme can also be enabled/disabled from Flarum Admin. Run maintenance commands
as your web-server user. Cache clearing is appropriate on a standard installation;
custom deployments that pre-publish assets must follow their own asset procedure.
No manual core/vendor patches or database migrations are required by this package.

## Configuration

Use native Appearance settings for forum title, logo and favicon. The brand hero
uses those settings; there is no embedded forum name/domain/logo. Existing optional
extension settings and permissions remain authoritative. Remove conflicting custom
theme CSS on **your own installation** before comparing the result. Admin UI is not styled.

## Optional compatibility

See [audit/test matrix](docs/AUDIT.md) for exact versions and actual test scope.
Primary integrations: Tags, Subscriptions, FoF Night Mode, Polls, User Directory,
Byobu, Pages, User Badges, Categories, FoSkym Pagination, Forum Widgets Core.
Announcements remain the responsibility of an installed widget extension.

## Build

```sh
cd js
npm ci --ignore-scripts
npm run check
npm run build
```

Commit `js/dist/forum.js` with source changes. LESS is compiled by Flarum for each
theme mode. The lockfile pins build dependencies. Public source maps are disabled.

## Troubleshooting / limitations

- Use the required Fluent version; simultaneous unrelated themes are unsupported.
- Without FoSkym Pagination there is no pagination toolbar to receive the pin;
  the native pin component is not suppressed in that case.
- Flarum 1.8.19's formatter depends on XSLT. New Chromium builds may disable it;
  the clean test browser uses `--enable-blink-features=XSLT`. This is an upstream
  core/browser compatibility issue, not fixed here by modifying core.
- Composer currently reports a **low** Flysystem advisory in Flarum 1.8's dependency
  tree. The disposable lab explicitly allowed it to test the requested core version;
  the theme does not disable Composer security policy on consumer installations.
- No guarantee of pixel identity with production: that site has additional widgets,
  custom brand assets, auth/upload scripts and modified third-party code not exported.
- Optional routes and their data operations need their own authorization; a 403
  does not mean the theme should bypass a permission.

## Uninstall

Disable Flurent Darkness in Admin, then `composer remove alk-astraverse/flurent-darkness`
and rebuild/clear assets using your installation's normal process. Fluent remains
a separate package. There are no theme-owned tables or user data to delete.

## Credits and license

Created from the authored ALK Astraverse UI integration; built on Fluent Flarum by
DaleZ and Flarum's extension APIs. MIT; see [LICENSE](LICENSE) and
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
