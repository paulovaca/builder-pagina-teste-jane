'use client';

import React from 'react';

import { PriceTableBlock } from '@/components/site-blocks/PriceTableBlock';
import type { PricePlan, PriceTableBlockProps } from '@/lib/site-renderer/types';
import { useTracking } from '@/lib/tracking/useTracking';

export type PriceTableRuntimeProps = PriceTableBlockProps;

export function PriceTableRuntime(props: PriceTableRuntimeProps) {
  const { trackEvent } = useTracking();

  const handleClick = (plan: PricePlan) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (props.tracking?.enabled) {
      trackEvent(props.tracking, {
        name: props.tracking.event.name || 'pricing_cta_click',
        params: {
          ...(props.tracking.event.params ?? {}),
          planId: plan.id,
          planName: plan.name,
          price: plan.price,
          period: plan.period,
        },
      });
    }

    if (!plan.ctaHref) {
      event.preventDefault();
    }
  };

  const enrichedPlans = (props.plans ?? []).map((plan) => ({
    ...plan,
    onClick: handleClick(plan),
  }));

  return <PriceTableBlock {...props} plans={enrichedPlans} wrapperProps={props.wrapperProps} />;
}
