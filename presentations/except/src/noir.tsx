import {
  blur,
  Circle,
  CircleProps,
  ComponentChildren,
  Gradient,
  Img,
  Line,
  LineProps,
  Node,
  NodeProps,
  Rect,
  RectProps,
  Txt,
  TxtProps,
  withDefaults,
} from '@motion-canvas/2d';

import noirDesk from './assets/noir/noir-desk.png';
import paperDistress from './assets/noir/paper-distress.png';
import paperTexture from './assets/noir/paper-texture.png';

export const noirColors = {
  background: '#050505',
  paper: '#d8ccb0',
  ink: '#191611',
  fadedInk: '#5d5548',
  lightText: '#eadfca',
  red: '#8d2424',
  green: '#2f6b43',
  ochre: '#80611f',
  shadow: '#000000cc',
} as const;

export const noirFonts = {
  newspaper: 'Georgia, Times New Roman, serif',
  typewriter: 'Courier New, Consolas, monospace',
  stamp: 'Arial Black, Arial, sans-serif',
  handwritten: 'Segoe Print, Comic Sans MS, cursive',
} as const;

export const NewspaperText = withDefaults(Txt, {
  fill: noirColors.ink,
  fontFamily: noirFonts.newspaper,
});

export const TypewriterText = withDefaults(Txt, {
  fill: noirColors.fadedInk,
  fontFamily: noirFonts.typewriter,
});

export const HandwrittenText = withDefaults(Txt, {
  fill: noirColors.red,
  fontFamily: noirFonts.handwritten,
  fontWeight: 700,
});

export const BlurredArticleText = withDefaults(Txt, {
  fill: noirColors.ink,
  fontFamily: noirFonts.newspaper,
  fontSize: 21,
  lineHeight: 27,
  textAlign: 'left',
  textWrap: true,
  opacity: 1,
  filters: [blur(2.1)],
});

export interface DistressOverlayProps extends NodeProps {
  width: number;
  height: number;
  strength?: number;
}

export function DistressOverlay({
  width,
  height,
  strength = 0.62,
  ...props
}: DistressOverlayProps) {
  const unit = Math.min(width, height);
  const hole = {
    fill: '#ffffff',
    compositeOperation: 'destination-out' as const,
  };

  return (
    <Node {...props}>
      <Img
        src={paperDistress}
        width={width}
        height={height}
        opacity={strength}
      />

      {[
        [-width / 2 - unit * 0.004, -height * 0.31, unit * 0.072],
        [-width / 2 + unit * 0.012, -height * 0.275, unit * 0.056],
        [-width / 2 - unit * 0.006, -height * 0.245, unit * 0.043],
        [width / 2 + unit * 0.004, height * 0.19, unit * 0.058],
        [width / 2 - unit * 0.006, height * 0.225, unit * 0.042],
        [width / 2 + unit * 0.008, height * 0.252, unit * 0.033],
        [-width * 0.335, height / 2 + unit * 0.005, unit * 0.05],
        [-width * 0.305, height / 2 - unit * 0.004, unit * 0.035],
        [-width * 0.28, height / 2 + unit * 0.006, unit * 0.027],
      ].map(([x, y, size]) => (
        <Circle
          x={x}
          y={y}
          size={size}
          {...hole}
        />
      ))}

      <Line
        points={[
          [width * 0.22, -height / 2 - 4],
          [width * 0.235, -height / 2 + unit * 0.035],
          [width * 0.255, -height / 2 + unit * 0.016],
          [width * 0.275, -height / 2 + unit * 0.055],
          [width * 0.295, -height / 2 + unit * 0.022],
          [width * 0.32, -height / 2 - 4],
        ]}
        closed
        {...hole}
      />
      <Line
        points={[
          [-width / 2 - 4, height * 0.12],
          [-width / 2 + unit * 0.035, height * 0.135],
          [-width / 2 + unit * 0.018, height * 0.16],
          [-width / 2 + unit * 0.052, height * 0.19],
          [-width / 2 + unit * 0.012, height * 0.215],
          [-width / 2 - 4, height * 0.23],
        ]}
        closed
        {...hole}
      />
    </Node>
  );
}

