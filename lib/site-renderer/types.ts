import type React from 'react';

export type GradientStop = {
  color: string;
  position: number; // 0-100
};

export type GradientValue = {
  type: 'linear' | 'radial';
  angle: number;
  stops: GradientStop[];
};

export type ColorValue = string | GradientValue;

export type SpacingValue = number | [number, number, number, number];

export type VisibilityConfig = {
  desktop: boolean;
  tablet: boolean;
  mobile: boolean;
};

export type BorderStyleOption = 'none' | 'solid' | 'dashed' | 'dotted' | 'double';

export type BorderValue = {
  width: number;
  style: BorderStyleOption;
  color: string;
};

export type HeadingSEOConfig = {
  level?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  text?: string;
};

export type ImageSEOConfig = {
  alt?: string;
  title?: string;
  caption?: string;
};

export type LinkSEOConfig = {
  href?: string;
  title?: string;
  rel?: 'nofollow' | 'noopener' | 'sponsored' | 'ugc' | '';
  openInNewTab?: boolean;
};

export type PageSEOConfig = {
  title: string;
  description: string;
  keywords?: string[];
  author?: string;
  ogImage?: string;
  canonicalUrl?: string;
  robots: {
    index: boolean;
    follow: boolean;
  };
  language?: string;
};

export type SectionSEOConfig = {
  headingLevel?: 'h1' | 'h2' | 'h3';
  ariaLabel?: string;
  landmark?: 'main' | 'section' | 'article' | 'aside';
};

export type SEOSettingsContext = 'page' | 'section' | 'image' | 'link' | 'heading';

export type SEOConfig =
  | PageSEOConfig
  | SectionSEOConfig
  | ImageSEOConfig
  | LinkSEOConfig
  | HeadingSEOConfig;

export type SerializedNode = {
  type?: {
    resolvedName?: string;
  };
  displayName?: string;
  isCanvas?: boolean;
  hidden?: boolean;
  props?: Record<string, unknown>;
  custom?: Record<string, unknown>;
  nodes?: string[];
  linkedNodes?: Record<string, string>;
  parent?: string | null;
};

export type SerializedNodesMap = Record<string, SerializedNode>;

export type IconAlignment = 'left' | 'center' | 'right';

export type IconShadow = 'none' | 'soft' | 'medium' | 'strong';

export interface IconBlockProps {
  iconName: string;
  iconSize: number;
  color: ColorValue;
  alignment: IconAlignment;
  background: ColorValue;
  border: BorderValue;
  borderRadius: number;
  shadow: IconShadow;
  margin: SpacingValue;
  padding: SpacingValue;
  width: string;
  height: string;
  visibleOn: VisibilityConfig;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  id?: string;
  className?: string;
}

export type IconCardIconPosition = 'top' | 'left';
export type IconCardShadow = 'none' | 'soft' | 'medium';

export interface IconCardBlockProps {
  iconName: string;
  iconSize: number;
  iconColor: ColorValue;
  iconPosition: IconCardIconPosition;
  contentGap: number;
  textGap: number;
  title: string;
  description: string;
  titleColor: ColorValue;
  descriptionColor: ColorValue;
  titleFontFamily: string;
  titleFontWeight: TextWeightOption;
  titleSize: number;
  titleLineHeight: number;
  titleLetterSpacing: number;
  titleTransform?: TextTransformOption;
  descriptionFontFamily: string;
  descriptionFontWeight: TextWeightOption;
  descriptionSize: number;
  descriptionLineHeight: number;
  descriptionLetterSpacing: number;
  descriptionTransform?: TextTransformOption;
  textAlign: TextAlignOption;
  padding: SpacingValue;
  margin: SpacingValue;
  background: ColorValue;
  border: BorderValue;
  borderRadius: number;
  shadow: IconCardShadow;
  width: string;
  height: string;
  visibleOn: VisibilityConfig;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  id?: string;
  className?: string;
}

export type CalloutTone = 'info' | 'success' | 'warning' | 'danger';
export type CalloutShadow = 'none' | 'soft';

