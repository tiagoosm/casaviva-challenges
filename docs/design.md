# Design

Reading this as: a hands-on lab for 13-year-olds who have never studied technology, played alone on school computers and cheap phones. Dials: variance 7, motion 6, density 5.

The project brief decides what each challenge teaches. This document only decides how it looks and feels. For every category it records the first common idea, why it was dropped, and what replaces it.

## Principles

1. **The object is the interface.** The student moves the thing itself. There are no question boxes.
2. **The result is the feedback.** Success is the object working: the safe opens, the LED lights. No confetti.
3. **An error runs until it breaks.** The scene plays up to the failing point, stops there, and one short sentence appears next to that point. No red X, no shaking screen, no scolding.
4. **Teach first, explain after.** Before playing, a short text gives what the challenge needs: the words, the rules and an example that is not the answer. After solving, one or two sentences say what happened.

## Visual system

Playful and chunky, in the spirit of learning apps such as Duolingo, on a flat dark blue with no pattern. Things that can be pressed have a thick edge underneath and sink onto it.

| Token | Hex | Use |
| --- | --- | --- |
| `ground` | `#0D3468` | page |
| `panel`, `panel-up` | `#17467F`, `#2A5F9F` | cards, pending stops, tracks |
| `mut` | `#C3D5EC` | secondary text |
| `wire` | `#FFC53D` | folders, piece in hand, focus ring |

Each category owns one colour, with a darker one for its edge: Informática `#2F9BF0`, Eletrônica `#F2A71B`, Robótica `#2FBF8A`, Python `#F0654F`, Web `#D873C4`.

- **Logo:** `src/assets/logo-color.png` on the first screen, in the original colours on a light tag. `src/assets/logo.png` has the lettering in white, for places directly on the dark ground.
- **Type:** Baloo 2, with wide Archivo for the category names, printed like label tape, and Atkinson Hyperlegible Mono for code, file names and passwords, because it keeps `0/O` and `1/l/I` apart. Font files are bundled into the HTML.
- **Icons:** Phosphor, filled, bundled as SVG.
- **Motion:** `transform` and `opacity`. Press 100ms, answer sheet 280ms, `cubic-bezier(0.23, 1, 0.32, 1)`. `prefers-reduced-motion` drops movement.

## Home

Only the logo and five cards. Each card has a scene drawn with the pieces of its own challenges, the category name and five lights for the finished ones. Choosing a card opens the trail of that category on its own screen, on every screen size, beside one sentence about the category.

The trail is a cable with five stops. Eletrônica has one more at the start, square instead of round: the gates bench, which does not count as a challenge. Finished stretches light up, and the next challenge has a ring and a label. It suggests an order without locking anything: every ready challenge can be opened.

## Challenge screen

It opens with the explanation on the sheet at the bottom and the scene dimmed behind it. "Começar" releases the scene, and "?" brings the explanation back.

A way out, a bar that fills as the challenge gets done, one command, the scene, and a sheet at the bottom. The sheet turns amber when something goes wrong and green when it is solved, with the explanation and "Continuar".

## Category 1: Informática

*Dropped:* a quiz with file icons. *Used:* a working desktop with windows, taskbar and trash, shared by all five challenges.

| # | Dropped | Used | When it goes wrong |
| --- | --- | --- | --- |
| 1 | Drop into a labelled folder, get a green tick | Each folder belongs to a program, which tries to open whatever is dropped in it | The music player opens with the photo inside and plays nothing: "O tocador não toca foto." The file goes back to the desktop |
| 2 | Match two columns with lines | File names lost their endings. The student plugs an ending onto the name and the blank icon wakes up as a picture, a song, a page or a video. Then a `foto.jpg` arrives in a window whose name column is too narrow: widening the column reveals `foto.jpg.exe`, which goes to the trash | The icon stays a blank sheet, because no program can read it |
| 3 | A red, yellow and green bar | The strength meter is a padlock being tried by a guessing machine. The shackle thickens and the label says how long it holds: "cai na hora", "aguenta uns dias", "aguenta séculos" | The guess lands on the common piece ("123456") and the padlock drops open |
| 4 | Click suspicious words to highlight them | Suspicious parts peel off like stickers and show what is underneath: the friendly sender name hides an odd address, the link hides another destination | A normal part stays glued: "Isso aqui é normal." |
| 5 | The same three exercises in sequence | One messy desktop, three problems, any order. The wallpaper starts broken into coarse blocks and becomes sharp as each problem is solved | Same consequences as in 1 to 4 |

## Category 2: Eletrônica

*Dropped:* textbook gate symbols and a truth table. *Used:* flat, thick drawings of the E, OU and NÃO shapes on a bench where every wire shows 0 or 1 and lights up with the signal. A red bar marks the gate where the signal stopped.

Before the challenges, the gates bench: switches A and B feed E, OU, NÃO, NAND, NOR, XOR and XNOR at the same time, each with its own LED. The combinations fill in as they are tried, and the rule of each gate appears only after all four. Nothing there can go wrong.