export interface NoirBackgroundProps extends NodeProps {
  children?: ComponentChildren;
  darkness?: number;
}

export function NoirBackground({
  children,
  darkness = 0.12,
  ...props
}: NoirBackgroundProps) {
  return (
    <Node {...props}>
      <Img
        src={noirDesk}
        width={1920}
        height={1080}
      />
      <Rect
        width={1920}
        height={1080}
        fill={'#000000'}
        opacity={darkness}
      />
      {children}
    </Node>
  );
}

const corkTexture = Array.from({length: 150}, (_, index) => ({
  x: ((index * 137) % 997) / 997 - 0.5,
  y: ((index * 263) % 991) / 991 - 0.5,
  size: 2 + (index % 5),
  opacity: 0.1 + (index % 4) * 0.035,
}));

export interface EvidenceBoardProps extends RectProps {
  children?: ComponentChildren;
}

export function EvidenceBoard({
  children,
  width = 1810,
  height = 1010,
  ...props
}: EvidenceBoardProps) {
  const boardWidth = typeof width === 'number' ? width : 1810;
  const boardHeight = typeof height === 'number' ? height : 1010;
  const corkWidth = boardWidth - 54;
  const corkHeight = boardHeight - 54;

  return (
    <Rect
      width={boardWidth}
      height={boardHeight}
      fill={'#302015'}
      stroke={'#17100b'}
      lineWidth={14}
      radius={12}
      shadowColor={'#000000dd'}
      shadowBlur={40}
      shadowOffset={[12, 18]}
      {...props}
    >
      <Rect
        width={corkWidth}
        height={corkHeight}
        fill={new Gradient({
          type: 'linear',
          from: [-corkWidth / 2, -corkHeight / 2],
          to: [corkWidth / 2, corkHeight / 2],
          stops: [
            {offset: 0, color: '#a77a4c'},
            {offset: 0.48, color: '#8d633d'},
            {offset: 1, color: '#6f492d'},
          ],
        })}
        stroke={'#4a2f1e'}
        lineWidth={8}
        radius={5}
        clip
      >
        {corkTexture.map(speck => (
          <Circle
            x={speck.x * corkWidth}
            y={speck.y * corkHeight}
            size={speck.size}
            fill={speck.x > 0 ? '#2d1c12' : '#d7a76b'}
            opacity={speck.opacity}
          />
        ))}
        {Array.from({length: 32}, (_, index) => {
          const x = (((index * 211) % 977) / 977 - 0.5) * corkWidth;
          const y = (((index * 149) % 983) / 983 - 0.5) * corkHeight;
          const length = 18 + index % 4 * 8;

          return (
            <Line
              points={[[x - length / 2, y], [x + length / 2, y + 3]]}
              stroke={index % 2 === 0 ? '#d0a06a' : '#4d301e'}
              lineWidth={2}
              opacity={0.16}
              rotation={(index * 37) % 180}
            />
          );
        })}
      </Rect>
      {children}
    </Rect>
  );
}

export interface BlindsShadowProps extends RectProps {
  color?: string;
  slatCount?: number;
  slatGap?: number;
  slatHeight?: number;
  angle?: number;
  shadowOpacity?: number;
  softness?: number;
}

export function BlindsShadow({
  color = '#000000',
  width = 1500,
  height = 1000,
  slatCount,
  slatGap = 50,
  slatHeight = 10,
  angle = -11,
  shadowOpacity = 0.2,
  softness = 5,
  ...props
}: BlindsShadowProps) {
  const shadowAreaWidth = typeof width === 'number' ? width : 1500;
  const shadowAreaHeight = typeof height === 'number' ? height : 1000;
  const shadowWidth = Math.hypot(shadowAreaWidth, shadowAreaHeight) + 300;
  const shadowCount = slatCount ?? Math.ceil(shadowAreaHeight / slatGap) + 7;

  return (
    <Rect
      zIndex={1000}
      width={width}
      height={height}
      clip
      {...props}
    >
      <Node rotation={angle}>
        {Array.from({length: shadowCount}, (_, index) => {
          const center = (shadowCount - 1) / 2;
          const y = (index - center) * slatGap;

          return (
            <Rect
              width={shadowWidth}
              height={slatHeight}
              y={y}
              fill={color}
              opacity={shadowOpacity}
              filters={softness > 0 ? [blur(softness)] : []}
              compositeOperation={'multiply'}
            />
          );
        })}
      </Node>
    </Rect>
  );
}