export interface CalloutBlockProps {
  tone: CalloutTone;
  title: string;
  description: string;
  showIcon: boolean;
  iconName: string;
  iconColor: ColorValue;
  iconSize: number;
  background: ColorValue;
  titleColor: ColorValue;
  descriptionColor: ColorValue;
  textAlign: TextAlignOption;
  titleFontFamily: string;
  titleFontWeight: TextWeightOption;
  titleSize: number;
  titleLineHeight: number;
  titleLetterSpacing: number;
  titleTransform?: TextTransformOption;
  descriptionFontFamily: string;
  descriptionFontWeight: TextWeightOption;
  descriptionSize: number;
  descriptionLineHeight: number;
  descriptionLetterSpacing: number;
  descriptionTransform?: TextTransformOption;
  showAccent: boolean;
  accentColor: ColorValue;
  accentWidth: number;
  contentGap: number;
  textGap: number;
  padding: SpacingValue;
  margin: SpacingValue;
  border: BorderValue;
  borderRadius: number;
  shadow: CalloutShadow;
  width: string;
  height: string;
  visibleOn: VisibilityConfig;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  id?: string;
  className?: string;
}

export type StatAlignment = 'left' | 'center' | 'right';
export type StatShadow = 'none' | 'soft';

export interface StatBlockProps {
  value: string;
  suffix: string;
  label: string;
  numberColor: ColorValue;
  labelColor: ColorValue;
  numberFontFamily: string;
  numberFontWeight: TextWeightOption;
  numberSize: number;
  numberLineHeight: number;
  numberLetterSpacing: number;
  numberTransform?: TextTransformOption;
  labelFontFamily: string;
  labelFontWeight: TextWeightOption;
  labelSize: number;
  labelLineHeight: number;
  labelLetterSpacing: number;
  labelTransform?: TextTransformOption;
  gap: number;
  padding: SpacingValue;
  margin: SpacingValue;
  background: ColorValue;
  border: BorderValue;
  borderRadius: number;
  shadow: StatShadow;
  textAlign: StatAlignment;
  width: string;
  height: string;
  visibleOn: VisibilityConfig;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  id?: string;
  className?: string;
}

export type TimelineOrientation = 'vertical' | 'horizontal';
export type TimelineShadow = 'none' | 'soft';

export interface TimelineItem {
  id: string;
  title: string;
  description: string;
  date: string;
  iconName?: string;
}

export interface TimelineBlockProps {
  items: TimelineItem[];
  orientation: TimelineOrientation;
  showIcons: boolean;
  lineColor: ColorValue;
  markerColor: ColorValue;
  background: ColorValue;
  itemBackground: ColorValue;
  itemBorder: BorderValue;
  itemBorderRadius: number;
  itemPadding: SpacingValue;
  itemGap: number;
  contentGap: number;
  titleColor: ColorValue;
  descriptionColor: ColorValue;
  dateColor: ColorValue;
  titleFontFamily: string;
  titleFontWeight: TextWeightOption;
  titleSize: number;
  titleLineHeight: number;
  titleLetterSpacing: number;
  titleTransform?: TextTransformOption;
  descriptionFontFamily: string;
  descriptionFontWeight: TextWeightOption;
  descriptionSize: number;
  descriptionLineHeight: number;
  descriptionLetterSpacing: number;
  descriptionTransform?: TextTransformOption;
  dateFontFamily: string;
  dateFontWeight: TextWeightOption;
  dateSize: number;
  dateLineHeight: number;
  dateLetterSpacing: number;
  dateTransform?: TextTransformOption;
  shadow: TimelineShadow;
  padding: SpacingValue;
  margin: SpacingValue;
  width: string;
  height: string;
  visibleOn: VisibilityConfig;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  id?: string;
  className?: string;
}

export type SpacerOrientation = 'vertical' | 'horizontal';

export interface SpacerBlockProps {
  size: number;
  orientation: SpacerOrientation;
  showGuide: boolean;
  margin: SpacingValue;
  width: string;
  height: string;
  visibleOn: VisibilityConfig;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  id?: string;
  className?: string;
}

export type DividerAlignment = 'left' | 'center' | 'right';

export interface DividerBlockProps {
  thickness: number;
  lineStyle: BorderStyleOption;
  color: ColorValue;
  width: string;
  height: string;
  orientation: 'horizontal' | 'vertical';
  alignment: DividerAlignment;
  margin: SpacingValue;
  visibleOn: VisibilityConfig;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  id?: string;
  className?: string;
}

export type BadgeSize = 'sm' | 'md' | 'lg';
export type BadgeVariant = 'solid' | 'outline' | 'soft';

export interface BadgeBlockProps {
  text: string;
  variant: BadgeVariant;
  textSize: number;
  fontFamily: string;
  fontWeight: TextWeightOption;
  letterSpacing: number;
  textTransform?: TextTransformOption;
  background: ColorValue;
  textColor: ColorValue;
  borderRadius: number;
  padding?: SpacingValue;
  margin: SpacingValue;
  width: string;
  height: string;
  alignment: 'flex-start' | 'center' | 'flex-end';
  visibleOn: VisibilityConfig;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  id?: string;
  className?: string;
}

