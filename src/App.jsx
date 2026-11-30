import { useCallback, useEffect, useRef, useState } from "react";
import StopwatchControls from "./components/StopwatchControls.jsx";

const UNIT_LENGTHS = {
  hours: 3_600_000,
  minutes: 60_000,
  seconds: 1_000,
};

function getTimeParts(milliseconds, showHours) {
  const totalSeconds = Math.floor(milliseconds / 1_000);
  const hours = Math.floor(totalSeconds / 3_600);
  const minutes = showHours
    ? Math.floor((totalSeconds % 3_600) / 60)
    : Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return showHours
    ? [
        { name: "hours", value: hours },
        { name: "minutes", value: minutes },
        { name: "seconds", value: seconds },
      ]
    : [
        { name: "minutes", value: minutes },
        { name: "seconds", value: seconds },
      ];
}

function formatTimeParts(parts) {
  return parts
    .map(({ value }) => String(value).padStart(2, "0"))
    .join(":");
}

function getCurrentTime(baseTime, startedAt, mode) {
  if (startedAt === null) {
    return baseTime;
  }

  const timePassed = performance.now() - startedAt;
  return mode === "timer"
    ? Math.max(0, baseTime - timePassed)
    : baseTime + timePassed;
}

function App() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [showHours, setShowHours] = useState(false);
  const [mode, setMode] = useState("stopwatch");
  const [selectedUnit, setSelectedUnit] = useState("seconds");
  const [isSelectionActive, setIsSelectionActive] = useState(false);
  const timeRef = useRef(0);
  const startedAtRef = useRef(null);

  const toggleStopwatch = useCallback(() => {
    if (isRunning) {
      const currentTime = getCurrentTime(
        timeRef.current,
        startedAtRef.current,
        mode,
      );
      timeRef.current = currentTime;
      startedAtRef.current = null;
      setTime(currentTime);
      setIsRunning(false);
      return;
    }

    startedAtRef.current = performance.now();
    setIsSelectionActive(false);
    setIsRunning(true);
  }, [isRunning, mode]);

  const resetStopwatch = useCallback(() => {
    startedAtRef.current = null;
    timeRef.current = 0;
    setTime(0);
    setIsRunning(false);
    setIsSelectionActive(false);
  }, []);

  const toggleHours = useCallback(() => {
    setShowHours(!showHours);
    if (showHours && selectedUnit === "hours") {
      setSelectedUnit("minutes");
    }
  }, [selectedUnit, showHours]);

  const moveSelection = useCallback(
    (direction) => {
      if (isRunning) {
        return;
      }

      const units = showHours
        ? ["hours", "minutes", "seconds"]
        : ["minutes", "seconds"];

      setIsSelectionActive(true);
      setSelectedUnit((current) => {
        const currentIndex = units.indexOf(current);
        const nextIndex = Math.max(
          0,
          Math.min(units.length - 1, currentIndex + direction),
        );
        return units[nextIndex];
      });
    },
    [isRunning, showHours],
  );

  const toggleMode = useCallback(() => {
    if (startedAtRef.current !== null) {
      const currentTime = getCurrentTime(
        timeRef.current,
        startedAtRef.current,
        mode,
      );
      timeRef.current = currentTime;
      startedAtRef.current = null;
      setTime(currentTime);
      setIsRunning(false);
    }

    setMode((current) => (current === "timer" ? "stopwatch" : "timer"));
  }, [mode]);

  const adjustTime = useCallback(
    (direction) => {
      const currentTime = getCurrentTime(
        timeRef.current,
        startedAtRef.current,
        mode,
      );
      const adjustedTime = Math.max(
        0,
        currentTime + direction * UNIT_LENGTHS[selectedUnit],
      );

      timeRef.current = adjustedTime;
      startedAtRef.current = null;
      setTime(adjustedTime);
      setIsRunning(false);
      setIsSelectionActive(true);
    },
    [mode, selectedUnit],
  );

  useEffect(() => {
    if (!isRunning) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      if (startedAtRef.current === null) {
        return;
      }

      const currentTime = getCurrentTime(
        timeRef.current,
        startedAtRef.current,
        mode,
      );
      setTime(currentTime);

      if (mode === "timer" && currentTime === 0) {
        timeRef.current = 0;
        startedAtRef.current = null;
        setIsRunning(false);
      }
    }, 20);

    return () => window.clearInterval(intervalId);
  }, [isRunning, mode]);

  useEffect(() => {
    function handleKeyDown(event) {
      const target = event.target;
      const isEditing =
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.closest("input, textarea, select, [contenteditable='true']"));

      if (isEditing || event.altKey || event.ctrlKey || event.metaKey) {
        return;
      }

      if (event.code === "Space" && !event.repeat) {
        event.preventDefault();
        toggleStopwatch();
      } else if (event.key.toLowerCase() === "r" && !event.repeat) {
        event.preventDefault();
        resetStopwatch();
      } else if (event.key.toLowerCase() === "h" && !event.repeat) {
        event.preventDefault();
        toggleHours();
      } else if (event.key.toLowerCase() === "s" && !event.repeat) {
        event.preventDefault();
        toggleMode();
      } else if (event.key === "ArrowLeft" && !event.repeat) {
        event.preventDefault();
        moveSelection(-1);
      } else if (event.key === "ArrowRight" && !event.repeat) {
        event.preventDefault();
        moveSelection(1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        adjustTime(1);
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        adjustTime(-1);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    adjustTime,
    moveSelection,
    resetStopwatch,
    toggleHours,
    toggleMode,
    toggleStopwatch,
  ]);

  const timeParts = getTimeParts(time, showHours);
  const formattedTime = formatTimeParts(timeParts);
  const timeDescription =
    mode === "timer" ? "Time remaining" : "Elapsed time";

  return (
    <main className="stopwatch">
      <output
        className="stopwatch__time"
        aria-label={
          isSelectionActive
            ? `${timeDescription} ${formattedTime}. ${selectedUnit} selected.`
            : `${timeDescription} ${formattedTime}.`
        }
      >
        {timeParts.map(({ name, value }, index) => (
          <span className="stopwatch__part" key={name}>
            {index > 0 && (
              <span aria-hidden="true" className="stopwatch__separator">
                :
              </span>
            )}
            <span
              className={`stopwatch__unit${
                isSelectionActive && selectedUnit === name
                  ? " stopwatch__unit--selected"
                  : ""
              }`}
            >
              {String(value).padStart(2, "0")}
            </span>
          </span>
        ))}
      </output>
      <StopwatchControls
        isRunning={isRunning}
        mode={mode}
        onAdjustTime={adjustTime}
        onMoveSelection={moveSelection}
        onReset={resetStopwatch}
        onToggleHours={toggleHours}
        onToggleMode={toggleMode}
        onToggleStopwatch={toggleStopwatch}
        showHours={showHours}
      />
    </main>
  );
}

export default App;
