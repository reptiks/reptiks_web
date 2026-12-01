# Workout Stopwatch

A minimal React stopwatch and countdown timer.

## Run locally

```sh
npm install
npm run dev
```

Use **S** to switch modes, **Space** to start or pause, and **R** to reset.
Press **H** to show or hide hours. While paused, use **Left/Right** to select a
time unit and **Up/Down** to adjust it. In timer mode, the value counts down to
zero.

Choose **Set Interval - I** to configure a repeating interval with the arrow
keys or by typing digits into the selected unit, then press **Enter** to save.
Each digit shifts the selected two-digit unit left and appends the new digit.
Opening the editor pauses a running stopwatch or timer; saving or canceling
restores its previous running state. Alerts are aligned to multiples of the
interval from zero, and pause whenever the main timer is paused. Use the
top-right theme button to switch between dark and light mode.