export type VideoShadow = 'none' | 'soft';
export type TextWeightOption = 'regular' | 'medium' | 'semibold' | 'bold';
export type TextAlignOption = 'left' | 'center' | 'right' | 'justify';
export type TextTransformOption = 'none' | 'uppercase' | 'lowercase' | 'capitalize';

export interface VideoBlockProps {
  url: string;
  title: string;
  poster?: string;
  width: string;
  height: string;
  playerHeight: string;
  playerAspectRatio: string;
  borderRadius: number;
  autoPlay: boolean;
  controls: boolean;
  loop: boolean;
  muted: boolean;
  showPlayIndicator: boolean;
  shadow: VideoShadow;
  background: ColorValue;
  tracking?: import('@/lib/tracking/types').TrackingConfig;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  onPlay?: () => void;
  onEnded?: () => void;
  margin: SpacingValue;
  padding: SpacingValue;
  border: BorderValue;
  visibleOn: VisibilityConfig;
  id?: string;
  className?: string;
  disablePlayerInteractions?: boolean;
}

export type GalleryHoverEffect = 'zoom' | 'darken' | 'lift' | 'none';
export type GalleryShadow = 'none' | 'soft' | 'medium';

export interface GalleryImageItem {
  id: string;
  src: string;
  alt?: string;
  caption?: string;
}

export interface GalleryBlockProps {
  images: GalleryImageItem[];
  columns: number;
  gap: number;
  borderRadius: number;
  hoverEffect: GalleryHoverEffect;
  openInModal: boolean;
  background: ColorValue;
  padding: SpacingValue;
  margin: SpacingValue;
  border: BorderValue;
  shadow: GalleryShadow;
  width: string;
  height: string;
  visibleOn: VisibilityConfig;
  tracking?: import('@/lib/tracking/types').TrackingConfig;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  onImageClick?: (image: GalleryImageItem, index: number) => void;
  id?: string;
  className?: string;
}

export type OverlayHorizontalAlign = 'flex-start' | 'center' | 'flex-end';
export type OverlayVerticalAlign = 'flex-start' | 'center' | 'flex-end';

export interface ImageOverlayBlockProps {
  imageSrc: string;
  imageAlt?: string;
  overlayColor: ColorValue;
  overlayOpacity: number;
  padding: SpacingValue;
  margin: SpacingValue;
  background: ColorValue;
  border: BorderValue;
  borderRadius: number;
  shadow: 'none' | 'soft' | 'medium';
  minHeight: string;
  width: string;
  height: string;
  contentMaxWidth: string;
  contentHorizontalAlign: OverlayHorizontalAlign;
  contentVerticalAlign: OverlayVerticalAlign;
  visibleOn: VisibilityConfig;
  children?: React.ReactNode;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  showEmptyState?: boolean;
  id?: string;
  className?: string;
}

export type MapTypeOption = 'roadmap' | 'satellite' | 'hybrid';
export type MapShadowOption = 'none' | 'soft' | 'medium';

export interface MapBlockProps {
  location: string;
  mapType: MapTypeOption;
  zoom: number;
  showControls: boolean;
  disableInteractions?: boolean;
  width: string;
  height: string;
  padding: SpacingValue;
  margin: SpacingValue;
  background: ColorValue;
  border: BorderValue;
  borderRadius: number;
  shadow: MapShadowOption;
  visibleOn: VisibilityConfig;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  id?: string;
  className?: string;
}

export type EmbedShadowOption = 'none' | 'soft' | 'medium';

export interface EmbedBlockProps {
  htmlCode: string;
  title?: string;
  width: string;
  height: string;
  padding: SpacingValue;
  margin: SpacingValue;
  background: ColorValue;
  border: BorderValue;
  borderRadius: number;
  shadow: EmbedShadowOption;
  allowScripts: boolean;
  disableInteractions?: boolean;
  visibleOn: VisibilityConfig;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  id?: string;
  className?: string;
}

export type ContactFormFieldType = 'text' | 'email' | 'phone' | 'textarea' | 'radio';

export interface ContactFormFieldOption {
  id: string;
  label: string;
  value: string;
  trackingTag?: string;
}

export interface ContactFormField {
  id: string;
  label: string;
  name: string;
  type: ContactFormFieldType;
  required: boolean;
  placeholder?: string;
  options?: ContactFormFieldOption[];
}

export type ContactFormLayout = 'single' | 'two-column';
export type ContactFormShadow = 'none' | 'soft' | 'medium';

