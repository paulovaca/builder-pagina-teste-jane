import React from 'react';

import type { CountdownBlockProps, CountdownTimeLeft } from '@/lib/site-renderer/types';

import { borderValueToCss, colorValueToCss, spacingValueToCss } from './utils';

const CONTAINER_SHADOW_MAP: Record<CountdownBlockProps['shadow'], string> = {
  none: 'none',
  soft: 'var(--shadow-sm)',
  medium: 'var(--shadow-md)',
};

const SEGMENT_SHADOW_MAP: Record<CountdownBlockProps['segmentShadow'], string> = {
  none: 'none',
  soft: 'var(--shadow-sm)',
};

const NUMBER_WEIGHT_MAP: Record<CountdownBlockProps['numberFontWeight'], number> = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
};

const UNIT_WEIGHT_MAP: Record<CountdownBlockProps['unitFontWeight'], number> = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
};

const LABEL_WEIGHT_MAP: Record<CountdownBlockProps['labelFontWeight'], number> = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
};

const DEFAULT_TIME_LEFT: CountdownTimeLeft = {
  totalMs: 0,
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  isCompleted: false,
  isValidTarget: false,
};

const clamp = (value: number, min: number, max: number, fallback: number) => {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
};

const normalizeFont = (font?: string) => {
  const trimmed = (font || '').trim();
  return trimmed || 'var(--font-family-sans)';
};

const formatUnit = (value: number, minimumDigits: number = 2) => {
  const safeValue = Math.max(0, Math.floor(value));
  const digits = Math.max(minimumDigits, `${safeValue}`.length);
  return safeValue.toString().padStart(digits, '0');
};

export const calculateDateTimeLeft = (targetDate?: string): CountdownTimeLeft => {
  if (!targetDate) {
    return DEFAULT_TIME_LEFT;
  }

  const parsed = new Date(targetDate);
  const targetMs = parsed.getTime();

  if (Number.isNaN(targetMs)) {
    return DEFAULT_TIME_LEFT;
  }

  const now = Date.now();
  const diff = targetMs - now;
  const totalMs = diff > 0 ? diff : 0;

  const dayMs = 24 * 60 * 60 * 1000;
  const hourMs = 60 * 60 * 1000;
  const minuteMs = 60 * 1000;

  const days = Math.floor(totalMs / dayMs);
  const hours = Math.floor((totalMs % dayMs) / hourMs);
  const minutes = Math.floor((totalMs % hourMs) / minuteMs);
  const seconds = Math.floor((totalMs % minuteMs) / 1000);

  return {
    totalMs,
    days,
    hours,
    minutes,
    seconds,
    isCompleted: diff <= 0,
    isValidTarget: true,
  };
};

export const calculateDurationTimeLeft = (
  durationSeconds: number,
  startedAtMs: number,
): CountdownTimeLeft => {
  const safeDurationMs = Math.max(0, Number(durationSeconds) * 1000);
  const now = Date.now();
  const elapsed = Math.max(0, now - startedAtMs);
  const remainingMs = Math.max(0, safeDurationMs - elapsed);

  const totalSeconds = Math.floor(remainingMs / 1000);
  const days = Math.floor(totalSeconds / (24 * 3600));
  const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    totalMs: remainingMs,
    days,
    hours,
    minutes,
    seconds,
    isCompleted: remainingMs <= 0,
    isValidTarget: safeDurationMs > 0,
  };
};

const durationToStaticTimeLeft = (durationSeconds: number): CountdownTimeLeft => {
  const safeDurationMs = Math.max(0, Number(durationSeconds) * 1000);
  const totalSeconds = Math.floor(safeDurationMs / 1000);
  const days = Math.floor(totalSeconds / (24 * 3600));
  const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    totalMs: safeDurationMs,
    days,
    hours,
    minutes,
    seconds,
    isCompleted: safeDurationMs <= 0,
    isValidTarget: safeDurationMs > 0,
  };
};

export const buildStaticTimeLeft = (
  countdownMode: CountdownBlockProps['countdownMode'],
  durationSeconds: number,
): CountdownTimeLeft => {
  if (countdownMode === 'duration') {
    return durationToStaticTimeLeft(durationSeconds);
  }

  return {
    totalMs: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isCompleted: false,
    isValidTarget: true,
  };
};

