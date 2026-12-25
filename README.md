# Travel Copy Studio

A lightweight, privacy-friendly editorial workspace for UK English land and cruise holiday itineraries. It helps travel writers, small agencies and other content creators organise descriptions, meet strict word counts and identify repeated wording across long routes.

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser. No account, API key, build step or internet connection is required.
3. Paste one stop per line (including hotel stays, flights and repeat ports), choose a target word count and click **Build itinerary**.
4. Add verified editorial notes, write or paste each description and review the live word count. The writing brief can be copied to an external writing tool, and the results can be exported as CSV.

Local storage is optional and may be restricted by some browsers. Export drafts before clearing browser data or switching devices.

## Features

- Preserves itinerary order and repeated visits.
- Supports editable per-stop editorial notes and descriptions.
- Counts words (including hyphenated words and contractions) and checks exact targets.
- Flags exact duplicate descriptions and repeated four-word sequences across stops.
- Generates structured writing instructions, without inventing destination facts.
- Exports CSV with escaping and protection against common spreadsheet formula injection patterns.
- No analytics, third-party scripts or remote processing.

This is a first release, not an AI text generator or factual verification tool. The user is responsible for checking descriptions, actual itinerary arrangements and destination information.

## Test

Run `node tests/core.test.js` with Node.js installed. No npm dependencies.

## Contribute

Issues and contributions are welcome once the repository is published. Useful future work includes saved projects, CSV import, configurable repetition detection, improved accessibility testing and optional user-configured writing assistance.

Please include reproducible steps for bug reports and do not include customer details or private itinerary data.

## Licence

MIT. See LICENSE.
