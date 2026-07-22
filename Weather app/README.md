# Weather App (React + Vite)

A small React app built with Vite that shows current weather and forecast for a chosen location using the OpenWeather API.

## Features
- Search weather by city name
- Current conditions (temperature, humidity, wind, icon)
- Short forecast view
- Responsive UI built with React

## Demo / Screenshot
_Replace with a link to a live demo or add screenshots here._

![screenshot](./path/to/screenshot.png)

## Tech stack
- React
- Vite
- CSS (or framework used)
- OpenWeather API

## Prerequisites
- Node.js v16+ or compatible
- An OpenWeather API key: https://openweathermap.org/api

## Environment variables
Create a `.env` file in the project root (do NOT commit this file) and add:

VITE_OPENWEATHER_API_KEY=your_api_key_here

Vite exposes variables prefixed with `VITE_` to the client.

## Setup and running locally

1. Install dependencies
   npm install
   # or
   yarn

2. Start dev server
   npm run dev
   # or
   yarn dev

3. Build for production
   npm run build
   # or
   yarn build

4. Preview production build locally
   npm run preview
   # or
   yarn preview

(Confirm the exact script names in package.json; adjust commands if different.)

## Project structure (example)
- /src - source code
- /public - static assets
- /src/components - React components
- /src/pages - page views

## Notes for maintainers
- Ensure `.env` is in `.gitignore`.
- If using the OpenWeather free tier, consider handling rate limits and errors gracefully.
- Add unit and integration tests (Jest/React Testing Library) as needed.

## Improvements you can add
- Add badges (build, license, dependencies)
- Provide a live demo link (GitHub Pages / Vercel)
- Add a CONTRIBUTING.md and CODE_OF_CONDUCT
- Add screenshots and example .env.example
- Add instructions for tests and linting
- Add CI (GitHub Actions) to run tests & lint

## Contributing
Contributions welcome — open an issue or a pull request.

## License
Add a LICENSE file (e.g., MIT) and a short note here.