export interface CoffeeStainProps extends NodeProps {
  size?: number;
  color?: string;
}

function coffeeArcPoints(
  radius: number,
  startAngle: number,
  endAngle: number,
  seed: number,
  offset: [number, number] = [0, 0],
): [number, number][] {
  const steps = Math.max(12, Math.ceil((endAngle - startAngle) / 7));

  return Array.from({length: steps + 1}, (_, index) => {
    const progress = index / steps;
    const degrees = startAngle + (endAngle - startAngle) * progress;
    const angle = degrees * Math.PI / 180;
    const unevenRadius = radius * (
      1
      + Math.sin(angle * 3.2 + seed) * 0.032
      + Math.sin(angle * 8.7 - seed * 1.4) * 0.017
    );
    const jitterX = Math.sin(index * 1.83 + seed) * 1.7;
    const jitterY = Math.cos(index * 1.37 - seed) * 1.5;

    return [
      offset[0] + Math.cos(angle) * unevenRadius + jitterX,
      offset[1] + Math.sin(angle) * unevenRadius + jitterY,
    ];
  });
}

export function CoffeeStain({
  size = 190,
  color = '#6b3519',
  ...props
}: CoffeeStainProps) {
  return (
    <Node
      compositeOperation={'multiply'}
      {...props}
    >
      <Line
        points={coffeeArcPoints(size * 0.49, -72, 151, 1.3)}
        stroke={color}
        lineWidth={9}
        lineCap={'round'}
        lineJoin={'round'}
        opacity={0.34}
      />
      <Line
        points={coffeeArcPoints(
          size * 0.475,
          132,
          304,
          3.8,
          [-8, 5],
        )}
        stroke={color}
        lineWidth={6}
        lineCap={'round'}
        lineJoin={'round'}
        opacity={0.42}
      />
      <Line
        points={coffeeArcPoints(
          size * 0.415,
          -28,
          186,
          6.2,
          [-12, 1],
        )}
        stroke={'#4f260f'}
        lineWidth={3}
        lineCap={'round'}
        lineJoin={'round'}
        opacity={0.25}
      />
      <Line
        points={coffeeArcPoints(
          size * 0.505,
          316,
          352,
          8.4,
          [2, -3],
        )}
        stroke={color}
        lineWidth={4}
        lineCap={'round'}
        lineJoin={'round'}
        opacity={0.25}
      />
      <Line
        points={[
          [size * 0.33, size * 0.19],
          [size * 0.4, size * 0.27],
          [size * 0.43, size * 0.36],
        ]}
        stroke={color}
        lineWidth={7}
        lineCap={'round'}
        opacity={0.28}
      />
      {[
        [0.55, 0.32, 0.055, 0.34],
        [0.44, 0.43, 0.032, 0.28],
        [-0.52, 0.29, 0.04, 0.3],
        [-0.61, 0.17, 0.024, 0.22],
        [0.18, 0.51, 0.028, 0.24],
      ].map(([x, y, dropSize, opacity]) => (
        <Circle
          x={size * x}
          y={size * y}
          size={size * dropSize}
          fill={color}
          opacity={opacity}
        />
      ))}
    </Node>
  );
}

export interface MarkerHighlightProps extends NodeProps {
  points: [number, number][];
  color?: string;
  thickness?: number;
  start?: LineProps['start'];
  end?: LineProps['end'];
}

