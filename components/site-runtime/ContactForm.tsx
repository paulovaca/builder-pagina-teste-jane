'use client';

import React, { useCallback, useState } from 'react';

import {
  ContactFormBlock,
  type ContactFormBlockProps,
} from '@/components/site-blocks/ContactFormBlock';
import { useTracking } from '@/lib/tracking/useTracking';

export type ContactFormRuntimeProps = ContactFormBlockProps;

export function ContactFormRuntime(props: ContactFormRuntimeProps) {
  const { trackEvent } = useTracking();
  const [status, setStatus] = useState<ContactFormBlockProps['status']>(
    props.status ?? { state: 'idle' },
  );

  const handleSubmit = useCallback(
    async (data: Record<string, string>, event: React.FormEvent<HTMLFormElement>) => {
      if (status?.state === 'submitting') return;

      if (props.requireConsent && data.contact_consent !== 'true') {
        setStatus({ state: 'error', message: 'Aceite os termos para enviar.' });
        return;
      }

      setStatus({ state: 'submitting' });

      try {
        if (props.webhookUrl && props.webhookUrl.trim().length > 0) {
          const response = await fetch(props.webhookUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              source: 'contact-form',
              data,
            }),
          });

          if (!response.ok) {
            throw new Error(`Webhook error: ${response.status}`);
          }
        }

        if (props.tracking?.enabled) {
          const radioTags: Record<string, string> = {};
          const radioValues: Record<string, string> = {};

          props.fields
            ?.filter((field) => field.type === 'radio')
            .forEach((field) => {
              const selected = data[field.name];
              if (!selected) return;
              radioValues[field.name] = selected;
              const matchedOption = field.options?.find((option) => option.value === selected);
              if (matchedOption?.trackingTag) {
                radioTags[field.name] = matchedOption.trackingTag;
              }
            });

          trackEvent(props.tracking, {
            params: {
              ...(props.tracking.event.params ?? {}),
              fieldCount: props.fields?.length ?? 0,
              radioSelections: radioValues,
              radioTrackingTags: radioTags,
            },
          });
        }

        setStatus({ state: 'success', message: props.successMessage });
        event.currentTarget.reset();
      } catch (error) {
        console.error('Contact form submission failed', error);
        setStatus({ state: 'error', message: props.errorMessage });
      }
    },
    [
      props.fields,
      props.errorMessage,
      props.requireConsent,
      props.successMessage,
      props.tracking,
      props.webhookUrl,
      status?.state,
      trackEvent,
    ],
  );

  return (
    <ContactFormBlock {...props} status={status} onSubmit={handleSubmit} disableSubmit={false} />
  );
}