export function CountdownBlock({
  countdownMode,
  targetDate,
  durationSeconds,
  label,
  completionText,
  invalidDateText,
  unitLayout,
  alignment,
  showUnitLabels,
  showCompletionText,
  showDays,
  unitLabels,
  gap,
  labelGap,
  segmentPadding,
  segmentBackground,
  segmentBorder,
  segmentBorderRadius,
  segmentShadow,
  numberColor,
  unitLabelColor,
  labelColor,
  numberFontFamily,
  numberFontWeight,
  numberSize,
  numberLineHeight,
  numberLetterSpacing,
  numberTransform,
  unitFontFamily,
  unitFontWeight,
  unitSize,
  unitLineHeight,
  unitLetterSpacing,
  unitTransform,
  labelFontFamily,
  labelFontWeight,
  labelSize,
  labelLineHeight,
  labelLetterSpacing,
  labelTransform,
  background,
  border,
  borderRadius,
  shadow,
  padding,
  margin,
  width,
  height,
  visibleOn,
  timeLeft,
  innerRef,
  wrapperProps,
  id,
  className,
}: CountdownBlockProps) {
  const resolvedTimeLeft = timeLeft ?? buildStaticTimeLeft(countdownMode, durationSeconds);
  const isInvalidTarget = !resolvedTimeLeft.isValidTarget;
  const isCompleted = resolvedTimeLeft.isCompleted;
  const resolvedGap = Math.max(0, gap);
  const resolvedLabelGap = Math.max(0, labelGap);

  const numberFont = normalizeFont(numberFontFamily);
  const unitFont = normalizeFont(unitFontFamily);
  const labelFont = normalizeFont(labelFontFamily);

  const resolvedNumberSize = clamp(numberSize, 12, 96, 32);
  const resolvedUnitSize = clamp(unitSize, 10, 28, 12);
  const resolvedLabelSize = clamp(labelSize, 10, 32, 16);
  const resolvedNumberLineHeight = clamp(numberLineHeight, 1, 2.2, 1.2);
  const resolvedUnitLineHeight = clamp(unitLineHeight, 1, 2.2, 1.4);
  const resolvedLabelLineHeight = clamp(labelLineHeight, 1, 2.2, 1.4);
  const resolvedNumberLetterSpacing = Number.isFinite(numberLetterSpacing)
    ? numberLetterSpacing
    : 0;
  const resolvedUnitLetterSpacing = Number.isFinite(unitLetterSpacing) ? unitLetterSpacing : 0;
  const resolvedLabelLetterSpacing = Number.isFinite(labelLetterSpacing) ? labelLetterSpacing : 0;

  const {
    style: wrapperStyle,
    className: wrapperClassName,
    id: wrapperId,
    ...restWrapperProps
  } = wrapperProps ?? {};

  const alignItems =
    alignment === 'center' ? 'center' : alignment === 'right' ? 'flex-end' : 'flex-start';

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: `${resolvedLabelGap}px`,
    padding: spacingValueToCss(padding),
    margin: spacingValueToCss(margin),
    background: colorValueToCss(background),
    border: borderValueToCss(border),
    borderRadius,
    boxShadow: CONTAINER_SHADOW_MAP[shadow],
    width: width || '100%',
    boxSizing: 'border-box',
    minHeight: '60px',
    alignItems,
    ...(wrapperStyle ?? {}),
  };

  if (height && height !== 'auto') {
    containerStyle.height = height;
    containerStyle.minHeight = height;
  }

  const units = [
    { key: 'days', value: resolvedTimeLeft.days, label: unitLabels.days },
    { key: 'hours', value: resolvedTimeLeft.hours, label: unitLabels.hours },
    { key: 'minutes', value: resolvedTimeLeft.minutes, label: unitLabels.minutes },
    { key: 'seconds', value: resolvedTimeLeft.seconds, label: unitLabels.seconds },
  ].filter((unit) => showDays || unit.key !== 'days');

  const unitsRowStyle: React.CSSProperties = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent:
      alignment === 'center' ? 'center' : alignment === 'right' ? 'flex-end' : 'flex-start',
    gap: `${resolvedGap}px`,
  };

  const segmentBaseStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: unitLayout === 'inline' ? 'row' : 'column',
    alignItems: unitLayout === 'inline' ? 'baseline' : 'center',
    justifyContent: 'center',
    gap: unitLayout === 'inline' ? '8px' : '4px',
    minWidth: unitLayout === 'inline' ? '120px' : '96px',
    padding: spacingValueToCss(segmentPadding),
    background: colorValueToCss(segmentBackground),
    border: borderValueToCss(segmentBorder),
    borderRadius: segmentBorderRadius,
    boxShadow: SEGMENT_SHADOW_MAP[segmentShadow],
    boxSizing: 'border-box',
  };

  const numberStyle: React.CSSProperties = {
    margin: 0,
    color: colorValueToCss(numberColor),
    fontFamily: numberFont,
    fontWeight: NUMBER_WEIGHT_MAP[numberFontWeight] ?? 600,
    fontSize: `${resolvedNumberSize}px`,
    lineHeight: resolvedNumberLineHeight.toString(),
    letterSpacing: `${resolvedNumberLetterSpacing}px`,
    textTransform: numberTransform ?? 'none',
    textAlign: alignment,
  };

  const unitLabelStyle: React.CSSProperties = {
    margin: 0,
    color: colorValueToCss(unitLabelColor),
    fontFamily: unitFont,
    fontWeight: UNIT_WEIGHT_MAP[unitFontWeight] ?? 500,
    fontSize: `${resolvedUnitSize}px`,
    lineHeight: resolvedUnitLineHeight.toString(),
    letterSpacing: `${resolvedUnitLetterSpacing}px`,
    textTransform: unitTransform ?? 'none',
    textAlign: alignment,
  };

  const labelStyle: React.CSSProperties = {
    margin: 0,
    color: colorValueToCss(labelColor),
    fontFamily: labelFont,
    fontWeight: LABEL_WEIGHT_MAP[labelFontWeight] ?? 600,
    fontSize: `${resolvedLabelSize}px`,
    lineHeight: resolvedLabelLineHeight.toString(),
    letterSpacing: `${resolvedLabelLetterSpacing}px`,
    textTransform: labelTransform ?? 'none',
    textAlign: alignment,
  };

  const infoTextStyle: React.CSSProperties = {
    margin: 0,
    color: colorValueToCss(labelColor),
    fontFamily: labelFont,
    fontWeight: LABEL_WEIGHT_MAP[labelFontWeight] ?? 500,
    fontSize: `${Math.max(12, resolvedUnitSize)}px`,
    lineHeight: '1.4',
    textAlign: alignment,
  };

  const combinedClassName =
    [wrapperClassName, className?.trim()].filter(Boolean).join(' ') || undefined;
  const sanitizedId = (id || wrapperId)?.trim() || undefined;
  const visibility = visibleOn ?? { desktop: true, tablet: true, mobile: true };

  return (
    <div
      ref={innerRef}
      data-block-type="countdown"
      data-visible-desktop={visibility.desktop ? 'true' : 'false'}
      data-visible-tablet={visibility.tablet ? 'true' : 'false'}
      data-visible-mobile={visibility.mobile ? 'true' : 'false'}
      data-countdown-target={targetDate}
      style={containerStyle}
      id={sanitizedId}
      className={combinedClassName}
      aria-live="polite"
      {...restWrapperProps}
    >
      {label ? <p style={labelStyle}>{label}</p> : null}

      <div style={unitsRowStyle}>
        {units.map((unit) => (
          <div key={unit.key} style={segmentBaseStyle}>
            <p style={numberStyle}>{formatUnit(unit.value)}</p>
            {showUnitLabels ? <p style={unitLabelStyle}>{unit.label}</p> : null}
          </div>
        ))}
      </div>

      {isInvalidTarget ? (
        <p style={infoTextStyle}>{invalidDateText}</p>
      ) : isCompleted && showCompletionText ? (
        <p style={infoTextStyle}>{completionText}</p>
      ) : null}
    </div>
  );
}
