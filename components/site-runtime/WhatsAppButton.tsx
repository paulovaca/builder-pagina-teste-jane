'use client';

import React from 'react';

import {
  WhatsAppButtonBlock,
  type WhatsAppButtonBlockProps,
} from '@/components/site-blocks/WhatsAppButtonBlock';
import { useTracking } from '@/lib/tracking/useTracking';

export type WhatsAppButtonRuntimeProps = WhatsAppButtonBlockProps;

export function WhatsAppButtonRuntime(props: WhatsAppButtonRuntimeProps) {
  const { trackEvent } = useTracking();

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (props.tracking?.enabled) {
      trackEvent(props.tracking, {
        params: {
          ...(props.tracking.event.params ?? {}),
          phone: props.phoneNumber,
          presetMessage: props.presetMessage,
        },
      });
    }

    const href = (event.currentTarget.getAttribute('href') || '').trim();
    if (!href || href === '#') {
      event.preventDefault();
    }
  };

  return <WhatsAppButtonBlock {...props} onClick={handleClick} />;
}