export function MarkerHighlight({
  points,
  color = '#d7b33f',
  thickness = 38,
  start = 0,
  end = 1,
  ...props
}: MarkerHighlightProps) {
  const secondPass = points.map(([x, y], index) => [
    x + Math.sin(index * 2.1) * 2,
    y + 3 + Math.cos(index * 1.7) * 2,
  ] as [number, number]);

  return (
    <Node {...props}>
      <Line
        points={points}
        stroke={color}
        lineWidth={thickness}
        lineCap={'round'}
        lineJoin={'round'}
        start={start}
        end={end}
        opacity={0.3}
        compositeOperation={'multiply'}
      />
      <Line
        points={secondPass}
        stroke={color}
        lineWidth={thickness * 0.62}
        lineCap={'round'}
        lineJoin={'round'}
        start={start}
        end={end}
        opacity={0.13}
        compositeOperation={'multiply'}
      />
    </Node>
  );
}

export interface EvidenceCaptionProps extends RectProps {
  text: TxtProps['text'];
  label?: string;
  textRef?: TxtProps['ref'];
}

export function EvidenceCaption({
  text,
  label = 'ВЫВОД',
  textRef,
  width = 1000,
  height = 110,
  ...props
}: EvidenceCaptionProps) {
  const captionWidth = typeof width === 'number' ? width : 1000;

  return (
    <NewspaperSheet
      width={width}
      height={height}
      textureOpacity={0.76}
      distress={0.48}
      {...props}
    >
      <RubberStamp
        text={label}
        width={150}
        height={52}
        x={-captionWidth / 2 + 108}
        rotation={-4}
        lineWidth={4}
      />
      <TypewriterText
        ref={textRef}
        text={text}
        width={captionWidth - 230}
        x={70}
        fill={noirColors.ink}
        fontSize={22}
        fontWeight={700}
        lineHeight={30}
        textAlign={'center'}
        textWrap
      />
      <PushPin
        x={captionWidth / 2 - 38}
        y={-35}
        size={18}
      />
    </NewspaperSheet>
  );
}

export interface NewspaperSheetProps extends RectProps {
  children?: ComponentChildren;
  textureOpacity?: number;
  distress?: number;
}

export function NewspaperSheet({
  children,
  textureOpacity = 0.9,
  distress = 0.58,
  width = 1400,
  height = 700,
  ...props
}: NewspaperSheetProps) {
  return (
    <Rect
      width={width}
      height={height}
      fill={noirColors.paper}
      radius={3}
      clip
      shadowColor={noirColors.shadow}
      shadowBlur={38}
      shadowOffset={[16, 21]}
      {...props}
    >
      <Img
        src={paperTexture}
        width={width}
        height={height}
        opacity={textureOpacity}
      />
      {children}
      <DistressOverlay
        width={typeof width === 'number' ? width : 1400}
        height={typeof height === 'number' ? height : 700}
        strength={distress}
      />
    </Rect>
  );
}

export interface EvidencePhotoProps
  extends Omit<RectProps, 'width' | 'height'> {
  src: string;
  caption?: string;
  width?: number;
  height?: number;
  imageBackground?: string;
}

export function EvidencePhoto({
  src,
  caption = 'ФОТОМАТЕРИАЛ',
  width = 350,
  height = 245,
  imageBackground = '#171511',
  ...props
}: EvidencePhotoProps) {
  const imageHeight = height - 74;

  return (
    <NewspaperSheet
      width={width}
      height={height}
      textureOpacity={0.72}
      distress={0.76}
      {...props}
    >
      <Rect
        width={width - 44}
        height={imageHeight}
        y={-20}
        fill={imageBackground}
        clip
      >
        <Img
          src={src}
          height={imageHeight - 36}
        />
        <DistressOverlay
          width={width - 44}
          height={imageHeight}
          strength={0.34}
        />
      </Rect>
      <TypewriterText
        text={caption}
        y={height / 2 - 31}
        fill={noirColors.ink}
        fontSize={17}
        fontWeight={700}
        letterSpacing={2}
      />
    </NewspaperSheet>
  );
}

export interface NewspaperClippingProps extends RectProps {
  area: string;
  text: string;
}

