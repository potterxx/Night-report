# Changelog

## [0.2.0-beta.2](https://github.com/potterxx/Night-report/releases/tag/v0.2.0-beta.2) · 2026-12-20

- Synchronised the active shift date, header, large day display, month, shift code and report to Australia/Melbourne, including offline use. Reopened historical shifts retain their saved dates.
- Set plain quantity checks to zero by default and left zero-count values blank in reports. Positive counts, equipment targets, status checks and explicit N/A selections retain their existing behaviour.
- Moved the borderless **+ New Shift** button to the centre of the homepage header.
- Added six 36 × 36 px Shift Log icons centred against their title and subtitle groups. Subtitles wrap at narrow widths at their existing font size, and the icons render directly from the cached app.

## [0.2.0-beta.1](https://github.com/potterxx/Night-report/releases/tag/v0.2.0-beta.1) · 2026-12-17

- Added decimal keypad entry for custom trolley counts and FC hours. Totals use exact decimal arithmetic, and saved shifts and reports retain the entered precision. Whole numbers display without a decimal suffix.
- Replaced the 45- and 60-minute security cover presets with a custom whole-minute field. Existing durations display in that field. Off, 15 and 30 stay available as presets.
- Fixed interaction flicker by updating existing dashboard and sheet elements in place. Ongoing input retains its draft, caret and focus, and the allocation matrix retains its scroll position. Haptic feedback no longer moves focus to the hidden switch.
- Updated the offline cache for this release. Existing shift, crew and history data continue to use the same device-local storage.

## [0.1.0-beta.1](https://github.com/potterxx/Night-report/releases/tag/v0.1.0-beta.1) · 2026-12-09

First tagged beta. This release documents the application already live on GitHub Pages.

### Shift setup and reporting

- Published the offline-capable PWA with empty rosters on fresh installs, independent device-local storage and installation icons. [Initial deployment](https://github.com/potterxx/Night-report/commit/4a18cb4f907669b322d46638324d0f88c15486c0) and [icons](https://github.com/potterxx/Night-report/commit/5d994f2d8bdaf5cf51f479fa62d83a6586c35eee).
- Added editing for both crew rosters. Renames carry active allocations forward, deletions clear the selected role's current allocations after confirmation, and historical reports are preserved. [Crew update](https://github.com/potterxx/Night-report/commit/ebf9c4c44f7ef46de812b0d4846f6e9bbc75fd21).
- Added optional staff attribution for completed Click & Collect checks and stabilised the N/A controls on the bundle tiles. Added individual and bulk N/A controls for Night Tasks and Aisles Faced, with progress and report readiness updates. [General Checks and allocation update](https://github.com/potterxx/Night-report/commit/cd221ef34bd51a46e0a185df3c6686d665a5ba7d).
