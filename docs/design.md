# Design

Reading this as: a hands-on lab for 13-year-olds who have never studied technology, played alone in about 55 minutes on school computers and cheap phones. Dials: variance 7, motion 6, density 5.

The project brief decides what each challenge teaches. This document only decides how it looks and feels. For every category it records the first common idea, why it was dropped, and what replaces it.

## Principles

1. **The object is the interface.** The student moves the thing itself. There are no question boxes.
2. **The result is the feedback.** Success is the object working: the safe opens, the LED lights. No confetti.
3. **An error runs until it breaks.** The scene plays up to the failing point, stops there, and one short sentence appears next to that point. No red X, no shaking screen, no scolding.
4. **Explanation comes last.** One or two sentences, only after the effect was seen.

## Visual system

The ground is graphite, close to black but never pure black. Objects are lit like product photos, so they carry the colour and the page stays quiet.

| Token | Hex | Use |
| --- | --- | --- |
| `mat` | `#16181B` | page ground |
| `mat-edge` | `#282C32` | dividers, quiet buttons |
| `ink` | `#14233A` | text on light windows |
| `sheet` | `#F4F7FB` | windows inside the drawn computer |
| `wire` | `#EE7202` | the single action accent, taken from the cas@viva logo |
| `go` | `#45D394` | points gained |

- **Logo:** `src/assets/logo.png`, cut from the supplied file. The white background is gone and the orange square is untouched. The blue lettering became white, because the original blue on graphite has a contrast of only 2.2:1.
- **Type:** Atkinson Hyperlegible Next, with Atkinson Hyperlegible Mono for code, file names and passwords. It was drawn to keep `0/O` and `1/l/I` apart, which matters in `foto.jpg.exe` and in passwords. Font files are bundled into the HTML, with no network request. Fallback: `system-ui`.
- **Shape:** each drawn object keeps its real corners. Shell controls use an 8px radius.
- **Motion:** `transform` and `opacity` in the interface. Press 140ms, snap into place 180ms, window open 200ms, `cubic-bezier(0.23, 1, 0.32, 1)`. Only demonstrations (current flowing, robot walking) run longer. `prefers-reduced-motion` keeps fades and drops movement.

## Home

- *Dropped:* five equal cards with an icon, a title and a progress bar.
- *Used:* five 3D objects made in code with three.js: a computer, a safe, an Arduino, a robot on its track, a browser window. Each has five parts that switch on as challenges are finished (desktop icons, safe lamps, board LEDs, track tiles, browser tabs). With all five done, the safe opens. The object is the progress indicator, with "3 de 5" written beside it. It turns towards the pointer.
- **Weak machines:** one renderer serves all five objects, and it only draws while something moves. If frames are slow the objects stay still. Without WebGL the page shows flat drawings instead.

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

*Dropped:* textbook gate symbols and a truth table. *Used:* chips with a transparent lid. Inside E, two bridges sit one after the other. Inside OU, they sit side by side. Inside NÃO, a spring holds the bridge closed until a signal pushes it open. The student sees why the gate behaves that way.

| # | Dropped | Used | When it goes wrong |
| --- | --- | --- | --- |
| 1 | One switch, one lamp | Four switches drive four windows of a building. Copy the lit pattern while 0 and 1 flip on each wire | The windows show the pattern actually made |
| 2 | Two checkboxes open a safe | Two keys turn on opposite sides of the safe. Each one pulls half of the bolt | With one key the bolt stops halfway |
| 3 | Pick the gate name from a list | Plug a chip into the socket and use the house: ring from either gate, pull the curtain to make it dark | With the wrong chip the bell ignores one button, or the lamp lights in daylight |
| 4 | Fill in a diagram | Two empty sockets. Door OU window, E alarm armed. Then open the window to test it | The signal stops at the chip that blocked it |
| 5 | Set three switches to the right value | Build the lock logic (E, E, NÃO), then the bench flips through all 8 combinations alone | It stops at the first combination where the safe did the wrong thing |

## Category 3: Robótica

