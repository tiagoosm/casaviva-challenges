# casaviva-challenges

Hands-on technology challenges for the Inatel cas@viva school activity. The audience is Brazilian 8th graders with no prior knowledge of technology. Each student plays alone, on a computer or a phone, with no login and no personal data collected. Progress stays on the device.

| Category | Subject | Status |
| --- | --- | --- |
| 1. Informática | files, extensions, passwords, scams | playable, under review |
| 2. Eletrônica | logic gates | planned |
| 3. Robótica | assembling circuits on a simulated Arduino | planned |
| 4. Python | real Python shown as blocks | planned |
| 5. Web | code on one side, live page on the other | planned |

## Technology

React, TypeScript, Vite, Tailwind CSS and Vitest. There is no backend. `vite-plugin-singlefile` puts scripts, styles, fonts and images into one HTML file.

## Run, test and build

Needs Node 22.12 or newer.

```bash
npm install
npm run dev     # development server
npm test        # unit tests
npm run build   # type check, build and offline check
```

## Use it without internet

`npm run build` creates `dist/index.html`. Copy that single file to any computer and double-click it. It needs no internet, no server and no Node.

Tailwind CSS officially supports Chrome 111, Safari 16.4 and Firefox 128 onwards. Colours are plain hex so that Chrome 109, the last version for Windows 7, should also work. This has not been tested on such a machine yet.

## Structure

```
src/
  App.tsx              screen switching, by the address after #
  progress/            finished challenges, clock and storage
  drag/                moving pieces by drag, by tap and by keyboard
  shell/               challenge screen: progress bar, clock, hint, skip, explanation
  home/                category cards and the trail
  ui/                  icons
  challenges/
    registry.ts        every category, title, command, hint and explanation
    computing/         category 1: one component and one rules file per challenge
      desktop/         the drawn computer: icons, windows, folders, trash
docs/                  design and plans
scripts/               offline check for the build
```

Fonts: Baloo 2 and Atkinson Hyperlegible Mono (SIL OFL). Icons: Phosphor (MIT).

Rules are separate from the interface and have tests beside them (`*.test.ts`).

- [Design](docs/design.md)
- [Delivery 1 plan](docs/plans/2026-12-30-delivery-1.md)

Documentation is in English. Everything the student reads on screen is in Portuguese.
