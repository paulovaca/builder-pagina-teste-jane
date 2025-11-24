'use client';

import React, { useEffect, useRef, useState } from 'react';

import {
  CountdownBlock,
  calculateDateTimeLeft,
  calculateDurationTimeLeft,
  buildStaticTimeLeft,
} from '@/components/site-blocks/CountdownBlock';
import type { CountdownBlockProps, CountdownTimeLeft } from '@/lib/site-renderer/types';
import { useTracking } from '@/lib/tracking/useTracking';

export type CountdownRuntimeProps = CountdownBlockProps;

export function CountdownRuntime(props: CountdownRuntimeProps) {
  const { trackEvent } = useTracking();
  const startTimeRef = useRef<number | null>(null);
  const [timeLeft, setTimeLeft] = useState<CountdownTimeLeft>(() =>
    buildStaticTimeLeft(props.countdownMode, props.durationSeconds),
  );
  const completionTrackedRef = useRef(false);

  useEffect(() => {
    if (props.countdownMode === 'duration') {
      startTimeRef.current = Date.now();
      setTimeLeft(calculateDurationTimeLeft(props.durationSeconds, startTimeRef.current));
    } else {
      setTimeLeft(calculateDateTimeLeft(props.targetDate));
    }
    completionTrackedRef.current = false;
  }, [props.targetDate, props.countdownMode, props.durationSeconds]);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setTimeLeft(() => {
        if (props.countdownMode === 'duration') {
          const startedAt = startTimeRef.current ?? Date.now();
          return calculateDurationTimeLeft(props.durationSeconds, startedAt);
        }

        return calculateDateTimeLeft(props.targetDate);
      });
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [props.targetDate, props.countdownMode, props.durationSeconds]);

  useEffect(() => {
    if (!timeLeft.isValidTarget || !timeLeft.isCompleted || completionTrackedRef.current) {
      return;
    }

    completionTrackedRef.current = true;

    trackEvent(props.tracking, {
      name: props.tracking?.event?.name || 'countdown_complete',
      params: {
        ...(props.tracking?.event.params ?? {}),
        targetDate: props.targetDate,
        mode: props.countdownMode,
        durationSeconds: props.durationSeconds,
        totalMs: timeLeft.totalMs,
      },
    });
  }, [
    props.countdownMode,
    props.durationSeconds,
    props.targetDate,
    props.tracking,
    timeLeft.isCompleted,
    timeLeft.isValidTarget,
    timeLeft.totalMs,
    trackEvent,
  ]);

  return <CountdownBlock {...props} timeLeft={timeLeft} />;
}
