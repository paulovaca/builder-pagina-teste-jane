import * as LucideIcons from 'lucide-react';
import React from 'react';

import {
  borderValueToCss,
  colorValueToCss,
  spacingValueToCss,
} from '@/components/site-blocks/utils';
import type {
  SocialButtonsBlockProps,
  SocialLinkItem,
  SocialPlatform,
  TextAlignOption,
  TextTransformOption,
  TextWeightOption,
} from '@/lib/site-renderer/types';

import styles from './social-buttons-block.module.css';

export type {
  SocialButtonsBlockProps,
  SocialLinkItem,
  SocialPlatform,
} from '@/lib/site-renderer/types';

const FONT_WEIGHT_MAP: Record<TextWeightOption, number> = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
};

const SHADOW_MAP: Record<SocialButtonsBlockProps['shadow'], string> = {
  none: 'none',
  soft: 'var(--shadow-sm)',
  medium: 'var(--shadow-md)',
};

const PLATFORM_LABELS: Record<SocialPlatform, string> = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  twitter: 'Twitter/X',
  linkedin: 'LinkedIn',
  youtube: 'YouTube',
  tiktok: 'TikTok',
  github: 'GitHub',
  custom: 'Custom',
};

const PLATFORM_COLORS: Record<SocialPlatform, string> = {
  facebook: '#1877F2',
  instagram: '#E1306C',
  twitter: '#1DA1F2',
  linkedin: '#0A66C2',
  youtube: '#FF0000',
  tiktok: '#000000',
  github: '#24292e',
  custom: 'var(--color-accent)',
};

const PLATFORM_ICONS: Partial<Record<SocialPlatform, keyof typeof LucideIcons>> = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  twitter: 'Twitter',
  linkedin: 'Linkedin',
  youtube: 'Youtube',
  tiktok: 'Music',
  github: 'Github',
};

const toPx = (value?: number) => `${Number.isFinite(value) ? value : 0}px`;

const resolveIcon = (platform: SocialPlatform) => {
  const iconName = PLATFORM_ICONS[platform] || 'Share2';
  const iconsMap = LucideIcons as unknown as Record<
    string,
    React.ComponentType<{ size?: number; color?: string }>
  >;
  return iconsMap[iconName];
};

const alignmentToJustify: Record<TextAlignOption, React.CSSProperties['justifyContent']> = {
  left: 'flex-start',
  center: 'center',
  right: 'flex-end',
  justify: 'flex-start',
};

const safeItems = (items?: SocialLinkItem[]) => items?.filter((item) => item.enabled) ?? [];

export function SocialButtonsBlock({
  items,
  variant,
  shape,
  colorMode,
  alignment,
  iconSize,
  gap,
  background,
  hoverBackground,
  monoColor,
  labelColor,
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
  onItemClick,
  id,
  className,
}: SocialButtonsBlockProps) {
  const {
    style: wrapperStyle,
    className: wrapperClassName,
    id: wrapperId,
    ...restWrapperProps
  } = wrapperProps ?? {};

  const containerStyle: React.CSSProperties = {
    width: width || '100%',
    height: height && height !== 'auto' ? height : 'auto',
    margin: spacingValueToCss(margin),
    padding: spacingValueToCss(padding),
    background: colorValueToCss(background),
    border: borderValueToCss(border),
    borderRadius,
    boxShadow: SHADOW_MAP[shadow],
    ...(wrapperStyle ?? {}),
  };

  const listStyle: React.CSSProperties = {
    gap: `${Math.max(0, gap)}px`,
    justifyContent: alignmentToJustify[alignment],
  };

  const labelStyle: React.CSSProperties = {
    color: colorValueToCss(labelColor),
    fontFamily: fontFamily || 'var(--font-family-sans)',
    fontWeight: FONT_WEIGHT_MAP[fontWeight],
    fontSize: `${Math.max(10, textSize)}px`,
    letterSpacing: toPx(letterSpacing),
    textTransform: textTransform ?? ('none' as TextTransformOption),
  };

  const visibleItems = safeItems(items);

  const visibility = visibleOn ?? { desktop: true, tablet: true, mobile: true };
  const combinedClassName =
    [styles.container, wrapperClassName, className?.trim()].filter(Boolean).join(' ') || undefined;
  const sanitizedId = (id || wrapperId)?.trim() || undefined;

  return (
    <div
      ref={innerRef}
      className={combinedClassName}
      style={containerStyle}
      data-block-type="social-buttons"
      data-visible-desktop={visibility.desktop ? 'true' : 'false'}
      data-visible-tablet={visibility.tablet ? 'true' : 'false'}
      data-visible-mobile={visibility.mobile ? 'true' : 'false'}
      id={sanitizedId}
      {...restWrapperProps}
    >
      <div className={styles.list} style={listStyle}>
        {visibleItems.map((item) => {
          const Icon = resolveIcon(item.platform) || LucideIcons.Share2;
          const platformColor = colorMode === 'brand' ? PLATFORM_COLORS[item.platform] : undefined;
          const resolvedIconColor =
            colorMode === 'brand' ? platformColor : colorValueToCss(monoColor);

          const buttonClassName = [
            styles.item,
            variant === 'icon' ? styles.iconOnly : styles.iconLabel,
            shape === 'rounded' ? styles.rounded : undefined,
            shape === 'circular' ? styles.circular : undefined,
            shape === 'square' ? styles.square : undefined,
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <a
              key={item.id}
              href={item.url || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClassName}
              style={{
                background: colorValueToCss(background),
                color: colorValueToCss(labelColor),
                padding: spacingValueToCss(padding),
                border: borderValueToCss(border),
                borderRadius,
                boxShadow: SHADOW_MAP[shadow],
              }}
              aria-label={item.label || PLATFORM_LABELS[item.platform] || 'Rede social'}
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
              onClick={(event) => {
                onItemClick?.(item, event);
              }}
            >
              <span className={styles.icon} aria-hidden>
                <Icon size={iconSize} color={resolvedIconColor} />
              </span>
              {variant === 'icon-label' ? <span style={labelStyle}>{item.label}</span> : null}
            </a>
          );
        })}
      </div>
    </div>
  );
}
