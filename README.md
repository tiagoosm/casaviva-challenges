# casaviva-challenges

Hands-on technology challenges for the Inatel cas@viva school activity. The audience is Brazilian 8th graders with no prior knowledge of technology. Each student plays alone, on a computer or a phone, with no login and no personal data collected. Progress stays on the device.

| Category | Subject |
| --- | --- |
| 1. Informática | files, extensions, passwords, scams |
| 2. Eletrônica | logic gates |
| 3. Robótica | assembling circuits on a simulated Arduino |
| 4. Python | real Python shown as blocks |
| 5. Web | code on one side, live page on the other |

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

## Running the activity

- The game opens on the five category cards and nothing else. There is no time limit. Every challenge is open from the start, in any order, and starts with a short explanation.
- **Monitor screen:** hold the logo on the first screen for 3 seconds, or add `#/monitor` to the end of the address. It marks challenges as done or not done and restarts the game after a confirmation. It is discreet, not secure: there is no password.
- **Result:** the final screen opens after the 25th challenge. `#/fim` at the end of the address opens it at any moment.
- **Next student on the same computer:** "Começar do zero", on the monitor screen.

## Structure

```
src/
  App.tsx              screen switching, by the address after #
  progress/            finished challenges and storage
  drag/                moving pieces by drag, by tap and by keyboard
  shell/               challenge screen: progress bar, hint, skip, explanation
  home/                category cards and the trail
  finish/              final screen
  monitor/             screen for the person running the activity
  ui/                  icons and shared pieces
  challenges/
    registry.ts        the five categories
    computing/         Informática, with the drawn computer in desktop/
    electronics/       Eletrônica: gates, wires and the bench
    robotics/          Robótica: Arduino, breadboard and the circuit checker
    python/            Python: blocks, the interpreter and the robot
    web/               Web: code editor, browser window and illustrations
docs/                  design and plans
scripts/               offline check for the build
```

Fonts: Baloo 2, Archivo and Atkinson Hyperlegible Mono (SIL OFL). Icons: Phosphor (MIT).

Each category folder has `steps.ts` (titles, the text read before playing, commands, hints and explanations), one component per challenge, and the rules.

Rules are separate from the interface and have tests beside them (`*.test.ts`).

- [Design](docs/design.md)
- [Delivery 1 plan](docs/plans/2026-12-30-delivery-1.md)

Documentation is in English. Everything the student reads on screen is in Portuguese.
