import {
  Code,
  CodeProps,
  LezerHighlighter,
  Rect,
  RectProps,
  TxtProps,
  withDefaults,
} from '@motion-canvas/2d';
import {parser} from '@lezer/cpp';

import {
  NewspaperSheet,
  RubberStamp,
  TypewriterText,
  noirColors,
} from './noir';

const cppHighlighter = new LezerHighlighter(parser);

export const CppCode = withDefaults(Code, {
  fill: '#eadfca',
  fontFamily: 'JetBrains Mono, Consolas, monospace',
  fontSize: 34,
  highlighter: cppHighlighter,
});

export interface CppEvidenceCardProps extends RectProps {
  title: string;
  code: string;
  caseNumber: string;
  codeFontSize?: number;
  titleOpacity?: number;
  stampRotation?: number;
  codeRef?: CodeProps['ref'];
  titleRef?: TxtProps['ref'];
}

export function CppEvidenceCard({
  title,
  code,
  caseNumber,
  codeFontSize = 20,
  titleOpacity = 1,
  stampRotation = -5,
  codeRef,
  titleRef,
  ...props
}: CppEvidenceCardProps) {
  return (
    <NewspaperSheet
      width={760}
      height={360}
      {...props}
    >
      <TypewriterText
        ref={titleRef}
        text={title}
        x={-72}
        y={-146}
        width={560}
        height={42}
        fill={noirColors.ink}
        fontSize={24}
        fontWeight={700}
        letterSpacing={2}
        textAlign={'left'}
        opacity={titleOpacity}
      />

      <RubberStamp
        text={caseNumber}
        width={128}
        height={52}
        x={286}
        y={-144}
        rotation={stampRotation}
        lineWidth={4}
      />

      <Rect
        width={724}
        height={286}
        y={28}
        fill={'#10110f'}
        radius={3}
        clip
        shadowColor={'#00000088'}
        shadowBlur={10}
      >
        <CppCode
          ref={codeRef}
          code={code}
          width={650}
          fontSize={codeFontSize}
        />
      </Rect>
    </NewspaperSheet>
  );
}