export function NewspaperClipping({
  area,
  text,
  width = 760,
  height = 260,
  ...props
}: NewspaperClippingProps) {
  return (
    <NewspaperSheet
      width={width}
      height={height}
      shadowBlur={28}
      shadowOffset={[14, 18]}
      {...props}
    >
      <TypewriterText
        text={'ВЫРЕЗКА ИЗ ДЕЛА'}
        width={670}
        y={-101}
        fontSize={18}
        letterSpacing={3}
        textAlign={'left'}
      />

      <Rect
        width={670}
        height={2}
        y={-74}
        fill={noirColors.ink}
        opacity={0.7}
      />

      <NewspaperText
        text={area.toUpperCase()}
        width={670}
        y={-43}
        fontSize={28}
        fontWeight={700}
        textAlign={'left'}
      />

      <NewspaperText
        text={text}
        width={670}
        y={46}
        fontSize={32}
        lineHeight={42}
        textAlign={'left'}
        textWrap
      />
    </NewspaperSheet>
  );
}

export interface EvidenceMarkProps extends NodeProps {
  width: number;
  height: number;
  label: string;
  color?: string;
  labelOffset?: [number, number];
  markRotation?: number;
}

export function EvidenceMark({
  width,
  height,
  label,
  color = noirColors.red,
  labelOffset = [0, height / 2 + 28],
  markRotation = -1.5,
  ...props
}: EvidenceMarkProps) {
  return (
    <Node {...props}>
      <Rect
        width={width}
        height={height}
        radius={16}
        stroke={color}
        lineWidth={7}
        rotation={markRotation}
      />
      <Rect
        width={width + 8}
        height={height - 5}
        radius={18}
        stroke={color}
        lineWidth={2}
        rotation={-markRotation * 0.7}
        opacity={0.65}
      />
      <HandwrittenText
        text={label.toUpperCase()}
        width={480}
        position={labelOffset}
        fill={color}
        fontSize={22}
        letterSpacing={1}
        textAlign={'center'}
        rotation={markRotation * 1.7}
      />
    </Node>
  );
}

export interface RubberStampProps
  extends Omit<RectProps, 'width' | 'height'> {
  text: string;
  width?: number;
  height?: number;
  color?: string;
}

export function RubberStamp({
  text,
  width = 310,
  height = 86,
  color = noirColors.red,
  ...props
}: RubberStampProps) {
  return (
    <Rect
      width={width}
      height={height}
      radius={6}
      stroke={color}
      lineWidth={7}
      opacity={0.88}
      {...props}
    >
      <Rect
        width={width - 18}
        height={height - 18}
        radius={3}
        stroke={color}
        lineWidth={2}
        opacity={0.65}
      />
      <Txt
        text={text.toUpperCase()}
        width={width - 24}
        fill={color}
        fontFamily={noirFonts.stamp}
        fontSize={Math.min(32, height * 0.38)}
        fontWeight={900}
        letterSpacing={3}
        textAlign={'center'}
      />
    </Rect>
  );
}

export interface RoundSealProps
  extends Omit<CircleProps, 'width' | 'height' | 'size'> {
  size?: number;
  topText?: string;
  bottomText?: string;
  monogram?: string;
  color?: string;
}

export function RoundSeal({
  size = 170,
  topText = 'ОТДЕЛ РАССЛЕДОВАНИЙ',
  bottomText = 'ПРОВЕРЕНО',
  monogram = 'E',
  color = noirColors.ink,
  ...props
}: RoundSealProps) {
  return (
    <Circle
      size={size}
      stroke={color}
      lineWidth={7}
      opacity={0.82}
      {...props}
    >
      <Circle
        size={size - 22}
        stroke={color}
        lineWidth={2}
        lineDash={[8, 5]}
      />
      <Circle
        size={size * 0.43}
        stroke={color}
        lineWidth={4}
      >
        <Txt
          text={monogram}
          fill={color}
          fontFamily={noirFonts.newspaper}
          fontSize={size * 0.28}
          fontWeight={700}
        />
      </Circle>
      <Txt
        text={topText.toUpperCase()}
        width={size - 22}
        y={-size * 0.31}
        fill={color}
        fontFamily={noirFonts.typewriter}
        fontSize={size * 0.085}
        fontWeight={700}
        letterSpacing={1}
        textAlign={'center'}
      />
      <Txt
        text={bottomText.toUpperCase()}
        width={size - 22}
        y={size * 0.31}
        fill={color}
        fontFamily={noirFonts.typewriter}
        fontSize={size * 0.085}
        fontWeight={700}
        letterSpacing={1}
        textAlign={'center'}
      />
    </Circle>
  );
}

