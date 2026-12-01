import { useEffect, useRef } from "react";
import Button from "./Button.jsx";
import IntervalEditor from "./IntervalEditor.jsx";
import { formatTime } from "../utils/time.js";

function AppToolbar({
  intervalMs,
  isIntervalEditorOpen,
  onCancelInterval,
  onConfirmInterval,
  onToggleIntervalEditor,
  onToggleTheme,
  theme,
}) {
  const intervalButtonRef = useRef(null);
  const wasEditorOpenRef = useRef(false);

  useEffect(() => {
    if (wasEditorOpenRef.current && !isIntervalEditorOpen) {
      intervalButtonRef.current?.focus();
    }
    wasEditorOpenRef.current = isIntervalEditorOpen;
  }, [isIntervalEditorOpen]);

  return (
    <div className="stopwatch__topbar">
      <div className="stopwatch__interval-control">
        <Button
          aria-controls={
            isIntervalEditorOpen ? "stopwatch-interval-editor" : undefined
          }
          aria-expanded={isIntervalEditorOpen}
          className="stopwatch__topbar-button"
          onClick={onToggleIntervalEditor}
          ref={intervalButtonRef}
        >
          Set Interval - I
        </Button>
        {intervalMs !== null && (
          <span className="stopwatch__interval-summary">
            {formatTime(intervalMs, false)}
          </span>
        )}
        {isIntervalEditorOpen && (
          <IntervalEditor
            id="stopwatch-interval-editor"
            initialValue={intervalMs}
            onCancel={onCancelInterval}
            onConfirm={onConfirmInterval}
          />
        )}
      </div>
      <Button
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        aria-pressed={theme === "light"}
        className="stopwatch__topbar-button stopwatch__theme-button"
        onClick={onToggleTheme}
      >
        {theme === "dark" ? "☼" : "☾"}
      </Button>
    </div>
  );
}

export default AppToolbar;
