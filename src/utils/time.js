export const TIME_UNIT_LENGTHS = {
  hours: 3_600_000,
  minutes: 60_000,
  seconds: 1_000,
};

export function getTimeParts(milliseconds, showHours) {
  const totalSeconds = Math.floor(milliseconds / TIME_UNIT_LENGTHS.seconds);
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

export function formatTimeParts(parts) {
  return parts
    .map(({ value }) => String(value).padStart(2, "0"))
    .join(":");
}

export function formatTime(milliseconds, showHours) {
  return formatTimeParts(getTimeParts(milliseconds, showHours));
}
