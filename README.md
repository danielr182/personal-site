# Personal site

Portfolio of Daniel Rodríguez, live at https://personal-site-27ce6.web.app/

Built with Angular (standalone components) and Tailwind CSS, hosted on Firebase Hosting.

## Requirements

Node.js 22 (see the CI workflows).

## Scripts

| Command              | Description                                      |
| -------------------- | ------------------------------------------------ |
| `npm start`          | Development server at http://localhost:4200      |
| `npm test`           | Unit tests in watch mode (Karma)                 |
| `npm run test:ci`    | Unit tests once, in headless Chrome              |
| `npm run build-prod` | Production build in `dist/personal-site/browser` |

## Where the content lives

- Work experience: `src/app/pages/home/experience/experience.component.ts`
- Projects: `src/app/pages/home/work/work.component.ts`
- Skills and bio: `src/app/pages/home/about/`
- Resume: `src/assets/docs/resume.pdf`
- Social preview image: `src/assets/images/og.png`

## Deployment

Pull requests run the tests and the build. Every push to `master` runs both again and deploys to Firebase Hosting.
