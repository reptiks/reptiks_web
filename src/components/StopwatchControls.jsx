import Button from "./Button.jsx";

function ActionControl({
  buttonLabel,
  description,
  label,
  onClick,
  pressed,
}) {
  return (
    <div className="stopwatch__control-item">
      <Button
        aria-label={label}
        aria-pressed={pressed}
        className="stopwatch__button"
        onClick={onClick}
      >
        <kbd className="stopwatch__key">{buttonLabel}</kbd>
      </Button>
      <span className="stopwatch__control-description">{description}</span>
    </div>
  );
}

function StopwatchControls({
  isRunning,
  mode,
  onAdjustTime,
  onMoveSelection,
  onReset,
  onToggleHours,
  onToggleMode,
  onToggleStopwatch,
  showHours,
}) {
  return (
    <div className="stopwatch__controls">
      <div
        aria-label="Arrow key controls"
        className="stopwatch__arrow-controls"
        role="group"
      >
        <Button
          aria-label="Add 1 to the selected unit (Up Arrow)"
          className="stopwatch__arrow-button stopwatch__arrow-button--up"
          onClick={() => onAdjustTime(1)}
        >
          ↑
        </Button>
        <Button
          aria-label="Select previous unit (Left Arrow)"
          className="stopwatch__arrow-button stopwatch__arrow-button--left"
          disabled={isRunning}
          onClick={() => onMoveSelection(-1)}
        >
          ←
        </Button>
        <Button
          aria-label="Subtract 1 from the selected unit (Down Arrow)"
          className="stopwatch__arrow-button stopwatch__arrow-button--down"
          onClick={() => onAdjustTime(-1)}
        >
          ↓
        </Button>
        <Button
          aria-label="Select next unit (Right Arrow)"
          className="stopwatch__arrow-button stopwatch__arrow-button--right"
          disabled={isRunning}
          onClick={() => onMoveSelection(1)}
        >
          →
        </Button>
      </div>
      <div className="stopwatch__control-list">
        <ActionControl
          buttonLabel="Space"
          description={isRunning ? "Pause" : "Start"}
          label={`${isRunning ? "Pause" : "Start"} ${mode}`}
          onClick={onToggleStopwatch}
        />

        <ActionControl
          buttonLabel="R"
          description="Reset"
          label={`Reset ${mode}`}
          onClick={onReset}
        />

        <ActionControl
          buttonLabel="H"
          description={showHours ? "Hours on" : "Hours off"}
          label={showHours ? "Hide hours" : "Show hours"}
          onClick={onToggleHours}
          pressed={showHours}
        />

        <ActionControl
          buttonLabel="S"
          description={mode === "timer" ? "Timer mode" : "Stopwatch mode"}
          label={`Switch to ${mode === "timer" ? "stopwatch" : "timer"} mode`}
          onClick={onToggleMode}
          pressed={mode === "timer"}
        />
      </div>
    </div>
  );
}

export default StopwatchControls;
