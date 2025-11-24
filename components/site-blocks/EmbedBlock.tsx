import React from 'react';

import {
  borderValueToCss,
  colorValueToCss,
  spacingValueToCss,
} from '@/components/site-blocks/utils';
import type { EmbedBlockProps } from '@/lib/site-renderer/types';
export type { EmbedBlockProps } from '@/lib/site-renderer/types';

import styles from './embed-block.module.css';

const SHADOW_MAP: Record<EmbedBlockProps['shadow'], string> = {
  none: 'none',
  soft: 'var(--shadow-sm)',
  medium: 'var(--shadow-md)',
};

const buildSandboxValue = (allowScripts: boolean) => {
  const values = ['allow-same-origin', 'allow-forms', 'allow-popups'];

  if (allowScripts) {
    values.push('allow-scripts');
  }

  return values.join(' ');
};

export function EmbedBlock({
  htmlCode,
  title,
  width,
  height,
  padding,
  margin,
  background,
  border,
  borderRadius,
  shadow,
  allowScripts,
  disableInteractions,
  visibleOn,
  innerRef,
  wrapperProps,
  id,
  className,
}: EmbedBlockProps) {
  const trimmedCode = htmlCode?.trim() ?? '';
  const hasCode = trimmedCode.length > 0;
  const resolvedHeight = height?.trim() || '360px';
  const isAutoHeight = resolvedHeight === 'auto';
  const minHeight = isAutoHeight ? '240px' : resolvedHeight;

  const {
    style: wrapperStyle,
    className: wrapperClassName,
    id: wrapperId,
    ...restWrapperProps
  } = wrapperProps ?? {};

  const containerStyle: React.CSSProperties = {
    width: width || '100%',
    height: isAutoHeight ? 'auto' : resolvedHeight,
    minHeight,
    padding: spacingValueToCss(padding),
    margin: spacingValueToCss(margin),
    background: colorValueToCss(background),
    border: borderValueToCss(border),
    borderRadius,
    boxShadow: SHADOW_MAP[shadow],
    ...(wrapperStyle ?? {}),
  };

  const frameWrapperStyle: React.CSSProperties = {
    borderRadius,
    minHeight,
    height: isAutoHeight ? 'auto' : '100%',
  };

  const iframeStyle: React.CSSProperties = {
    borderRadius,
    minHeight,
    height: isAutoHeight ? '320px' : '100%',
    pointerEvents: disableInteractions ? 'none' : 'auto',
  };

  const combinedClassName =
    [styles.container, wrapperClassName, className?.trim()].filter(Boolean).join(' ') || undefined;
  const sanitizedId = (id || wrapperId)?.trim() || undefined;
  const visibility = visibleOn ?? { desktop: true, tablet: true, mobile: true };

  const sandboxValue = buildSandboxValue(Boolean(allowScripts));
  const frameTitle = title?.trim() || 'Conteúdo incorporado';

  return (
    <div
      ref={innerRef}
      className={combinedClassName}
      style={containerStyle}
      data-block-type="embed-html"
      data-visible-desktop={visibility.desktop ? 'true' : 'false'}
      data-visible-tablet={visibility.tablet ? 'true' : 'false'}
      data-visible-mobile={visibility.mobile ? 'true' : 'false'}
      id={sanitizedId}
      {...restWrapperProps}
    >
      <div className={styles.frameWrapper} style={frameWrapperStyle}>
        {hasCode ? (
          <iframe
            title={frameTitle}
            srcDoc={trimmedCode}
            className={styles.embedFrame}
            style={iframeStyle}
            loading="lazy"
            sandbox={sandboxValue}
            referrerPolicy="no-referrer"
            allowFullScreen
          />
        ) : (
          <div className={styles.emptyState}>
            <p className={styles.emptyTitle}>Cole o código HTML ou iframe</p>
            <p className={styles.emptyHint}>
              Aceita widgets, formulários, vídeos ou mapas de terceiros. Confirme que confia na
              fonte antes de publicar.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
