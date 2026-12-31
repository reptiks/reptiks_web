import { useEffect, useRef, useState } from "react";

const doNothing = () => {};

function getActiveTime(accumulatedTime, startedAt) {
  return startedAt === null
    ? accumulatedTime
    : accumulatedTime + performance.now() - startedAt;
}

function useIntervalFlash({
  alignmentTimeRef,
  alignmentToken,
  intervalMs,
  isRunning,
  onInterval = doNothing,
  resetToken,
}) {
  const [flashId, setFlashId] = useState(0);
  const accumulatedTimeRef = useRef(0);
  const startedAtRef = useRef(null);
  const nextIntervalAtRef = useRef(null);

  useEffect(() => {
    if (!isRunning) {
      return undefined;
    }

    startedAtRef.current = performance.now();
    return () => {
      if (startedAtRef.current !== null) {
        accumulatedTimeRef.current = getActiveTime(
          accumulatedTimeRef.current,
          startedAtRef.current,
        );
        startedAtRef.current = null;
      }
    };
  }, [isRunning]);

  useEffect(() => {
    accumulatedTimeRef.current = 0;
    startedAtRef.current = null;
    nextIntervalAtRef.current = null;
  }, [resetToken]);

  useEffect(() => {
    accumulatedTimeRef.current = alignmentTimeRef.current;
    startedAtRef.current = null;
  }, [alignmentTimeRef, alignmentToken]);

  useEffect(() => {
    if (intervalMs === null) {
      nextIntervalAtRef.current = null;
      return;
    }

    const activeTime = getActiveTime(
      accumulatedTimeRef.current,
      startedAtRef.current,
    );
    nextIntervalAtRef.current =
      (Math.floor(activeTime / intervalMs) + 1) * intervalMs;
  }, [alignmentToken, intervalMs, resetToken]);

  useEffect(() => {
    if (!isRunning || intervalMs === null) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      if (nextIntervalAtRef.current === null) {
        return;
      }

      const activeTime = getActiveTime(
        accumulatedTimeRef.current,
        startedAtRef.current,
      );
      if (activeTime < nextIntervalAtRef.current) {
        return;
      }

      const elapsedIntervals =
        Math.floor(
          (activeTime - nextIntervalAtRef.current) / intervalMs,
        ) + 1;
      nextIntervalAtRef.current += elapsedIntervals * intervalMs;
      setFlashId((current) => current + 1);
      onInterval();
    }, 50);

    return () => window.clearInterval(intervalId);
  }, [intervalMs, isRunning, onInterval]);

  return flashId;
}

export default useIntervalFlash;
