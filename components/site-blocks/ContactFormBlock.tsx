import React from 'react';

import {
  borderValueToCss,
  colorValueToCss,
  spacingValueToCss,
} from '@/components/site-blocks/utils';
import type {
  ContactFormBlockProps,
  ContactFormField,
  TextTransformOption,
  TextWeightOption,
} from '@/lib/site-renderer/types';

import styles from './contact-form-block.module.css';

export type {
  ContactFormBlockProps,
  ContactFormField,
  ContactFormFieldOption,
} from '@/lib/site-renderer/types';

const FONT_WEIGHT_MAP: Record<TextWeightOption, number> = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
};

const SHADOW_MAP: Record<ContactFormBlockProps['shadow'], string> = {
  none: 'none',
  soft: 'var(--shadow-sm)',
  medium: 'var(--shadow-md)',
};

const CONSENT_FIELD_NAME = 'contact_consent';

const toPx = (value?: number) => `${Number.isFinite(value) ? value : 0}px`;

const gridColumnsForLayout = (layout: ContactFormBlockProps['layout']) => {
  if (layout === 'two-column') {
    return 'repeat(auto-fit, minmax(260px, 1fr))';
  }

  return '1fr';
};

export function ContactFormBlock({
  title,
  description,
  layout,
  fields,
  buttonText,
  successMessage,
  errorMessage,
  requireConsent,
  consentLabel,
  fieldGap,
  width,
  height,
  padding,
  margin,
  background,
  border,
  borderRadius,
  shadow,
  alignment,
  titleColor,
  descriptionColor,
  labelColor,
  inputBackground,
  inputTextColor,
  inputBorder,
  inputBorderRadius,
  buttonBackground,
  buttonTextColor,
  buttonHoverBackground,
  titleFontFamily,
  titleFontWeight,
  titleSize,
  titleLineHeight,
  titleLetterSpacing,
  titleTransform,
  descriptionFontFamily,
  descriptionFontWeight,
  descriptionSize,
  descriptionLineHeight,
  descriptionLetterSpacing,
  descriptionTransform,
  labelFontFamily,
  labelFontWeight,
  labelSize,
  labelLineHeight,
  labelLetterSpacing,
  labelTransform,
  buttonFontFamily,
  buttonFontWeight,
  buttonSize,
  buttonLineHeight,
  buttonLetterSpacing,
  buttonTransform,
  status,
  disableSubmit,
  visibleOn,
  innerRef,
  wrapperProps,
  onSubmit,
  id,
  className,
}: ContactFormBlockProps) {
  const sanitizedStatus = status ?? { state: 'idle' as const };

  const {
    style: wrapperStyle,
    className: wrapperClassName,
    id: wrapperId,
    ...restWrapperProps
  } = wrapperProps ?? {};

  const containerStyle: React.CSSProperties = {
    width: width || '100%',
    height: height && height !== 'auto' ? height : 'auto',
    minHeight: height && height !== 'auto' ? height : undefined,
    padding: spacingValueToCss(padding),
    margin: spacingValueToCss(margin),
    background: colorValueToCss(background),
    border: borderValueToCss(border),
    borderRadius,
    boxShadow: SHADOW_MAP[shadow],
    textAlign: alignment,
    ...(wrapperStyle ?? {}),
  };

  const fieldsStyle: React.CSSProperties = {
    gridTemplateColumns: gridColumnsForLayout(layout),
    ['--contact-field-gap' as string]: `${Math.max(fieldGap ?? 0, 0)}px`,
  };

  const titleStyle: React.CSSProperties = {
    color: colorValueToCss(titleColor),
    fontFamily: titleFontFamily || 'var(--font-family-sans)',
    fontWeight: FONT_WEIGHT_MAP[titleFontWeight],
    fontSize: `${Math.max(12, titleSize)}px`,
    lineHeight: titleLineHeight,
    letterSpacing: toPx(titleLetterSpacing),
    textTransform: titleTransform ?? ('none' as TextTransformOption),
  };

  const descriptionStyle: React.CSSProperties = {
    color: colorValueToCss(descriptionColor),
    fontFamily: descriptionFontFamily || 'var(--font-family-sans)',
    fontWeight: FONT_WEIGHT_MAP[descriptionFontWeight],
    fontSize: `${Math.max(10, descriptionSize)}px`,
    lineHeight: descriptionLineHeight,
    letterSpacing: toPx(descriptionLetterSpacing),
    textTransform: descriptionTransform ?? ('none' as TextTransformOption),
  };

  const labelStyle: React.CSSProperties = {
    color: colorValueToCss(labelColor),
    fontFamily: labelFontFamily || 'var(--font-family-sans)',
    fontWeight: FONT_WEIGHT_MAP[labelFontWeight],
    fontSize: `${Math.max(10, labelSize)}px`,
    lineHeight: labelLineHeight,
    letterSpacing: toPx(labelLetterSpacing),
    textTransform: labelTransform ?? ('none' as TextTransformOption),
  };

  const inputStyle: React.CSSProperties = {
    background: colorValueToCss(inputBackground),
    border: borderValueToCss(inputBorder),
    borderRadius: inputBorderRadius,
    color: colorValueToCss(inputTextColor),
    fontFamily: labelFontFamily || 'var(--font-family-sans)',
    fontWeight: FONT_WEIGHT_MAP[labelFontWeight],
    fontSize: `${Math.max(12, labelSize)}px`,
    lineHeight: labelLineHeight,
  };

  const buttonStyle: React.CSSProperties = {
    background: colorValueToCss(buttonBackground),
    color: colorValueToCss(buttonTextColor),
    borderRadius,
    fontFamily: buttonFontFamily || 'var(--font-family-sans)',
    fontWeight: FONT_WEIGHT_MAP[buttonFontWeight],
    fontSize: `${Math.max(12, buttonSize)}px`,
    lineHeight: buttonLineHeight,
    letterSpacing: toPx(buttonLetterSpacing),
    textTransform: buttonTransform ?? ('none' as TextTransformOption),
    border: 'none',
    ['--contact-button-hover-bg' as string]: colorValueToCss(buttonHoverBackground),
  };

  const combinedClassName =
    [styles.container, wrapperClassName, className?.trim()].filter(Boolean).join(' ') || undefined;
  const sanitizedId = (id || wrapperId)?.trim() || undefined;
  const visibility = visibleOn ?? { desktop: true, tablet: true, mobile: true };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (disableSubmit) {
      return;
    }

    const formData = new FormData(event.currentTarget);
    const payload: Record<string, string> = {};

    fields.forEach((field) => {
      const value = formData.get(field.name);
      payload[field.name] = value != null ? String(value) : '';
    });

    if (requireConsent) {
      payload[CONSENT_FIELD_NAME] = formData.get(CONSENT_FIELD_NAME) ? 'true' : 'false';
    }

    onSubmit?.(payload, event);
  };

  const renderField = (field: ContactFormField) => {
    const sharedWrapperStyle: React.CSSProperties = {
      gridColumn:
        layout === 'two-column' && (field.type === 'textarea' || field.type === 'radio')
          ? '1 / -1'
          : undefined,
    };

    if (field.type === 'radio') {
      const options = (field.options ?? []).filter((option) => option.label?.trim());
      return (
        <div key={field.id} className={styles.field} style={sharedWrapperStyle}>
          <div className={styles.label} style={labelStyle}>
            <span className={styles.labelText}>{field.label}</span>
            {field.required ? <span className={styles.requiredDot}>*</span> : null}
          </div>

          {options.length > 0 ? (
            options.map((option, index) => (
              <label key={option.id} className={styles.checkboxRow} style={labelStyle}>
                <input
                  type="radio"
                  name={field.name}
                  value={option.value}
                  required={field.required && index === 0}
                  className={styles.radioInput}
                  style={{ ...inputStyle, width: 'auto', padding: 0, minHeight: 'auto' }}
                />
                <span>{option.label}</span>
              </label>
            ))
          ) : (
            <p className={styles.description} style={{ color: colorValueToCss(descriptionColor) }}>
              Adicione opções para esta pergunta.
            </p>
          )}
        </div>
      );
    }

    const fieldCommonProps = {
      id: field.id,
      name: field.name,
      placeholder: field.placeholder,
      required: field.required,
      className: field.type === 'textarea' ? styles.textarea : styles.input,
      style: inputStyle,
      'aria-required': field.required ? 'true' : undefined,
    } as const;

    if (field.type === 'textarea') {
      return (
        <div key={field.id} className={styles.field} style={sharedWrapperStyle}>
          <label className={styles.label} htmlFor={field.id} style={labelStyle}>
            <span className={styles.labelText}>{field.label}</span>
            {field.required ? <span className={styles.requiredDot}>*</span> : null}
          </label>
          <textarea {...fieldCommonProps} rows={4} />
        </div>
      );
    }

    const inputType = field.type === 'phone' ? 'tel' : field.type;

    return (
      <div key={field.id} className={styles.field} style={sharedWrapperStyle}>
        <label className={styles.label} htmlFor={field.id} style={labelStyle}>
          <span className={styles.labelText}>{field.label}</span>
          {field.required ? <span className={styles.requiredDot}>*</span> : null}
        </label>
        <input {...fieldCommonProps} type={inputType} />
      </div>
    );
  };

  const showSuccess = sanitizedStatus.state === 'success';
  const showError = sanitizedStatus.state === 'error';

  return (
    <div
      ref={innerRef}
      className={combinedClassName}
      style={containerStyle}
      data-block-type="contact-form"
      data-visible-desktop={visibility.desktop ? 'true' : 'false'}
      data-visible-tablet={visibility.tablet ? 'true' : 'false'}
      data-visible-mobile={visibility.mobile ? 'true' : 'false'}
      id={sanitizedId}
      {...restWrapperProps}
    >
      <div className={styles.header}>
        <h3 className={styles.title} style={titleStyle}>
          {title}
        </h3>
        {description ? (
          <p className={styles.description} style={descriptionStyle}>
            {description}
          </p>
        ) : null}
      </div>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.fields} style={fieldsStyle}>
          {fields.map(renderField)}

          {requireConsent ? (
            <label className={styles.checkboxRow} style={labelStyle}>
              <input
                type="checkbox"
                name={CONSENT_FIELD_NAME}
                className={styles.checkbox}
                style={inputStyle}
                aria-required="true"
              />
              <span>
                {consentLabel}
                <span className={styles.requiredDot} aria-hidden>
                  *
                </span>
              </span>
            </label>
          ) : null}
        </div>

        <div className={styles.buttonRow}>
          <button
            type="submit"
            className={styles.button}
            style={buttonStyle}
            disabled={disableSubmit || sanitizedStatus.state === 'submitting'}
            data-hover-bg={colorValueToCss(buttonHoverBackground)}
          >
            {sanitizedStatus.state === 'submitting' ? 'Enviando...' : buttonText}
          </button>
        </div>

        {showSuccess ? (
          <div className={`${styles.statusMessage} ${styles.statusSuccess}`} role="status">
            {sanitizedStatus.message || successMessage}
          </div>
        ) : null}

        {showError ? (
          <div className={`${styles.statusMessage} ${styles.statusError}`} role="alert">
            {sanitizedStatus.message || errorMessage}
          </div>
        ) : null}
      </form>
    </div>
  );
}
