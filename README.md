<p align="center">
  <img src="docs/assets/night-report-banner.svg" alt="NIGHT Report" width="100%">
</p>

# NIGHT Report

An independent, experimental web app for organising a night shift and turning the shift log into a text handover.

**[Launch NIGHT Report →](https://potterxx.github.io/Night-report/)**

Current beta [v0.2.0-beta.2](https://github.com/potterxx/Night-report/releases/tag/v0.2.0-beta.2).

## What’s new

- The active shift and its report use Melbourne’s date when the app opens, returns to the foreground or starts a new shift. Reopened historical shifts use their saved dates.
- General Checks count tiles such as **Free Trolleys** and **Free Cages** start at zero. The report leaves zero-count values blank.
- **+ New Shift** sits in the centre of the homepage header. The Shift Log uses six custom 36 px icons centred against each section’s title and subtitle.

## Shift workflow

- **Set the crew.** Maintain separate Evening Team and Night Crew rosters. Rename a person without losing their active assignments.
- **Allocate the floor.** Assign night tasks and aisles, mark duties N/A when they can be skipped, and see how work is distributed.
- **Record close-out.** Track deliveries, cleaning, general checks, trolley allocations and who completed Click & Collect.
- **Share the handover.** Review outstanding fields, then copy or share the generated report. Saved shifts can be reopened or duplicated.

## Use on iPhone

1. Open [NIGHT Report](https://potterxx.github.io/Night-report/) in Safari.
2. Tap **Share → Add to Home Screen**.
3. Turn on **Open as Web App** if shown, then tap **Add**.
4. Open NIGHT and add people under **Crew**. A fresh install starts with empty rosters.

You can also use the app directly in a desktop or mobile browser. The service worker caches the app for offline use after it loads online.

## Data and privacy

Rosters, current shift data and history are stored in the browser on each device. There is no account, server database or cross-device sync. Use **Settings → Export Backup** to keep a local copy, and **Restore** to import one. Clearing the site's browser data removes its locally stored shifts.

NIGHT Report is a personal experiment. It is unaffiliated with any employer.

## Technology

Plain HTML, CSS and JavaScript, with a web app manifest, a service worker and browser local storage. GitHub Pages serves the static files directly from the repository root.

See the [changelog](CHANGELOG.md) for shipped changes and the [release guide](docs/releases.md) for versioning.
