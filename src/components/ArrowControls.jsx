import Button from "./Button.jsx";

function ArrowControls({
  disabled = false,
  label = "Arrow key controls",
  onAdjustTime,
  onMoveSelection,
}) {
  return (
    <fieldset className="stopwatch__arrow-controls">
      <legend className="stopwatch__visually-hidden">{label}</legend>
      <Button
        aria-label="Add 1 to the selected unit (Up Arrow)"
        className="stopwatch__arrow-button stopwatch__arrow-button--up"
        disabled={disabled}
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
        disabled={disabled}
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
    </fieldset>
  );
}

export default ArrowControls;
