# Positivus

Positivus is an educational frontend portfolio project based on a Figma design for a fictional digital marketing agency. The responsive page includes an accordion, a testimonial carousel, and demo forms.

[View the live demo](https://positivus-react-one.vercel.app/)

![Desktop view of the Positivus homepage](docs/positivus-homepage.png)

Built with React, Vite, and Tailwind CSS 3. ESLint checks the code and Vitest runs the tests.

The contact and newsletter forms validate input and show feedback in the browser. They have no backend, and form data stays on the page. Pricing, Blog, Privacy Policy, social profiles, and the extra team control are inactive design placeholders.

## Run locally

Use Node.js 26 LTS (26.14.0 or a newer 26.x release). If you use nvm, run `nvm use` to select the version in `.nvmrc`.

```sh
npm ci --ignore-scripts
npm run dev
```

Open [the local development site](http://localhost:5173).

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check the code with ESLint |
| `npm test` | Run component tests once |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Preview the production build locally |

## Design credits

Olga Averchenko created the original Positivus Landing Page Design, available under Creative Commons Attribution 4.0 International (CC BY 4.0). This project adapts the design into a responsive React site with frontend interactions. [Original design on Figma](https://www.figma.com/community/file/1230604708032389430/positivus-landing-page-design) · [CC BY 4.0 license](https://creativecommons.org/licenses/by/4.0/)
