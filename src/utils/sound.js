let audioContext = null;

function getAudioContext() {
  if (audioContext !== null) {
    return audioContext;
  }

  const AudioContextClass =
    window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) {
    return null;
  }

  audioContext = new AudioContextClass();
  return audioContext;
}

function playTone(context, frequency, startTime, duration) {
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const stopTime = startTime + duration;

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequency, startTime);
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(0.18, startTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, stopTime);

  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(startTime);
  oscillator.stop(stopTime);
  oscillator.addEventListener("ended", () => {
    oscillator.disconnect();
    gain.disconnect();
  });
}

export async function prepareIntervalSound() {
  const context = getAudioContext();

  if (context?.state === "suspended") {
    await context.resume();
  }
}

export function playIntervalSound() {
  const context = getAudioContext();

  if (context?.state !== "running") {
    return;
  }

  playTone(context, 880, context.currentTime, 0.12);
}

export function playTimerCompleteSound() {
  const context = getAudioContext();

  if (context?.state !== "running") {
    return;
  }

  const noteDuration = 0.18;
  const noteSpacing = 0.22;
  const firstNoteTime = context.currentTime;

  [523.25, 659.25, 783.99].forEach((frequency, index) => {
    playTone(
      context,
      frequency,
      firstNoteTime + index * noteSpacing,
      noteDuration,
    );
  });
}