| # | Dropped | Used | When it goes wrong |
| --- | --- | --- | --- |
| 1 | One switch, one lamp | Four switches drive four windows of a building. Copy the lit pattern while 0 and 1 flip on each wire | The windows show the pattern actually made |
| 2 | Two checkboxes open a safe | Two keys, each pulling half of the bolt. It ends only after each key was also tried alone | With one key the bolt stops halfway |
| 3 | Pick the gate name from a list | Plug a chip into the socket and use the house: ring from either button, switch day and night | With the wrong chip the bell ignores one button, or the lamp lights in daylight |
| 4 | Fill in a diagram | Two empty sockets. Door OU window, E alarm armed. Then open the window to test it | The signal stops at the chip that blocked it |
| 5 | Set three switches to the right value | Build the lock logic (E, E, NÃO), then the bench flips through all 8 combinations alone | It stops at the first combination where the safe did the wrong thing |

## Category 3: Robótica

*Dropped:* glowing targets that snap each piece into the one accepted place. *Used:* a real netlist. Any working assembly passes. Touching a hole lights the metal strip that joins it to its neighbours. "Ligar" sends visible current out of the pin until it returns to GND or stops at a gap, which is marked. On phones, a magnifier follows above the finger, on top of pinch and button zoom.

| # | Dropped | Used | When it goes wrong |
| --- | --- | --- | --- |
| 1 | Drag the LED onto its outline | Legs of different length bend to reach the chosen holes | The current stops at the exact hole or at the reversed LED |
| 2 | Choose "220 ohms" from labels | Three loose resistors identified only by their bands | Too much resistance: the LED is barely lit. Too little: it burns out |
| 3 | Spot the difference with a photo | A finished circuit with two faults. The current runs up to the first one, then up to the second | A red marker where the current stops |
| 4 | Three LEDs copied from a picture | Pins 10, 11 and 12 light their LEDs in traffic light order | The run stops at the colour whose path is broken |
| 5 | Press the button and see "correct" | After "Ligar" the Arduino waits, and pressing the drawn button sets off LED and buzzer | Whichever branch is open stays silent or dark |

Sound starts only after a tap and has a mute control.

## Category 4: Python

*Dropped:* coloured puzzle blocks and a "run" button. *Used:* real Python lines that can be moved, run by a small interpreter. The running line is marked while the robot moves, and the line at fault stays marked.

| # | Dropped | Used | When it goes wrong |
| --- | --- | --- | --- |
| 1 | Sort lines, press run | Moving a line redraws the path the robot will take | The robot bumps into the wall, and that line is marked |
| 2 | Type a number in a gap | Stack four equal lines on each other. They fold into `for i in range(4):` and − and + set the count | The robot stops short or goes too far |
| 3 | One scene with one door | The same code runs in two corridors at once, one door closed and one open | One robot passes while the other hits a closed door |
| 4 | Reorder three colours | Cars obey the light being programmed | A car brakes hard because yellow never came |
| 5 | A longer list of commands | Maze solved with few lines, using order, `for` and `if` | The trail drawn on the floor shows where the plan left the path |

## Category 5: Web

*Dropped:* an editor and a preview that ignore each other. *Used:* the two sides are tied. Touching a piece of code lights the matching part of the page, and touching the page lights the code.

| # | Dropped | Used | When it goes wrong |
| --- | --- | --- | --- |
| 1 | Choose a title from a list | Word pieces fit between `<h1>` and `</h1>`, and the page title reflows as they land | A piece dropped outside the tags shows up as small ordinary text |
| 2 | A colour picker | Swap the colour word in the code and it spreads over the page. The dark background hides the text, so the text colour has to change too | Swapping the other property changes the text, not the background |
| 3 | An "add button" control | Place the opening and the closing tag anywhere in the code and watch where the button appears | Without the closing tag, the rest of the page falls inside the button |
| 4 | Radio buttons with actions | Attach an action to the button, then press the button in the page to see it | The rocket spins or vanishes instead of taking off |
| 5 | A form that fills a template | Compose the card freely. At the end the code slides away and the card fills the screen | A missing part leaves its empty place visible in the card |

The card title is the only free typing in the project. It is limited to 40 characters, rendered as text, and never saved.

## Final screen

*Dropped:* a score, a trophy, confetti. *Used:* the five category cables side by side, with a light for each finished challenge. A finished category sends its colour down a ribbon that plugs into the logo. Unlit stops still open their challenge.

## Rules shared by every challenge

- Hint after 2 errors, "Pular" after 3.
- There are no points. Progress is the number of finished challenges per category. A skipped challenge does not count and can be replayed.
- There is no clock and no time limit.
- Monitor mode opens by holding the logo for 3 seconds, or at `#/monitor`. It is discreet, not secure: a static file cannot keep a secret.

## Known constraints

- Tailwind 4 officially supports Chrome 111, Safari 16.4 and Firefox 128 onwards. Windows 7 stops at Chrome 109. All colours are therefore plain hex, with no opacity modifiers that compile to `color-mix()`, so the page still renders there.
