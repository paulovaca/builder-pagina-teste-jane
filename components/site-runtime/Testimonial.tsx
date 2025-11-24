'use client';

import React from 'react';

import { TestimonialBlock } from '@/components/site-blocks/TestimonialBlock';
import type { TestimonialBlockProps } from '@/lib/site-renderer/types';
import { useTracking } from '@/lib/tracking/useTracking';

export type TestimonialRuntimeProps = TestimonialBlockProps;

export function TestimonialRuntime(props: TestimonialRuntimeProps) {
  const { trackEvent } = useTracking();

  const handleView = React.useCallback(() => {
    if (!props.tracking?.enabled) return;
    trackEvent(props.tracking, {
      name: props.tracking.event.name || 'testimonial_view',
      params: {
        ...(props.tracking.event.params ?? {}),
        author: props.authorName,
        company: props.company,
      },
    });
  }, [props.authorName, props.company, props.tracking, trackEvent]);

  React.useEffect(() => {
    handleView();
  }, [handleView]);

  return <TestimonialBlock {...props} />;
}