export interface ContactFormStatus {
  state: 'idle' | 'submitting' | 'success' | 'error';
  message?: string;
}

export interface ContactFormBlockProps {
  title: string;
  description: string;
  layout: ContactFormLayout;
  fields: ContactFormField[];
  buttonText: string;
  successMessage: string;
  errorMessage: string;
  webhookUrl?: string;
  requireConsent: boolean;
  consentLabel: string;
  fieldGap: number;
  width: string;
  height: string;
  padding: SpacingValue;
  margin: SpacingValue;
  background: ColorValue;
  border: BorderValue;
  borderRadius: number;
  shadow: ContactFormShadow;
  alignment: TextAlignOption;
  titleColor: ColorValue;
  descriptionColor: ColorValue;
  labelColor: ColorValue;
  inputBackground: ColorValue;
  inputTextColor: ColorValue;
  inputBorder: BorderValue;
  inputBorderRadius: number;
  buttonBackground: ColorValue;
  buttonTextColor: ColorValue;
  buttonHoverBackground: ColorValue;
  titleFontFamily: string;
  titleFontWeight: TextWeightOption;
  titleSize: number;
  titleLineHeight: number;
  titleLetterSpacing: number;
  titleTransform?: TextTransformOption;
  descriptionFontFamily: string;
  descriptionFontWeight: TextWeightOption;
  descriptionSize: number;
  descriptionLineHeight: number;
  descriptionLetterSpacing: number;
  descriptionTransform?: TextTransformOption;
  labelFontFamily: string;
  labelFontWeight: TextWeightOption;
  labelSize: number;
  labelLineHeight: number;
  labelLetterSpacing: number;
  labelTransform?: TextTransformOption;
  buttonFontFamily: string;
  buttonFontWeight: TextWeightOption;
  buttonSize: number;
  buttonLineHeight: number;
  buttonLetterSpacing: number;
  buttonTransform?: TextTransformOption;
  tracking?: import('@/lib/tracking/types').TrackingConfig;
  status?: ContactFormStatus;
  disableSubmit?: boolean;
  visibleOn: VisibilityConfig;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  onSubmit?: (data: Record<string, string>, event: React.FormEvent<HTMLFormElement>) => void;
  id?: string;
  className?: string;
}

export type WhatsAppButtonVariant = 'inline' | 'floating';
export type WhatsAppButtonPosition = 'bottom-right' | 'bottom-left';
export type WhatsAppButtonShadow = 'none' | 'soft' | 'medium';

export interface WhatsAppButtonBlockProps {
  phoneNumber: string;
  presetMessage: string;
  buttonText: string;
  variant: WhatsAppButtonVariant;
  position: WhatsAppButtonPosition;
  floatingOffset: number;
  background: ColorValue;
  hoverBackground: ColorValue;
  textColor: ColorValue;
  iconColor: ColorValue;
  fontFamily: string;
  fontWeight: TextWeightOption;
  textSize: number;
  letterSpacing: number;
  textTransform?: TextTransformOption;
  padding: SpacingValue;
  margin: SpacingValue;
  border: BorderValue;
  borderRadius: number;
  shadow: WhatsAppButtonShadow;
  width: string;
  height: string;
  visibleOn: VisibilityConfig;
  tracking?: import('@/lib/tracking/types').TrackingConfig;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  disableFloating?: boolean;
  onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
  id?: string;
  className?: string;
}

export type SocialPlatform =
  | 'facebook'
  | 'instagram'
  | 'twitter'
  | 'linkedin'
  | 'youtube'
  | 'tiktok'
  | 'github'
  | 'custom';

export interface SocialLinkItem {
  id: string;
  platform: SocialPlatform;
  label: string;
  url: string;
  enabled: boolean;
}

export type SocialButtonVariant = 'icon' | 'icon-label';
export type SocialButtonShape = 'rounded' | 'circular' | 'square';
export type SocialButtonColorMode = 'brand' | 'mono';
export type SocialButtonShadow = 'none' | 'soft' | 'medium';

export interface SocialButtonsBlockProps {
  items: SocialLinkItem[];
  variant: SocialButtonVariant;
  shape: SocialButtonShape;
  colorMode: SocialButtonColorMode;
  alignment: TextAlignOption;
  iconSize: number;
  gap: number;
  background: ColorValue;
  hoverBackground: ColorValue;
  monoColor: ColorValue;
  labelColor: ColorValue;
  fontFamily: string;
  fontWeight: TextWeightOption;
  textSize: number;
  letterSpacing: number;
  textTransform?: TextTransformOption;
  padding: SpacingValue;
  margin: SpacingValue;
  border: BorderValue;
  borderRadius: number;
  shadow: SocialButtonShadow;
  width: string;
  height: string;
  visibleOn: VisibilityConfig;
  tracking?: import('@/lib/tracking/types').TrackingConfig;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  onItemClick?: (item: SocialLinkItem, event: React.MouseEvent<HTMLAnchorElement>) => void;
  id?: string;
  className?: string;
}

