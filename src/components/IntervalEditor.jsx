import { useCallback, useEffect, useRef, useState } from "react";
import ArrowControls from "./ArrowControls.jsx";
import TimeDisplay from "./TimeDisplay.jsx";
import { TIME_UNIT_LENGTHS } from "../utils/time.js";

const MAX_INTERVAL_MS =
  99 * TIME_UNIT_LENGTHS.minutes + 59 * TIME_UNIT_LENGTHS.seconds;

function IntervalEditor({ id, initialValue, onCancel, onConfirm }) {
  const [draft, setDraft] = useState(initialValue ?? 0);
  const [selectedUnit, setSelectedUnit] = useState("seconds");
  const [isSelectionActive, setIsSelectionActive] = useState(false);
  const editorRef = useRef(null);

  useEffect(() => {
    editorRef.current?.focus();
  }, []);

  const moveSelection = useCallback((direction) => {
    const units = ["minutes", "seconds"];
    setIsSelectionActive(true);
    setSelectedUnit((current) => {
      const currentIndex = units.indexOf(current);
      const nextIndex = Math.max(
        0,
        Math.min(units.length - 1, currentIndex + direction),
      );
      return units[nextIndex];
    });
  }, []);

  const adjustTime = useCallback(
    (direction) => {
      setIsSelectionActive(true);
      setDraft((current) =>
        Math.min(
          MAX_INTERVAL_MS,
          Math.max(
            0,
            current + direction * TIME_UNIT_LENGTHS[selectedUnit],
          ),
        ),
      );
    },
    [selectedUnit],
  );

  const enterDigit = useCallback(
    (digit) => {
      setIsSelectionActive(true);
      setDraft((current) => {
        const selectedValue =
          selectedUnit === "minutes"
            ? Math.floor(current / TIME_UNIT_LENGTHS.minutes)
            : Math.floor(current / TIME_UNIT_LENGTHS.seconds) % 60;
        const shiftedValue = (selectedValue % 10) * 10 + digit;
        const adjustedTime =
          current +
          (shiftedValue - selectedValue) * TIME_UNIT_LENGTHS[selectedUnit];

        return Math.min(MAX_INTERVAL_MS, Math.max(0, adjustedTime));
      });
    },
    [selectedUnit],
  );

  function handleKeyDown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) {
      return;
    }

    if (/^\d$/.test(event.key) && !event.repeat) {
      event.preventDefault();
      event.stopPropagation();
      enterDigit(Number(event.key));
    } else if (event.key === "ArrowLeft" && !event.repeat) {
      event.preventDefault();
      event.stopPropagation();
      moveSelection(-1);
    } else if (event.key === "ArrowRight" && !event.repeat) {
      event.preventDefault();
      event.stopPropagation();
      moveSelection(1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      event.stopPropagation();
      adjustTime(1);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      event.stopPropagation();
      adjustTime(-1);
    } else if (event.key === "Enter") {
      event.preventDefault();
      event.stopPropagation();
      onConfirm(draft);
    } else if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      onCancel();
    } else if (event.code === "Space") {
      event.preventDefault();
      event.stopPropagation();
    }
  }

  return (
    <aside
      aria-labelledby="interval-editor-title"
      className="stopwatch__interval-editor"
      id={id}
      onKeyDown={handleKeyDown}
      ref={editorRef}
      tabIndex={-1}
    >
      <h2 id="interval-editor-title">Set interval</h2>
      <TimeDisplay
        isSelectionActive={isSelectionActive}
        milliseconds={draft}
        selectedUnit={selectedUnit}
        showHours={false}
        timeDescription="Interval"
      />
      <ArrowControls
        label="Interval adjustment controls"
        onAdjustTime={adjustTime}
        onMoveSelection={moveSelection}
      />
      <p>Enter to save · Esc to cancel</p>
    </aside>
  );
}

export default IntervalEditor;