export interface WaxSealProps
  extends Omit<CircleProps, 'width' | 'height' | 'size'> {
  size?: number;
  monogram?: string;
  color?: string;
}

export function WaxSeal({
  size = 66,
  monogram = 'E',
  color = noirColors.red,
  ...props
}: WaxSealProps) {
  return (
    <Circle
      size={size}
      fill={color}
      shadowColor={'#00000077'}
      shadowBlur={8}
      {...props}
    >
      <Circle
        size={size * 0.73}
        stroke={'#d38b7d'}
        lineWidth={2}
        opacity={0.65}
      />
      <Txt
        text={monogram}
        fill={'#d8a092'}
        fontFamily={noirFonts.newspaper}
        fontSize={size * 0.44}
        fontWeight={700}
      />
    </Circle>
  );
}

export interface DossierPageProps
  extends Omit<RectProps, 'width' | 'height'> {
  width?: number;
  height?: number;
  children?: ComponentChildren;
  folderColor?: string;
  tabWidth?: number;
  distress?: number;
}

export function DossierPage({
  width = 610,
  height = 390,
  children,
  folderColor = '#80643b',
  tabWidth = 240,
  distress = 0.5,
  ...props
}: DossierPageProps) {
  return (
    <Rect
      width={width}
      height={height}
      fill={folderColor}
      radius={7}
      shadowColor={noirColors.shadow}
      shadowBlur={38}
      shadowOffset={[18, 22]}
      {...props}
    >
      <Rect
        width={tabWidth}
        height={64}
        x={-width / 2 + tabWidth / 2 + 25}
        y={-height / 2 - 22}
        fill={folderColor}
        radius={[8, 8, 0, 0]}
      />
      <Img
        src={paperTexture}
        width={width}
        height={height}
        opacity={0.16}
      />
      {children}
      <DistressOverlay
        width={width}
        height={height}
        strength={distress}
      />
    </Rect>
  );
}

export interface EvidenceEnvelopeProps
  extends Omit<RectProps, 'width' | 'height'> {
  width?: number;
  height?: number;
  recipient?: string;
  note?: string;
  sealed?: boolean;
}

export function EvidenceEnvelope({
  width = 520,
  height = 310,
  recipient = 'В ОТДЕЛ РАССЛЕДОВАНИЙ',
  note = 'ЛИЧНО В РУКИ',
  sealed = true,
  ...props
}: EvidenceEnvelopeProps) {
  const halfWidth = width / 2;
  const halfHeight = height / 2;

  return (
    <Rect
      width={width}
      height={height}
      fill={'#c8b994'}
      radius={5}
      clip
      shadowColor={noirColors.shadow}
      shadowBlur={32}
      shadowOffset={[15, 18]}
      {...props}
    >
      <Img
        src={paperTexture}
        width={width}
        height={height}
        opacity={0.62}
      />

      <Line
        points={[
          [-halfWidth, -halfHeight],
          [0, 32],
          [halfWidth, -halfHeight],
        ]}
        stroke={noirColors.fadedInk}
        lineWidth={3}
        opacity={0.65}
      />
      <Line
        points={[
          [-halfWidth, halfHeight],
          [-72, 24],
        ]}
        stroke={noirColors.fadedInk}
        lineWidth={3}
        opacity={0.55}
      />
      <Line
        points={[
          [halfWidth, halfHeight],
          [72, 24],
        ]}
        stroke={noirColors.fadedInk}
        lineWidth={3}
        opacity={0.55}
      />

      <TypewriterText
        text={recipient}
        width={width - 90}
        y={-76}
        fill={noirColors.ink}
        fontSize={22}
        fontWeight={700}
        letterSpacing={2}
        textAlign={'center'}
      />
      <TypewriterText
        text={note}
        width={width - 90}
        y={112}
        fill={noirColors.fadedInk}
        fontSize={17}
        letterSpacing={4}
        textAlign={'center'}
      />

      {sealed ? (
        <WaxSeal
          size={62}
          y={30}
          monogram={'E'}
        />
      ) : null}
      <DistressOverlay
        width={width}
        height={height}
        strength={0.5}
      />
    </Rect>
  );
}

