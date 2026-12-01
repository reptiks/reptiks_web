import Button from "./Button.jsx";

function ArrowControls({
  disabled = false,
  label = "Arrow key controls",
  onAdjustTime,
  onMoveSelection,
}) {
  return (
    <div
      aria-label={label}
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
        disabled={disabled}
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
        disabled={disabled}
        onClick={() => onMoveSelection(1)}
      >
        →
      </Button>
    </div>
  );
}

export default ArrowControls;