export type AvatarSizeOption = 'sm' | 'md' | 'lg' | 'xl';

export interface AvatarBlockProps {
  src?: string;
  alt?: string;
  initials?: string;
  size: AvatarSizeOption;
  background: ColorValue;
  textColor: ColorValue;
  fontFamily: string;
  fontWeight: TextWeightOption;
  fontSize: number;
  letterSpacing: number;
  textTransform?: TextTransformOption;
  showBorder: boolean;
  border: BorderValue;
  padding: SpacingValue;
  margin: SpacingValue;
  width: string;
  height: string;
  visibleOn: VisibilityConfig;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  id?: string;
  className?: string;
}

export type ListMarkerType = 'bullet' | 'number' | 'icon' | 'check';

export type ListShadow = 'none' | 'soft' | 'medium';

export type ListItem = {
  id: string;
  text: string;
};

export interface ListBlockProps {
  items: ListItem[];
  markerType: ListMarkerType;
  markerIcon: string;
  markerColor: ColorValue;
  textColor: ColorValue;
  textSize: number;
  fontFamily: string;
  fontWeight: TextWeightOption;
  lineHeight: number;
  letterSpacing: number;
  textAlign: TextAlignOption;
  textTransform?: TextTransformOption;
  itemSpacing: number;
  padding: SpacingValue;
  margin: SpacingValue;
  background: ColorValue;
  border: BorderValue;
  borderRadius: number;
  shadow: ListShadow;
  width: string;
  height: string;
  visibleOn: VisibilityConfig;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  id?: string;
  className?: string;
}

export interface TextBlockProps {
  text: string;
  variant: 'body' | 'lead' | 'caption';
  align: 'left' | 'center' | 'right' | 'justify';
  color: ColorValue;
  fontFamily: string;
  fontWeight: TextWeightOption;
  textSize: number;
  lineHeight: number;
  letterSpacing: number;
  textTransform?: TextTransformOption;
  maxWidth: string;
  padding: SpacingValue;
  margin: SpacingValue;
  background: ColorValue;
  border: BorderValue;
  borderRadius: number;
  shadow: 'none' | 'soft';
  width: string;
  height: string;
  visibleOn: VisibilityConfig;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  renderContent?: (text: string) => React.ReactNode;
  id?: string;
  className?: string;
}

export interface HeadingBlockProps {
  text: string;
  level: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  align: 'left' | 'center' | 'right';
  color: ColorValue;
  fontFamily: string;
  weight: TextWeightOption;
  fontSize: number;
  lineHeight?: number;
  letterSpacing: number;
  textTransform?: TextTransformOption;
  uppercase?: boolean;
  emphasis?: boolean;
  maxWidth: string;
  spacingBelow: number;
  seo?: HeadingSEOConfig;
  margin: SpacingValue;
  padding: SpacingValue;
  background: ColorValue;
  border: BorderValue;
  borderRadius: number;
  shadow: 'none' | 'soft' | 'medium';
  width: string;
  height: string;
  visibleOn: VisibilityConfig;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  id?: string;
  className?: string;
}

