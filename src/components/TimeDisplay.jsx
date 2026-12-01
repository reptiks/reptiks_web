import { formatTimeParts, getTimeParts } from "../utils/time.js";

function TimeDisplay({
  isSelectionActive,
  milliseconds,
  selectedUnit,
  showHours,
  timeDescription,
}) {
  const parts = getTimeParts(milliseconds, showHours);
  const formattedTime = formatTimeParts(parts);

  return (
    <output
      aria-label={
        isSelectionActive
          ? `${timeDescription} ${formattedTime}. ${selectedUnit} selected.`
          : `${timeDescription} ${formattedTime}.`
      }
      className="stopwatch__time"
    >
      {parts.map(({ name, value }, index) => (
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
  );
}

export default TimeDisplay;