export interface DossierFolderProps
  extends Omit<RectProps, 'width' | 'height'> {
  width?: number;
  height?: number;
  title?: string;
  subtitle?: string;
  stamp?: string;
}

export function DossierFolder({
  width = 610,
  height = 390,
  title = 'ДОСЬЕ № 17',
  subtitle = 'МАТЕРИАЛЫ ПРОГРАММНОГО ДЕЛА',
  stamp = 'СЕКРЕТНО',
  ...props
}: DossierFolderProps) {
  return (
    <DossierPage
      width={width}
      height={height}
      {...props}
    >
      <Rect
        width={width - 100}
        height={160}
        y={-38}
        fill={'#d6c9aa'}
        radius={2}
        rotation={-1.2}
        shadowColor={'#00000055'}
        shadowBlur={8}
      >
        <TypewriterText
          text={title}
          width={width - 155}
          y={-34}
          fill={noirColors.ink}
          fontSize={31}
          fontWeight={700}
          letterSpacing={3}
          textAlign={'left'}
        />
        <TypewriterText
          text={subtitle}
          width={width - 155}
          y={30}
          fill={noirColors.fadedInk}
          fontSize={17}
          letterSpacing={2}
          textAlign={'left'}
        />
      </Rect>

      <RubberStamp
        text={stamp}
        width={260}
        height={74}
        x={115}
        y={108}
        rotation={-5}
      />

      <Line
        points={[
          [-215, 138],
          [-15, 138],
        ]}
        stroke={'#3f3020'}
        lineWidth={4}
      />
      <Circle
        position={[-215, 138]}
        size={28}
        fill={'#5f482c'}
        stroke={'#c0a577'}
        lineWidth={3}
      />
      <Circle
        position={[-15, 138]}
        size={28}
        fill={'#5f482c'}
        stroke={'#c0a577'}
        lineWidth={3}
      />
    </DossierPage>
  );
}

export interface EvidenceThreadProps extends NodeProps {
  points: [number, number][];
  color?: string;
  threadWidth?: number;
  pinSize?: number;
  pinStyle?: 'dot' | 'pushpin';
  start?: LineProps['start'];
  end?: LineProps['end'];
  lineRef?: LineProps['ref'];
}

export interface PushPinProps extends NodeProps {
  size?: number;
  color?: string;
  highlightOpacity?: number;
}

export function PushPin({
  size = 22,
  color = noirColors.red,
  highlightOpacity = 0.75,
  ...props
}: PushPinProps) {
  return (
    <Node {...props}>
      <Circle
        size={size}
        fill={color}
        shadowColor={'#000000aa'}
        shadowBlur={9}
      />
      <Circle
        size={size * 0.34}
        x={-size * 0.13}
        y={-size * 0.13}
        fill={'#e0a097'}
        opacity={highlightOpacity}
      />
    </Node>
  );
}

export function EvidenceThread({
  points,
  color = noirColors.red,
  threadWidth = 7,
  pinSize = 22,
  pinStyle = 'pushpin',
  start = 0,
  end = 1,
  lineRef,
  ...props
}: EvidenceThreadProps) {
  return (
    <Node {...props}>
      <Line
        ref={lineRef}
        points={points}
        stroke={color}
        lineWidth={threadWidth}
        lineCap={'round'}
        start={start}
        end={end}
        shadowColor={'#00000099'}
        shadowBlur={8}
      />
      {points.map(point => pinStyle === 'dot' ? (
        <Circle
          position={point}
          size={pinSize * 0.72}
          fill={color}
          shadowColor={'#000000aa'}
          shadowBlur={7}
        />
      ) : (
        <PushPin
          position={point}
          size={pinSize}
          color={color}
        />
      ))}
    </Node>
  );
}
