# Changelog

All notable changes to this project will be documented in this file, per [the Keep a Changelog standard](http://keepachangelog.com/).

## [Unreleased]

## [1.6.0] - 2026-12-01

### Added

- "Try in WordPress Playground" README button backed by `.wp-playground/blueprint.json`, seeded with a demo post containing the Wistia Embed block.
- "Wistia Channel" embed variation for Wistia channel share links (`https://fast.wistia.com/embed/channel/<channel-id>`).
- Wistia channels embed inline and responsive by default; a `mode` parameter in the URL overrides it.

## [1.5.1] - 2026-05-08

- Added automated GitHub Release packaging via reusable release workflow; installation now points to the latest release ZIP.

## [1.5.0] - 2026-04-22

### Changed

- Refactor plugin to class-based structure with PSR-4 autoloading.

## [1.4.1] - 2026-03-05

### Changed

- Remove unused PostCSS dependencies.
- Improve README documentation.

## [1.4.0] - 2025-10-26

### Changed

- Change plugin update checker to look for tags.
- Update dependencies.

## [1.3.0] - 2025-08-15

### Added

- Add support for wistia.net embeds.

### Changed

- Update dependencies.
- Update URI tag.
- Update "Requires at least" tag.

## [1.2.0] - 2025-03-02

### Changed

- Update block title to align with core embed blocks.
- Add GitHub sponsoring.

### Removed

- Remove WordPress.org installation steps.

## [1.1.2] - 2024-12-07

### Changed

- Remove global variable.

## [1.1.1] - 2024-12-07

### Changed

- Update license.

## [1.1.0] - 2024-11-30

### Added

- Update mechanism and vendor folder.

## [1.0.1] - 2024-11-29

### Changed

- Update namespace and constant prefix.

## [1.0.0] - 2024-11-16

- Initial release.
