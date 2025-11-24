import React from 'react';

import type { TestimonialBlockProps } from '@/lib/site-renderer/types';

import { borderValueToCss, colorValueToCss, spacingValueToCss } from './utils';

const SHADOW_MAP: Record<TestimonialBlockProps['shadow'], string> = {
  none: 'none',
  soft: 'var(--shadow-sm)',
  medium: 'var(--shadow-md)',
};

const FONT_WEIGHT_MAP: Record<NonNullable<TestimonialBlockProps['quoteFontWeight']>, number> = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
};

const clamp = (value: number, min: number, max: number, fallback: number) => {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
};

const normalizeFont = (font?: string) => {
  const trimmed = (font || '').trim();
  return trimmed || 'var(--font-family-sans)';
};

const STAR = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 2.75 14.97 8.6l6.28.91-4.54 4.42 1.07 6.25L12 17.77l-5.78 3.04 1.07-6.25-4.54-4.42 6.28-.91L12 2.75Z" />
  </svg>
);

export function TestimonialBlock({
  quote,
  authorName,
  authorRole,
  company,
  avatarUrl,
  avatarAlt,
  showAvatar,
  rating,
  showRating,
  layout,
  alignment,
  maxWidth,
  quoteColor,
  authorColor,
  metaColor,
  background,
  border,
  borderRadius,
  shadow,
  padding,
  margin,
  quoteFontFamily,
  quoteFontWeight,
  quoteSize,
  quoteLineHeight,
  quoteLetterSpacing,
  quoteTransform,
  authorFontFamily,
  authorFontWeight,
  authorSize,
  authorLineHeight,
  authorLetterSpacing,
  authorTransform,
  metaFontFamily,
  metaFontWeight,
  metaSize,
  metaLineHeight,
  metaLetterSpacing,
  metaTransform,
  ratingColor,
  accentColor,
  visibleOn,
  width,
  height,
  innerRef,
  wrapperProps,
  id,
  className,
}: TestimonialBlockProps) {
  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    padding: spacingValueToCss(padding),
    margin: spacingValueToCss(margin),
    background: colorValueToCss(background),
    border: borderValueToCss(border),
    borderRadius,
    boxShadow: SHADOW_MAP[shadow],
    width: width || '100%',
    maxWidth: maxWidth || '720px',
    boxSizing: 'border-box',
    alignItems: alignment === 'center' ? 'center' : 'flex-start',
    ...(wrapperProps?.style ?? {}),
  };

  if (height && height !== 'auto') {
    containerStyle.height = height;
    containerStyle.minHeight = height;
  }

  const quoteStyle: React.CSSProperties = {
    margin: 0,
    color: colorValueToCss(quoteColor),
    fontFamily: normalizeFont(quoteFontFamily),
    fontWeight: FONT_WEIGHT_MAP[quoteFontWeight] ?? 500,
    fontSize: `${clamp(quoteSize, 14, 32, 18)}px`,
    lineHeight: clamp(quoteLineHeight, 1, 2, 1.5).toString(),
    letterSpacing: `${Number.isFinite(quoteLetterSpacing) ? quoteLetterSpacing : 0}px`,
    textTransform: quoteTransform ?? 'none',
    textAlign: alignment,
  };

  const authorStyle: React.CSSProperties = {
    margin: 0,
    color: colorValueToCss(authorColor),
    fontFamily: normalizeFont(authorFontFamily),
    fontWeight: FONT_WEIGHT_MAP[authorFontWeight] ?? 600,
    fontSize: `${clamp(authorSize, 12, 24, 16)}px`,
    lineHeight: clamp(authorLineHeight, 1, 2, 1.3).toString(),
    letterSpacing: `${Number.isFinite(authorLetterSpacing) ? authorLetterSpacing : 0}px`,
    textTransform: authorTransform ?? 'none',
    textAlign: alignment,
  };

  const metaStyle: React.CSSProperties = {
    margin: 0,
    color: colorValueToCss(metaColor),
    fontFamily: normalizeFont(metaFontFamily),
    fontWeight: FONT_WEIGHT_MAP[metaFontWeight] ?? 500,
    fontSize: `${clamp(metaSize, 10, 20, 14)}px`,
    lineHeight: clamp(metaLineHeight, 1, 2, 1.4).toString(),
    letterSpacing: `${Number.isFinite(metaLetterSpacing) ? metaLetterSpacing : 0}px`,
    textTransform: metaTransform ?? 'none',
    textAlign: alignment,
  };

  const headerStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    width: '100%',
    justifyContent: alignment === 'center' ? 'center' : 'flex-start',
  };

  const avatarStyle: React.CSSProperties = {
    width: '56px',
    height: '56px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: `2px solid ${colorValueToCss(accentColor)}`,
  };

  const ratingStyle: React.CSSProperties = {
    display: 'flex',
    gap: '4px',
    color: colorValueToCss(ratingColor),
    justifyContent: alignment === 'center' ? 'center' : 'flex-start',
  };

  const combinedClassName =
    [wrapperProps?.className, className?.trim()].filter(Boolean).join(' ') || undefined;
  const sanitizedId = (id || wrapperProps?.id)?.trim() || undefined;
  const visibility = visibleOn ?? { desktop: true, tablet: true, mobile: true };

  const renderRating = () => {
    if (!showRating || !Number.isFinite(rating) || rating <= 0) return null;
    const stars = Math.max(1, Math.min(5, Math.round(rating)));
    return (
      <div style={ratingStyle} aria-label={`${stars} de 5`}>
        {Array.from({ length: stars }).map((_, index) => (
          <span key={index}>{STAR}</span>
        ))}
      </div>
    );
  };

  return (
    <div
      ref={innerRef}
      data-block-type="testimonial"
      data-visible-desktop={visibility.desktop ? 'true' : 'false'}
      data-visible-tablet={visibility.tablet ? 'true' : 'false'}
      data-visible-mobile={visibility.mobile ? 'true' : 'false'}
      style={containerStyle}
      id={sanitizedId}
      className={combinedClassName}
      {...wrapperProps}
    >
      {layout === 'quote' ? (
        <div
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: colorValueToCss(accentColor),
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-text-inverse)',
            fontSize: '28px',
            fontWeight: 700,
          }}
          aria-hidden
        >
          “
        </div>
      ) : null}

      <p style={quoteStyle}>{quote}</p>

      {renderRating()}

      <div style={headerStyle}>
        {showAvatar && avatarUrl ? (
          <img src={avatarUrl} alt={avatarAlt || authorName} style={avatarStyle} />
        ) : null}
        <div style={{ textAlign: alignment }}>
          <p style={authorStyle}>{authorName}</p>
          <p style={metaStyle}>{[authorRole, company].filter(Boolean).join(' · ')}</p>
        </div>
      </div>
    </div>
  );
}
