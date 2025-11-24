'use client';

import React from 'react';

import {
  SocialButtonsBlock,
  type SocialButtonsBlockProps,
} from '@/components/site-blocks/SocialButtonsBlock';
import { useTracking } from '@/lib/tracking/useTracking';

export type SocialButtonsRuntimeProps = SocialButtonsBlockProps;

export function SocialButtonsRuntime(props: SocialButtonsRuntimeProps) {
  const { trackEvent } = useTracking();

  const handleClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    platform: string,
    url: string,
  ) => {
    if (props.tracking?.enabled) {
      trackEvent(props.tracking, {
        params: {
          ...(props.tracking.event.params ?? {}),
          platform,
          url,
        },
      });
    }

    const href = (event.currentTarget.getAttribute('href') || '').trim();
    if (!href || href === '#') {
      event.preventDefault();
    }
  };

  return (
    <SocialButtonsBlock
      {...props}
      onItemClick={(item, event) => handleClick(event, item.platform, item.url)}
    />
  );
}
