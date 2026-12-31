import { useCallback, useEffect, useRef, useState } from "react";
import AppToolbar from "./components/AppToolbar.jsx";
import StopwatchControls from "./components/StopwatchControls.jsx";
import TimeDisplay from "./components/TimeDisplay.jsx";
import useIntervalFlash from "./hooks/useIntervalFlash.js";
import { TIME_UNIT_LENGTHS } from "./utils/time.js";
import {
  playIntervalSound,
  playTimerCompleteSound,
  prepareIntervalSound,
} from "./utils/sound.js";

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
  const [intervalMs, setIntervalMs] = useState(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isIntervalEditorOpen, setIsIntervalEditorOpen] = useState(false);
  const [resetToken, setResetToken] = useState(0);
  const [alignmentToken, setAlignmentToken] = useState(0);
  const [theme, setTheme] = useState(() =>
    window.matchMedia?.("(prefers-color-scheme: light)")?.matches
      ? "light"
      : "dark",
  );
  const timeRef = useRef(0);
  const startedAtRef = useRef(null);
  const intervalResumeRef = useRef(false);
  const intervalAlignmentTimeRef = useRef(0);
  const handleInterval = useCallback(() => {
    if (!isMuted) {
      playIntervalSound();
    }
  }, [isMuted]);
  const handleTimerComplete = useCallback(() => {
    if (!isMuted) {
      playTimerCompleteSound();
    }
  }, [isMuted]);
  const intervalFlashId = useIntervalFlash({
    alignmentTimeRef: intervalAlignmentTimeRef,
    alignmentToken,
    intervalMs,
    isRunning,
    onInterval: handleInterval,
    resetToken,
  });

  const startStopwatch = useCallback(() => {
    void prepareIntervalSound();
    startedAtRef.current = performance.now();
    setIsSelectionActive(false);
    setIsRunning(true);
  }, []);

  const pauseStopwatch = useCallback(() => {
    const currentTime = getCurrentTime(
      timeRef.current,
      startedAtRef.current,
      mode,
    );
    timeRef.current = currentTime;
    startedAtRef.current = null;
    setTime(currentTime);
    setIsRunning(false);
  }, [mode]);

  const toggleStopwatch = useCallback(() => {
    if (isRunning) {
      pauseStopwatch();
    } else {
      startStopwatch();
    }
  }, [isRunning, pauseStopwatch, startStopwatch]);

  const resetStopwatch = useCallback(() => {
    startedAtRef.current = null;
    timeRef.current = 0;
    intervalAlignmentTimeRef.current = 0;
    setTime(0);
    setIsRunning(false);
    setIsSelectionActive(false);
    setResetToken((current) => current + 1);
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
      pauseStopwatch();
    }

    setMode((current) => (current === "timer" ? "stopwatch" : "timer"));
  }, [pauseStopwatch]);

  const closeIntervalEditor = useCallback(() => {
    setIsIntervalEditorOpen(false);
    const shouldResume = intervalResumeRef.current;
    intervalResumeRef.current = false;
    if (shouldResume) {
      startStopwatch();
    }
  }, [startStopwatch]);

  const toggleIntervalEditor = useCallback(() => {
    if (isIntervalEditorOpen) {
      closeIntervalEditor();
      return;
    }

    intervalResumeRef.current = isRunning;
    if (isRunning) {
      pauseStopwatch();
    }
    setIsIntervalEditorOpen(true);
  }, [closeIntervalEditor, isIntervalEditorOpen, isRunning, pauseStopwatch]);

  const confirmInterval = useCallback((value) => {
    setIntervalMs(value > 0 ? value : null);
    closeIntervalEditor();
  }, [closeIntervalEditor]);

  const cancelInterval = closeIntervalEditor;

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((current) => !current);
  }, []);

  const adjustTime = useCallback(
    (direction) => {
      if (isRunning) {
        return;
      }

      const currentTime = getCurrentTime(
        timeRef.current,
        startedAtRef.current,
        mode,
      );
      const adjustedTime = Math.max(
        0,
        currentTime + direction * TIME_UNIT_LENGTHS[selectedUnit],
      );

      timeRef.current = adjustedTime;
      startedAtRef.current = null;
      setTime(adjustedTime);
      setIsRunning(false);
      setIsSelectionActive(true);
      if (mode === "stopwatch") {
        intervalAlignmentTimeRef.current = adjustedTime;
        setAlignmentToken((current) => current + 1);
      }
    },
    [isRunning, mode, selectedUnit],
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
        handleTimerComplete();
      }
    }, 20);

    return () => window.clearInterval(intervalId);
  }, [handleTimerComplete, isRunning, mode]);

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

      if (event.key.toLowerCase() === "i" && !event.repeat) {
        event.preventDefault();
        toggleIntervalEditor();
      } else if (event.key.toLowerCase() === "m" && !event.repeat) {
        event.preventDefault();
        toggleMute();
      } else if (isIntervalEditorOpen && event.key === "Escape") {
        event.preventDefault();
        cancelInterval();
      } else if (isIntervalEditorOpen) {
        return;
      } else if (event.code === "Space" && !event.repeat) {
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
    cancelInterval,
    isIntervalEditorOpen,
    toggleHours,
    toggleIntervalEditor,
    toggleMute,
    toggleMode,
    toggleStopwatch,
  ]);

  const timeDescription =
    mode === "timer" ? "Time remaining" : "Elapsed time";

  return (
    <div className={`app app--${theme}`}>
      <main className="stopwatch">
        <AppToolbar
          intervalMs={intervalMs}
          isIntervalEditorOpen={isIntervalEditorOpen}
          isMuted={isMuted}
          onCancelInterval={cancelInterval}
          onConfirmInterval={confirmInterval}
          onToggleIntervalEditor={toggleIntervalEditor}
          onToggleMute={toggleMute}
          onToggleTheme={toggleTheme}
          theme={theme}
        />
        <TimeDisplay
          isSelectionActive={isSelectionActive}
          milliseconds={time}
          selectedUnit={selectedUnit}
          showHours={showHours}
          timeDescription={timeDescription}
        />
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
        {intervalFlashId > 0 && (
          <div
            aria-hidden="true"
            className="stopwatch__interval-flash"
            key={intervalFlashId}
          />
        )}
      </main>
    </div>
  );
}

export default App;
