# Around the Globe

A React and TypeScript country explorer for searching and filtering 250 country and territory records, opening detailed profiles, and navigating between bordering countries.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Explore_Countries-6C63FF?style=for-the-badge&logo=vercel&logoColor=white)](https://around-the-globe-three.vercel.app)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

> The current public deployment reflects the latest published commit. The routing and accessibility repairs in this working branch will be deployed only after review.

## Features

- Search countries by name
- Filter countries by region with a labelled native select
- View population, capital, region, currencies, languages, and domain data
- Navigate directly to bordering-country profiles
- Switch between light and dark themes
- Display a clear empty state when filters return no results
- Display a country-not-found state for invalid detail routes
- Support direct SPA routes through a Vercel rewrite configuration

## Data

The application renders a bundled JSON snapshot containing 250 country records. It does not make a live API request at runtime, so the data should not be treated as real-time or authoritative. A future version should document the snapshot date and refresh process.

## Built With

- React — component-based interface
- TypeScript — typed country data and component contracts
- React Router — country detail and border navigation
- Tailwind CSS — responsive layout and theme styling
- Vite — development and production builds
- Vitest — component regression tests
- Vercel — deployment

## Getting Started

### Prerequisites

Install a current Node.js LTS release and npm.

### Installation

```bash
git clone https://github.com/GlitchingghosT/around-the-globe.git
cd around-the-globe
npm install
npm run dev
```

Open the local URL printed by Vite.

## Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm test` | Run the Vitest suite |
| `npm run lint` | Run ESLint |
| `npm run build` | Type-check and build the production bundle |
| `npm run preview` | Preview the production build locally |

## Routing and Deployment

Country pages use routes in the form:

```text
/country/Nigeria
```

`vercel.json` rewrites unknown requests to `index.html` so direct links and browser refreshes can be handled by React Router. This configuration must be verified against the deployed Vercel project after publication.

## Accessibility

The project uses semantic links and buttons, a labelled native region selector, meaningful flag alternatives, visible empty/not-found states, and labelled theme controls. Additional automated accessibility coverage and theme contrast checks remain planned.

## Known Limitations

- The country dataset is a static snapshot with no documented refresh date.
- All 250 country records are bundled into the initial JavaScript payload.
- The production build currently reports a large-chunk warning.
- Theme choice is not yet persisted between visits.
- Broader route, filter, and accessibility tests are still needed.

## Attribution

This project is an implementation of the [REST Countries API with color theme switcher challenge](https://www.frontendmentor.io/challenges/rest-countries-api-with-color-theme-switcher-5cacc469fec04111f7b848ca) from Frontend Mentor. The design brief and supplied assets belong to their respective owners. This repository documents Emmanuel Nwachinemere's implementation and technical decisions.

## Author

**BishopDGreat — Emmanuel Nwachinemere**

- GitHub: [@GlitchingghosT](https://github.com/GlitchingghosT)
- LinkedIn: [Emmanuel Nwachinemere](https://www.linkedin.com/in/emmanuel-nwachinemere-b166aa234/)
- Email: [nwachinemereemmanuel43@gmail.com](mailto:nwachinemereemmanuel43@gmail.com)
