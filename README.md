# Reptiks Web

Reptiks Web is a focused workout stopwatch and countdown timer built with React and Vite. It provides large, easy-to-read time controls, keyboard-friendly interaction, repeating interval alerts, and dark and light themes.

## Features

- Stopwatch and countdown timer modes
- Optional hours display
- Unit selection and adjustment with arrow keys or buttons
- Repeating interval alerts
- Interval and timer-complete sounds with a mute control
- Dark and light themes
- Responsive, minimal interface
- Full keyboard support

## Screenshots

Add future screenshots to `screenshots/` and update the image paths below.

### Main Interface

<!-- ![Reptiks Web main interface](./screenshots/main-interface.png) -->

*Screenshot coming soon*

### Timer Mode

<!-- ![Reptiks Web timer mode](./screenshots/timer-mode.png) -->

*Screenshot coming soon*

### Interval Editor

<!-- ![Reptiks Web interval editor](./screenshots/interval-editor.png) -->

*Screenshot coming soon*

## Controls

| Control | Action |
| --- | --- |
| **Space** | Start or pause |
| **R** | Reset |
| **S** | Switch between stopwatch and timer modes |
| **H** | Show or hide hours |
| **I** | Open or close the interval editor |
| **Left / Right** | Select a time unit |
| **Up / Down** | Adjust the selected unit |

The main time can also be controlled with the on-screen arrow buttons. Time adjustment and unit selection are available while the stopwatch or timer is paused.

## Interval Alerts

Use **Set Interval - I** to configure a repeating interval between 00:00 and 99:59.

- Use the arrow keys or on-screen controls to select and adjust minutes or seconds.
- Type digits to update the selected unit; each digit shifts the existing two-digit value.
- Press **Enter** to save or **Esc** to cancel.
- Opening the editor pauses an active timer.
- Saving or canceling resumes the timer if it was running when the editor opened.
- Interval alerts flash the screen and stop when the main timer is paused.

Set the interval to `00:00` to disable interval alerts.

## Run Locally

Requirements:

- Node.js
- npm

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in a browser.

## Build

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```text
reptiks_web/
├── src/
│   ├── components/     # Interface and control components
│   ├── hooks/          # Interval alert behavior
│   ├── utils/          # Time formatting utilities
│   ├── App.jsx         # Application state and behavior
│   └── styles.css      # Layout and theme styles
├── index.html
├── package.json
└── vite.config.js
```

## Technology

- React 19
- Vite 7
- JavaScript
- CSS