export interface ButtonBlockProps {
  label: string;
  href: string;
  openInNewTab: boolean;
  variant: 'solid' | 'outline' | 'ghost';
  textSize: number;
  fontFamily: string;
  fontWeight: TextWeightOption;
  letterSpacing: number;
  textTransform?: TextTransformOption;
  fullWidth: boolean;
  alignment: 'left' | 'center' | 'right';
  borderRadius: number;
  background: ColorValue;
  textColor: ColorValue;
  showIcon: boolean;
  iconName: string;
  border: BorderValue;
  shadow: 'none' | 'soft' | 'medium' | 'strong';
  tracking?: import('@/lib/tracking/types').TrackingConfig;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  onClick?: (event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  margin: SpacingValue;
  padding: SpacingValue;
  width: string;
  height: string;
  visibleOn: VisibilityConfig;
  id?: string;
  className?: string;
}

export interface LinkBlockProps {
  label: string;
  href: string;
  openInNewTab: boolean;
  variant: 'accent' | 'muted' | 'primary';
  underline: 'always' | 'hover' | 'none';
  showIcon: boolean;
  textSize: number;
  fontFamily: string;
  fontWeight: TextWeightOption;
  letterSpacing: number;
  textTransform?: TextTransformOption;
  alignment: 'left' | 'center' | 'right';
  iconSize: number;
  tracking?: import('@/lib/tracking/types').TrackingConfig;
  seo?: LinkSEOConfig;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
  margin: SpacingValue;
  padding: SpacingValue;
  background: ColorValue;
  border: BorderValue;
  borderRadius: number;
  shadow: 'none' | 'soft' | 'strong';
  width: string;
  height: string;
  visibleOn: VisibilityConfig;
  id?: string;
  className?: string;
}

export type GridItemAlignment = 'start' | 'center' | 'end' | 'stretch';

export interface GridBlockProps {
  columnsDesktop: number;
  columnsTablet: number;
  columnsMobile: number;
  gap: number;
  padding: SpacingValue;
  margin: SpacingValue;
  background: ColorValue;
  border: BorderValue;
  borderRadius: number;
  shadow: 'none' | 'soft' | 'medium';
  justifyItems: GridItemAlignment;
  alignItems: GridItemAlignment;
  width: string;
  height: string;
  visibleOn: VisibilityConfig;
  children?: React.ReactNode;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  showEmptyState?: boolean;
  id?: string;
  className?: string;
}

export type SectionWidthOption = 'narrow' | 'medium' | 'wide' | 'full';
export type SectionPaddingPreset = 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'custom';
export type SectionContentAlign = 'start' | 'center' | 'end';

export interface SectionBlockProps {
  contentWidth: SectionWidthOption;
  padding: SpacingValue;
  paddingPreset: SectionPaddingPreset;
  background: ColorValue;
  backgroundImage?: string;
  backgroundAlt?: string;
  overlayColor: ColorValue;
  overlayOpacity: number;
  alignContent: SectionContentAlign;
  margin: SpacingValue;
  border: BorderValue;
  borderRadius: number;
  shadow: 'none' | 'soft' | 'medium';
  width: string;
  height: string;
  visibleOn: VisibilityConfig;
  children?: React.ReactNode;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  showEmptyState?: boolean;
  id?: string;
  className?: string;
}

export type ColumnsLayoutOption = 'two' | 'three';
export type ColumnsRatioPreset = '50-50' | '70-30' | '30-70' | '33-33-33';
export type ColumnsMobileBehavior = 'stack' | 'keep';
export type ColumnsVerticalAlign = 'top' | 'center' | 'bottom';

export interface ColumnsSlotConfig {
  id: string;
  title: string;
}

export interface ColumnsBlockProps {
  layout: ColumnsLayoutOption;
  ratio: ColumnsRatioPreset;
  gap: number;
  mobileBehavior: ColumnsMobileBehavior;
  columns: ColumnsSlotConfig[];
  columnPadding: SpacingValue;
  columnBackground: ColorValue;
  columnBorderRadius: number;
  columnVerticalAlign: ColumnsVerticalAlign;
  padding: SpacingValue;
  margin: SpacingValue;
  background: ColorValue;
  border: BorderValue;
  borderRadius: number;
  shadow: 'none' | 'soft' | 'medium';
  width: string;
  height: string;
  visibleOn: VisibilityConfig;
  children?: React.ReactNode;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  showEmptyState?: boolean;
  id?: string;
  className?: string;
}

export type TabsVariant = 'line' | 'card' | 'pill';
export type TabsOrientation = 'horizontal' | 'vertical';
export type TabsAlignOption = 'start' | 'center' | 'end' | 'stretch';

export interface TabItemConfig {
  id: string;
  title: string;
  icon?: string;
}

export interface TabsBlockProps {
  tabs: TabItemConfig[];
  activeTabId?: string;
  variant: TabsVariant;
  orientation: TabsOrientation;
  alignTabs: TabsAlignOption;
  tabSpacing: number;
  tabPadding: SpacingValue;
  tabFontFamily: string;
  tabFontWeight: TextWeightOption;
  tabTextSize: number;
  tabTextTransform?: TextTransformOption;
  tabColor: ColorValue;
  tabActiveColor: ColorValue;
  tabBackground: ColorValue;
  tabActiveBackground: ColorValue;
  tabBorderRadius: number;
  indicatorColor: ColorValue;
  contentBackground: ColorValue;
  contentPadding: SpacingValue;
  contentBorderRadius: number;
  padding: SpacingValue;
  margin: SpacingValue;
  background: ColorValue;
  border: BorderValue;
  borderRadius: number;
  shadow: 'none' | 'soft' | 'medium';
  width: string;
  height: string;
  visibleOn: VisibilityConfig;
  children?: React.ReactNode;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  onSelectTab?: (tabId: string) => void;
  showEmptyState?: boolean;
  id?: string;
  className?: string;
}

export type AccordionIconType = 'chevron' | 'plus' | 'arrow';

export interface AccordionItemConfig {
  id: string;
  title: string;
}

export interface AccordionBlockProps {
  items: AccordionItemConfig[];
  openItems: string[];
  allowMultipleOpen: boolean;
  iconType: AccordionIconType;
  itemGap: number;
  headerBackground: ColorValue;
  headerTextColor: ColorValue;
  headerFontFamily: string;
  headerFontWeight: TextWeightOption;
  headerTextSize: number;
  headerLineHeight: number;
  headerLetterSpacing: number;
  headerTextTransform?: TextTransformOption;
  headerTextAlign: TextAlignOption;
  headerPadding: SpacingValue;
  itemBorderRadius: number;
  contentBackground: ColorValue;
  contentTextColor: ColorValue;
  contentPadding: SpacingValue;
  padding: SpacingValue;
  margin: SpacingValue;
  background: ColorValue;
  border: BorderValue;
  borderRadius: number;
  shadow: 'none' | 'soft' | 'medium';
  width: string;
  height: string;
  visibleOn: VisibilityConfig;
  children?: React.ReactNode;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  onToggleItem?: (itemId: string, isOpen: boolean) => void;
  showEmptyState?: boolean;
  id?: string;
  className?: string;
}

export type CountdownLayout = 'stacked' | 'inline';
export type CountdownShadow = 'none' | 'soft' | 'medium';
export type CountdownSegmentShadow = 'none' | 'soft';
export type CountdownMode = 'date' | 'duration';

export type CountdownUnitLabels = {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
};

export type CountdownTimeLeft = {
  totalMs: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isCompleted: boolean;
  isValidTarget: boolean;
};

export interface CountdownBlockProps {
  countdownMode: CountdownMode;
  targetDate: string;
  durationSeconds: number;
  label: string;
  completionText: string;
  invalidDateText: string;
  unitLayout: CountdownLayout;
  alignment: TextAlignOption;
  showUnitLabels: boolean;
  showCompletionText: boolean;
  showDays: boolean;
  unitLabels: CountdownUnitLabels;
  gap: number;
  labelGap: number;
  segmentPadding: SpacingValue;
  segmentBackground: ColorValue;
  segmentBorder: BorderValue;
  segmentBorderRadius: number;
  segmentShadow: CountdownSegmentShadow;
  numberColor: ColorValue;
  unitLabelColor: ColorValue;
  labelColor: ColorValue;
  numberFontFamily: string;
  numberFontWeight: TextWeightOption;
  numberSize: number;
  numberLineHeight: number;
  numberLetterSpacing: number;
  numberTransform?: TextTransformOption;
  unitFontFamily: string;
  unitFontWeight: TextWeightOption;
  unitSize: number;
  unitLineHeight: number;
  unitLetterSpacing: number;
  unitTransform?: TextTransformOption;
  labelFontFamily: string;
  labelFontWeight: TextWeightOption;
  labelSize: number;
  labelLineHeight: number;
  labelLetterSpacing: number;
  labelTransform?: TextTransformOption;
  background: ColorValue;
  border: BorderValue;
  borderRadius: number;
  shadow: PriceCardShadow;
  padding: SpacingValue;
  margin: SpacingValue;
  width: string;
  height: string;
  visibleOn: VisibilityConfig;
  timeLeft?: CountdownTimeLeft;
  tracking?: import('@/lib/tracking/types').TrackingConfig;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  id?: string;
  className?: string;
}

export type PriceTableVariant = 'grid' | 'stacked';
export type PriceTableAlignment = 'left' | 'center';
export type PriceCardShadow = 'none' | 'soft' | 'medium';

export interface PricePlan {
  id: string;
  name: string;
  description: string;
  price: string;
  period: string;
  ctaLabel: string;
  ctaHref: string;
  ctaOpenInNewTab: boolean;
  highlighted: boolean;
  badge?: string;
  features: string[];
  onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
}

export interface PriceTableBlockProps {
  title: string;
  subtitle: string;
  variant: PriceTableVariant;
  alignment: PriceTableAlignment;
  columns: number;
  cardGap: number;
  contentGap: number;
  cardPadding: SpacingValue;
  cardBackground: ColorValue;
  cardBorder: BorderValue;
  cardBorderRadius: number;
  cardShadow: PriceCardShadow;
  highlightBackground: ColorValue;
  highlightTextColor: ColorValue;
  badgeBackground: ColorValue;
  badgeTextColor: ColorValue;
  titleColor: ColorValue;
  subtitleColor: ColorValue;
  nameColor: ColorValue;
  descriptionColor: ColorValue;
  priceColor: ColorValue;
  periodColor: ColorValue;
  featureColor: ColorValue;
  ctaBackground: ColorValue;
  ctaTextColor: ColorValue;
  ctaHoverBackground: ColorValue;
  ctaBorderRadius: number;
  titleFontFamily: string;
  titleFontWeight: TextWeightOption;
  titleSize: number;
  titleLineHeight: number;
  titleLetterSpacing: number;
  titleTransform?: TextTransformOption;
  subtitleFontFamily: string;
  subtitleFontWeight: TextWeightOption;
  subtitleSize: number;
  subtitleLineHeight: number;
  subtitleLetterSpacing: number;
  subtitleTransform?: TextTransformOption;
  nameFontFamily: string;
  nameFontWeight: TextWeightOption;
  nameSize: number;
  nameLineHeight: number;
  nameLetterSpacing: number;
  nameTransform?: TextTransformOption;
  descriptionFontFamily: string;
  descriptionFontWeight: TextWeightOption;
  descriptionSize: number;
  descriptionLineHeight: number;
  descriptionLetterSpacing: number;
  descriptionTransform?: TextTransformOption;
  priceFontFamily: string;
  priceFontWeight: TextWeightOption;
  priceSize: number;
  priceLineHeight: number;
  priceLetterSpacing: number;
  priceTransform?: TextTransformOption;
  periodFontFamily: string;
  periodFontWeight: TextWeightOption;
  periodSize: number;
  periodLineHeight: number;
  periodLetterSpacing: number;
  periodTransform?: TextTransformOption;
  featureFontFamily: string;
  featureFontWeight: TextWeightOption;
  featureSize: number;
  featureLineHeight: number;
  featureLetterSpacing: number;
  featureTransform?: TextTransformOption;
  buttonFontFamily: string;
  buttonFontWeight: TextWeightOption;
  buttonSize: number;
  buttonLineHeight: number;
  buttonLetterSpacing: number;
  buttonTransform?: TextTransformOption;
  plans: PricePlan[];
  background: ColorValue;
  border: BorderValue;
  borderRadius: number;
  shadow: CountdownShadow;
  padding: SpacingValue;
  margin: SpacingValue;
  width: string;
  height: string;
  visibleOn: VisibilityConfig;
  tracking?: import('@/lib/tracking/types').TrackingConfig;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  id?: string;
  className?: string;
}

export type TestimonialLayout = 'card' | 'quote';
export type TestimonialAlignment = 'left' | 'center';
export type TestimonialShadow = 'none' | 'soft' | 'medium';

export interface TestimonialBlockProps {
  quote: string;
  authorName: string;
  authorRole: string;
  company: string;
  avatarUrl: string;
  avatarAlt: string;
  showAvatar: boolean;
  rating: number;
  showRating: boolean;
  layout: TestimonialLayout;
  alignment: TestimonialAlignment;
  maxWidth: string;
  quoteColor: ColorValue;
  authorColor: ColorValue;
  metaColor: ColorValue;
  background: ColorValue;
  border: BorderValue;
  borderRadius: number;
  shadow: TestimonialShadow;
  padding: SpacingValue;
  margin: SpacingValue;
  quoteFontFamily: string;
  quoteFontWeight: TextWeightOption;
  quoteSize: number;
  quoteLineHeight: number;
  quoteLetterSpacing: number;
  quoteTransform?: TextTransformOption;
  authorFontFamily: string;
  authorFontWeight: TextWeightOption;
  authorSize: number;
  authorLineHeight: number;
  authorLetterSpacing: number;
  authorTransform?: TextTransformOption;
  metaFontFamily: string;
  metaFontWeight: TextWeightOption;
  metaSize: number;
  metaLineHeight: number;
  metaLetterSpacing: number;
  metaTransform?: TextTransformOption;
  ratingColor: ColorValue;
  accentColor: ColorValue;
  visibleOn: VisibilityConfig;
  width: string;
  height: string;
  tracking?: import('@/lib/tracking/types').TrackingConfig;
  innerRef?: React.Ref<HTMLDivElement>;
  wrapperProps?: React.HTMLAttributes<HTMLDivElement>;
  id?: string;
  className?: string;
}
