import {
  Code,
  Img,
  LezerHighlighter,
  Rect,
  RectProps,
  Txt,
  withDefaults,
} from '@motion-canvas/2d';
import {parser} from '@lezer/cpp';

const cppHighlighter = new LezerHighlighter(parser);

export const colors = {
  background: '#050505',
  panel: '#11100e',
  text: '#eadfca',
  muted: '#786f61',
  accent: '#8d2424',
  warning: '#80611f',
  error: '#8d2424',
  success: '#2f6b43',
} as const;

export const fonts = {
  regular: 'Georgia, Times New Roman, serif',
  code: 'JetBrains Mono, Consolas, monospace',
} as const;

export const sizes = {
  slidePadding: 100,
  title: 72,
  subtitle: 42,
  body: 36,
  code: 34,
} as const;

export const TitleText = withDefaults(Txt, {
  fill: colors.text,
  fontFamily: fonts.regular,
  fontSize: sizes.title,
  fontWeight: 700,
});

export const SubtitleText = withDefaults(Txt, {
  fill: colors.accent,
  fontFamily: fonts.regular,
  fontSize: sizes.subtitle,
});

export const BodyText = withDefaults(Txt, {
  fill: colors.text,
  fontFamily: fonts.regular,
  fontSize: sizes.body,
});

export const CppCode = withDefaults(Code, {
  fill: colors.text,
  fontFamily: fonts.code,
  fontSize: sizes.code,
  highlighter: cppHighlighter,
});

export interface MediaPlaceholderProps extends RectProps {
  label?: string;
  src?: string;
}

export function MediaPlaceholder({
  label = 'Изображение',
  src,
  ...props
}: MediaPlaceholderProps) {
  return (
    <Rect
      layout
      width={460}
      height={460}
      shrink={0}
      alignItems={'center'}
      justifyContent={'center'}
      radius={40}
      fill={colors.panel}
      stroke={src ? undefined : colors.accent}
      lineWidth={src ? 0 : 4}
      lineDash={[18, 14]}
      {...props}
    >
      {src ? (
        <Img
          src={src}
          height={'85%'}
        />
      ) : (
        <BodyText
          text={label}
          width={360}
          textAlign={'center'}
          textWrap
          fill={colors.muted}
        />
      )}
    </Rect>
  );
}
