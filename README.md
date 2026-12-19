# Momentum AI

A lightweight, responsive fitness dashboard for tracking daily nutrition, water intake, workouts and habits. Built with plain HTML, CSS and JavaScript so it can run without a build step or paid service.

> **MVP note:** This is a local-first starter app, not an AI-powered medical or nutrition product. It does not estimate body fat, prescribe diets, or provide medical advice. Data is saved in the browser's `localStorage` on the device where the app is used.

## Features

- Daily calorie and protein totals with progress bars
- Add and remove food entries
- Water-glass counter
- Four daily habit checkboxes
- Starter workout cards
- Responsive layout for desktop and mobile
- Automatic daily reset based on the device's local date

## Run locally

No installation is required.

1. Download or clone this repository.
2. Open `index.html` in a modern browser.

For a local development server, you can also run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project structure

```text
momentum-ai/
├── index.html
├── styles.css
├── app.js
├── README.md
├── LICENSE
└── CONTRIBUTING.md
```

## Data and privacy

The app stores entries in browser `localStorage`. Clearing browser site data will remove saved entries. Do not enter sensitive health information. No data is sent to a server by this version.

## Roadmap

- [ ] Add editable daily goals
- [ ] Add weekly progress history and export
- [ ] Add workout creation and completion tracking
- [ ] Add accessible charts and keyboard improvements
- [ ] Add optional backend and authentication with clear privacy controls
- [ ] Add an AI coaching feature only after a secure API/backend design

## Contributing

Issues and pull requests are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting changes.

## License

MIT. See [LICENSE](LICENSE).