*Dropped:* glowing targets that snap each piece into the one accepted place. *Used:* a real netlist. Any working assembly passes. Touching a hole makes the plastic translucent and shows the metal strip underneath. "Ligar" sends visible current out of the pin until it returns to GND or stops at a gap, which is marked. On phones, a magnifier follows above the finger, on top of pinch and button zoom.

| # | Dropped | Used | When it goes wrong |
| --- | --- | --- | --- |
| 1 | Drag the LED onto its outline | Legs of different length bend to reach the chosen holes | The current stops at the exact hole or at the reversed LED |
| 2 | Choose "220 ohms" from labels | Loose resistors identified only by their bands, with a decoder ring to turn | Too much resistance: the LED is barely lit. Too little: it flashes and burns out, and a new one comes from the tray |
| 3 | Spot the difference with a photo | A test probe that glows wherever voltage arrives, so the student hunts the fault | The probe goes dark after the fault |
| 4 | Three LEDs blinking on the board | The LEDs drive a small paper street crossing beside the board | The colour with no return path to GND stays dark, and its cars never move |
| 5 | Press the button and see "correct" | The button sits under a box lid. Lifting the lid triggers LED and buzzer | Whichever branch is open stays silent or dark |

Sound starts only after a tap and has a mute control.

## Category 4: Python

*Dropped:* coloured puzzle blocks and a "run" button. *Used:* real Python lines that can be moved, plus a playhead beside them. Dragging the playhead back and forth moves the robot with it, so the wrong line can be found by hand.

| # | Dropped | Used | When it goes wrong |
| --- | --- | --- | --- |
| 1 | Sort lines, press run | Moving a line redraws the path the robot will take | The robot bumps into the wall, and the playhead rests on that line |
| 2 | Type a number in a gap | Stack four equal lines on each other. They fold into `for i in range(4):` and a dial sets the count | The robot stops short or goes too far |
| 3 | One scene with one door | The same code runs in two corridors at once, one door closed and one open | One robot passes while the other pushes a door that was already open |
| 4 | Reorder three colours | Cars obey the light being programmed | A car brakes hard because yellow never came |
| 5 | A longer list of commands | Maze solved with few lines, using order, `for` and `if` | The trail drawn on the floor shows where the plan left the path |

## Category 5: Web

*Dropped:* an editor and a preview that ignore each other. *Used:* the two sides are tied. Touching a piece of code lights the matching part of the page, and touching the page lights the code.

| # | Dropped | Used | When it goes wrong |
| --- | --- | --- | --- |
| 1 | Choose a title from a list | Word pieces fit between `<h1>` and `</h1>`, and the page title reflows as they land | A piece dropped outside the tags shows up as small ordinary text |
| 2 | A colour picker | Swap the colour word in the code. The colour spreads over the page from that point | Swapping another property changes the text colour, not the background |
| 3 | An "add button" control | Place the button line anywhere in the code and watch where it appears | Without the closing tag, the rest of the page falls inside the button |
| 4 | Radio buttons with actions | Attach an action to the button, then press the button in the page to see it | The button is pressed and nothing moves |
| 5 | A form that fills a template | Compose the card freely. At the end the code slides away and the card fills the screen | A missing part leaves its empty place visible in the card |

The card title is the only free typing in the project. It is limited to 40 characters, rendered as text, and never saved.

## Rules shared by every challenge

- Hint after 2 errors, "Pular" after 3.
- 100 points on the first try, 80 after one error, 60 after two or more. A skipped challenge gives 0 and can be replayed. The best result is kept. Maximum: 2500.
- The 55-minute clock starts when the first challenge opens, survives a reload, and stays at 00:00 without blocking anything.
- Monitor mode (delivery 3) opens by holding the cas@viva name for 3 seconds. It is discreet, not secure: a static file cannot keep a secret.

## Known constraints

- Tailwind 4 officially supports Chrome 111, Safari 16.4 and Firefox 128 onwards. Windows 7 stops at Chrome 109. All colours are therefore plain hex, with no opacity modifiers that compile to `color-mix()`, so the page still renders there.
