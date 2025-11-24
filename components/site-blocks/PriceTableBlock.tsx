import React from 'react';

import type { PriceTableBlockProps } from '@/lib/site-renderer/types';

import { borderValueToCss, colorValueToCss, spacingValueToCss } from './utils';

const CARD_SHADOW_MAP: Record<PriceTableBlockProps['cardShadow'], string> = {
  none: 'none',
  soft: 'var(--shadow-sm)',
  medium: 'var(--shadow-md)',
};

const CONTAINER_SHADOW_MAP: Record<PriceTableBlockProps['shadow'], string> = {
  none: 'none',
  soft: 'var(--shadow-sm)',
  medium: 'var(--shadow-md)',
};

const FONT_WEIGHT_MAP: Record<NonNullable<PriceTableBlockProps['titleFontWeight']>, number> = {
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

export function PriceTableBlock({
  title,
  subtitle,
  variant,
  alignment,
  columns,
  cardGap,
  contentGap,
  cardPadding,
  cardBackground,
  cardBorder,
  cardBorderRadius,
  cardShadow,
  highlightBackground,
  highlightTextColor,
  badgeBackground,
  badgeTextColor,
  titleColor,
  subtitleColor,
  nameColor,
  descriptionColor,
  priceColor,
  periodColor,
  featureColor,
  ctaBackground,
  ctaTextColor,
  ctaHoverBackground,
  ctaBorderRadius,
  titleFontFamily,
  titleFontWeight,
  titleSize,
  titleLineHeight,
  titleLetterSpacing,
  titleTransform,
  subtitleFontFamily,
  subtitleFontWeight,
  subtitleSize,
  subtitleLineHeight,
  subtitleLetterSpacing,
  subtitleTransform,
  nameFontFamily,
  nameFontWeight,
  nameSize,
  nameLineHeight,
  nameLetterSpacing,
  nameTransform,
  descriptionFontFamily,
  descriptionFontWeight,
  descriptionSize,
  descriptionLineHeight,
  descriptionLetterSpacing,
  descriptionTransform,
  priceFontFamily,
  priceFontWeight,
  priceSize,
  priceLineHeight,
  priceLetterSpacing,
  priceTransform,
  periodFontFamily,
  periodFontWeight,
  periodSize,
  periodLineHeight,
  periodLetterSpacing,
  periodTransform,
  featureFontFamily,
  featureFontWeight,
  featureSize,
  featureLineHeight,
  featureLetterSpacing,
  featureTransform,
  buttonFontFamily,
  buttonFontWeight,
  buttonSize,
  buttonLineHeight,
  buttonLetterSpacing,
  buttonTransform,
  plans,
  background,
  border,
  borderRadius,
  shadow,
  padding,
  margin,
  width,
  height,
  visibleOn,
  innerRef,
  wrapperProps,
  id,
  className,
}: PriceTableBlockProps) {
  const resolvedColumns = clamp(columns, 1, 4, 3);
  const isGrid = variant === 'grid';
  const resolvedPlans = Array.isArray(plans) && plans.length > 0 ? plans : [];

  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: `${Math.max(8, contentGap)}px`,
    padding: spacingValueToCss(padding),
    margin: spacingValueToCss(margin),
    background: colorValueToCss(background),
    border: borderValueToCss(border),
    borderRadius,
    boxShadow: CONTAINER_SHADOW_MAP[shadow],
    width: width || '100%',
    boxSizing: 'border-box',
    minHeight: '80px',
    ...(wrapperProps?.style ?? {}),
  };

  if (height && height !== 'auto') {
    containerStyle.height = height;
    containerStyle.minHeight = height;
  }

  const headerStyle: React.CSSProperties = {
    textAlign: alignment,
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  };

  const titleStyle: React.CSSProperties = {
    margin: 0,
    color: colorValueToCss(titleColor),
    fontFamily: normalizeFont(titleFontFamily),
    fontWeight: FONT_WEIGHT_MAP[titleFontWeight] ?? 700,
    fontSize: `${clamp(titleSize, 16, 48, 24)}px`,
    lineHeight: clamp(titleLineHeight, 1, 2, 1.3).toString(),
    letterSpacing: `${Number.isFinite(titleLetterSpacing) ? titleLetterSpacing : 0}px`,
    textTransform: titleTransform ?? 'none',
  };

  const subtitleStyle: React.CSSProperties = {
    margin: 0,
    color: colorValueToCss(subtitleColor),
    fontFamily: normalizeFont(subtitleFontFamily),
    fontWeight: FONT_WEIGHT_MAP[subtitleFontWeight] ?? 500,
    fontSize: `${clamp(subtitleSize, 12, 28, 16)}px`,
    lineHeight: clamp(subtitleLineHeight, 1, 2, 1.5).toString(),
    letterSpacing: `${Number.isFinite(subtitleLetterSpacing) ? subtitleLetterSpacing : 0}px`,
    textTransform: subtitleTransform ?? 'none',
  };

  const plansWrapperStyle: React.CSSProperties = isGrid
    ? {
        display: 'grid',
        gridTemplateColumns: `repeat(${resolvedColumns}, minmax(0, 1fr))`,
        gap: `${Math.max(8, cardGap)}px`,
      }
    : {
        display: 'flex',
        flexDirection: 'column',
        gap: `${Math.max(8, cardGap)}px`,
      };

  const baseCardStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: `${Math.max(6, contentGap)}px`,
    padding: spacingValueToCss(cardPadding),
    background: colorValueToCss(cardBackground),
    border: borderValueToCss(cardBorder),
    borderRadius: cardBorderRadius,
    boxShadow: CARD_SHADOW_MAP[cardShadow],
    boxSizing: 'border-box',
    height: '100%',
  };

  const highlightedCardStyle: React.CSSProperties = {
    background: colorValueToCss(highlightBackground),
    border: `1px solid ${colorValueToCss(highlightTextColor)}`,
  };

  const badgeStyle: React.CSSProperties = {
    alignSelf: 'flex-start',
    padding: '6px 10px',
    borderRadius: '999px',
    background: colorValueToCss(badgeBackground),
    color: colorValueToCss(badgeTextColor),
    fontFamily: normalizeFont(nameFontFamily),
    fontWeight: FONT_WEIGHT_MAP[nameFontWeight] ?? 600,
    fontSize: '12px',
    lineHeight: '1.2',
  };

  const planNameStyle: React.CSSProperties = {
    margin: 0,
    color: colorValueToCss(nameColor),
    fontFamily: normalizeFont(nameFontFamily),
    fontWeight: FONT_WEIGHT_MAP[nameFontWeight] ?? 600,
    fontSize: `${clamp(nameSize, 12, 28, 18)}px`,
    lineHeight: clamp(nameLineHeight, 1, 2, 1.3).toString(),
    letterSpacing: `${Number.isFinite(nameLetterSpacing) ? nameLetterSpacing : 0}px`,
    textTransform: nameTransform ?? 'none',
  };

  const planDescriptionStyle: React.CSSProperties = {
    margin: 0,
    color: colorValueToCss(descriptionColor),
    fontFamily: normalizeFont(descriptionFontFamily),
    fontWeight: FONT_WEIGHT_MAP[descriptionFontWeight] ?? 400,
    fontSize: `${clamp(descriptionSize, 12, 22, 14)}px`,
    lineHeight: clamp(descriptionLineHeight, 1, 2, 1.5).toString(),
    letterSpacing: `${Number.isFinite(descriptionLetterSpacing) ? descriptionLetterSpacing : 0}px`,
    textTransform: descriptionTransform ?? 'none',
  };

  const priceRowStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'baseline',
    gap: '8px',
  };

  const priceStyle: React.CSSProperties = {
    margin: 0,
    color: colorValueToCss(priceColor),
    fontFamily: normalizeFont(priceFontFamily),
    fontWeight: FONT_WEIGHT_MAP[priceFontWeight] ?? 700,
    fontSize: `${clamp(priceSize, 18, 64, 32)}px`,
    lineHeight: clamp(priceLineHeight, 1, 2, 1.2).toString(),
    letterSpacing: `${Number.isFinite(priceLetterSpacing) ? priceLetterSpacing : 0}px`,
    textTransform: priceTransform ?? 'none',
  };

  const periodStyle: React.CSSProperties = {
    margin: 0,
    color: colorValueToCss(periodColor),
    fontFamily: normalizeFont(periodFontFamily),
    fontWeight: FONT_WEIGHT_MAP[periodFontWeight] ?? 500,
    fontSize: `${clamp(periodSize, 10, 24, 14)}px`,
    lineHeight: clamp(periodLineHeight, 1, 2, 1.4).toString(),
    letterSpacing: `${Number.isFinite(periodLetterSpacing) ? periodLetterSpacing : 0}px`,
    textTransform: periodTransform ?? 'none',
  };

  const featureListStyle: React.CSSProperties = {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  };

  const featureStyle: React.CSSProperties = {
    margin: 0,
    color: colorValueToCss(featureColor),
    fontFamily: normalizeFont(featureFontFamily),
    fontWeight: FONT_WEIGHT_MAP[featureFontWeight] ?? 500,
    fontSize: `${clamp(featureSize, 10, 20, 14)}px`,
    lineHeight: clamp(featureLineHeight, 1, 2, 1.4).toString(),
    letterSpacing: `${Number.isFinite(featureLetterSpacing) ? featureLetterSpacing : 0}px`,
    textTransform: featureTransform ?? 'none',
  };

  const ctaStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    textDecoration: 'none',
    padding: '12px 16px',
    borderRadius: ctaBorderRadius,
    background: colorValueToCss(ctaBackground),
    color: colorValueToCss(ctaTextColor),
    fontFamily: normalizeFont(buttonFontFamily),
    fontWeight: FONT_WEIGHT_MAP[buttonFontWeight] ?? 600,
    fontSize: `${clamp(buttonSize, 12, 22, 15)}px`,
    lineHeight: buttonLineHeight.toString(),
    letterSpacing: `${Number.isFinite(buttonLetterSpacing) ? buttonLetterSpacing : 0}px`,
    textTransform: buttonTransform ?? 'none',
    textAlign: 'center',
    border: 'none',
    cursor: 'pointer',
    transition: 'background 0.2s ease, transform 0.2s ease',
  };

  const combinedClassName =
    [wrapperProps?.className, className?.trim()].filter(Boolean).join(' ') || undefined;
  const sanitizedId = (id || wrapperProps?.id)?.trim() || undefined;
  const visibility = visibleOn ?? { desktop: true, tablet: true, mobile: true };

  return (
    <div
      ref={innerRef}
      data-block-type="price-table"
      data-visible-desktop={visibility.desktop ? 'true' : 'false'}
      data-visible-tablet={visibility.tablet ? 'true' : 'false'}
      data-visible-mobile={visibility.mobile ? 'true' : 'false'}
      style={containerStyle}
      id={sanitizedId}
      className={combinedClassName}
      {...wrapperProps}
    >
      {(title || subtitle) && (
        <div style={headerStyle}>
          {title ? <h3 style={titleStyle}>{title}</h3> : null}
          {subtitle ? <p style={subtitleStyle}>{subtitle}</p> : null}
        </div>
      )}

      <div style={plansWrapperStyle}>
        {resolvedPlans.map((plan) => {
          const cardStyle = plan.highlighted
            ? {
                ...baseCardStyle,
                ...highlightedCardStyle,
                color: colorValueToCss(highlightTextColor),
              }
            : baseCardStyle;

          return (
            <div key={plan.id} style={cardStyle} data-plan-id={plan.id}>
              {plan.badge ? <span style={badgeStyle}>{plan.badge}</span> : null}
              <div>
                <p style={planNameStyle}>{plan.name}</p>
                {plan.description ? <p style={planDescriptionStyle}>{plan.description}</p> : null}
              </div>

              <div style={priceRowStyle}>
                <p style={priceStyle}>{plan.price}</p>
                {plan.period ? <p style={periodStyle}>{plan.period}</p> : null}
              </div>

              {plan.features?.length ? (
                <ul style={featureListStyle}>
                  {plan.features.map((feature) => (
                    <li key={`${plan.id}-${feature}`} style={featureStyle}>
                      {feature}
                    </li>
                  ))}
                </ul>
              ) : null}

              {plan.ctaLabel ? (
                <a
                  href={plan.ctaHref || '#'}
                  target={plan.ctaOpenInNewTab ? '_blank' : undefined}
                  rel={plan.ctaOpenInNewTab ? 'noreferrer' : undefined}
                  style={ctaStyle}
                  onClick={plan.onClick}
                  onMouseEnter={(event) => {
                    event.currentTarget.style.background = colorValueToCss(ctaHoverBackground);
                  }}
                  onMouseLeave={(event) => {
                    event.currentTarget.style.background = colorValueToCss(ctaBackground);
                  }}
                  data-plan-cta
                >
                  {plan.ctaLabel}
                </a>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
