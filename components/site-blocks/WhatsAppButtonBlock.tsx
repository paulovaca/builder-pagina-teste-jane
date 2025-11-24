import { MessageCircle } from 'lucide-react';
import React from 'react';

import {
  borderValueToCss,
  colorValueToCss,
  spacingValueToCss,
} from '@/components/site-blocks/utils';
import type {
  WhatsAppButtonBlockProps,
  TextTransformOption,
  TextWeightOption,
} from '@/lib/site-renderer/types';

import styles from './whatsapp-button-block.module.css';

export type { WhatsAppButtonBlockProps } from '@/lib/site-renderer/types';

const FONT_WEIGHT_MAP: Record<TextWeightOption, number> = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
};

const SHADOW_MAP: Record<WhatsAppButtonBlockProps['shadow'], string> = {
  none: 'none',
  soft: 'var(--shadow-sm)',
  medium: 'var(--shadow-md)',
};

const sanitizePhone = (value?: string) => (value ? value.replace(/\D+/g, '') : '');

const buildHref = (phoneNumber?: string, presetMessage?: string) => {
  const phone = sanitizePhone(phoneNumber);
  if (!phone) return '#';
  const url = new URL(`https://wa.me/${phone}`);
  if (presetMessage?.trim()) {
    url.searchParams.set('text', presetMessage.trim());
  }
  return url.toString();
};

const toPx = (value?: number) => `${Number.isFinite(value) ? value : 0}px`;

export function WhatsAppButtonBlock({
  phoneNumber,
  presetMessage,
  buttonText,
  variant,
  position,
  floatingOffset,
  background,
  hoverBackground,
  textColor,
  iconColor,
  fontFamily,
  fontWeight,
  textSize,
  letterSpacing,
  textTransform,
  padding,
  margin,
  border,
  borderRadius,
  shadow,
  width,
  height,
  visibleOn,
  tracking,
  innerRef,
  wrapperProps,
  disableFloating,
  onClick,
  id,
  className,
}: WhatsAppButtonBlockProps) {
  const href = buildHref(phoneNumber, presetMessage);
  const isFloating = variant === 'floating' && !disableFloating;
  const isClickable = href !== '#';

  const {
    style: wrapperStyle,
    className: wrapperClassName,
    id: wrapperId,
    ...restWrapperProps
  } = wrapperProps ?? {};

  const containerStyle: React.CSSProperties = {
    width: width || 'auto',
    height: height && height !== 'auto' ? height : 'auto',
    margin: isFloating ? undefined : spacingValueToCss(margin),
    padding: isFloating ? undefined : spacingValueToCss(padding),
    ...(wrapperStyle ?? {}),
  };

  const buttonStyle: React.CSSProperties = {
    background: colorValueToCss(background),
    color: colorValueToCss(textColor),
    fontFamily: fontFamily || 'var(--font-family-sans)',
    fontWeight: FONT_WEIGHT_MAP[fontWeight],
    fontSize: `${Math.max(10, textSize)}px`,
    letterSpacing: toPx(letterSpacing),
    textTransform: textTransform ?? ('none' as TextTransformOption),
    padding: spacingValueToCss(padding),
    border: borderValueToCss(border),
    borderRadius,
    boxShadow: SHADOW_MAP[shadow],
    width: width || 'auto',
    height: height && height !== 'auto' ? height : 'auto',
  };

  const floatingStyle: React.CSSProperties = isFloating
    ? {
        position: 'fixed',
        bottom: `${Math.max(0, floatingOffset)}px`,
        right: position === 'bottom-right' ? `${Math.max(0, floatingOffset)}px` : undefined,
        left: position === 'bottom-left' ? `${Math.max(0, floatingOffset)}px` : undefined,
      }
    : {};

  const combinedClassName =
    [
      styles.container,
      isFloating ? styles.floating : undefined,
      isFloating && position === 'bottom-left' ? styles.floatingLeft : undefined,
      isFloating && position === 'bottom-right' ? styles.floatingRight : undefined,
      isFloating ? styles.floatingBottom : undefined,
      wrapperClassName,
      className?.trim(),
    ]
      .filter(Boolean)
      .join(' ') || undefined;

  const anchorClassName = [styles.button, tracking?.customClass?.trim()].filter(Boolean).join(' ');

  const sanitizedId = (id || wrapperId)?.trim() || undefined;
  const visibility = visibleOn ?? { desktop: true, tablet: true, mobile: true };

  return (
    <div
      ref={innerRef}
      className={combinedClassName}
      style={{ ...containerStyle, ...floatingStyle }}
      data-block-type="whatsapp-button"
      data-visible-desktop={visibility.desktop ? 'true' : 'false'}
      data-visible-tablet={visibility.tablet ? 'true' : 'false'}
      data-visible-mobile={visibility.mobile ? 'true' : 'false'}
      id={sanitizedId}
      {...restWrapperProps}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={anchorClassName}
        style={buttonStyle}
        aria-label={buttonText || 'Botão do WhatsApp'}
        id={tracking?.customId || undefined}
        data-tracking-event={tracking?.event.name || undefined}
        onMouseEnter={(event) => {
          const el = event.currentTarget;
          el.style.background = colorValueToCss(hoverBackground);
          el.style.filter = 'brightness(0.98)';
        }}
        onMouseLeave={(event) => {
          const el = event.currentTarget;
          el.style.background = colorValueToCss(background);
          el.style.filter = 'none';
        }}
        tabIndex={isClickable ? 0 : -1}
        onClick={onClick}
      >
        <span className={styles.icon} aria-hidden>
          <MessageCircle size={20} color={colorValueToCss(iconColor)} />
        </span>
        <span>{buttonText}</span>
      </a>
    </div>
  );
}
