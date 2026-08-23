import {
  Code,
  Line,
  Node,
  Rect,
  Txt,
  lines,
  makeScene2D,
} from '@motion-canvas/2d';
import {
  all,
  beginSlide,
  createRef,
  createRefArray,
  sequence,
} from '@motion-canvas/core';

import {CppEvidenceCard} from '../common';
import {
  BlindsShadow,
  EvidenceBoard,
  EvidenceCaption,
  EvidenceThread,
  NewspaperSheet,
  NewspaperText,
  NoirBackground,
  PushPin,
  TypewriterText,
  noirColors,
} from '../noir';

const functionCases = [
  {
    id: 'A',
    title: 'A  •  startGame',
    position: [-430, -155] as [number, number],
    rotation: -1.6,
    fontSize: 21,
    code: `\
void startGame() {
    try {
        loadLevel("intro");
    } catch (const TextureError& error) {
        showError(error.what());
    }
}`,
  },
  {
    id: 'B',
    title: 'B  •  loadLevel',
    position: [430, -155] as [number, number],
    rotation: 1.3,
    fontSize: 22,
    code: `\
void loadLevel(std::string_view name) {
    Level level{name};
    loadAssets(level);
}`,
  },
  {
    id: 'C',
    title: 'C  •  loadAssets',
    position: [-430, 210] as [number, number],
    rotation: 1.1,
    fontSize: 22,
    code: `\
void loadAssets(const Level& level) {
    loadTexture(level.texturePath());
}`,
  },
  {
    id: 'D',
    title: 'D  •  loadTexture',
    position: [430, 210] as [number, number],
    rotation: -1.5,
    fontSize: 19,
    code: `\
Texture loadTexture(std::string_view path) {
    File file{path};
    if (!file.isOpen())
        throw TextureError{path};
    return decodeTexture(file);
}`,
  },
] as const;

const callConnections: [number, number][][] = [
  [
    [-155, -155],
    [0, -205],
    [155, -155],
  ],
  [
    [430, -25],
    [0, 35],
    [-430, 80],
  ],
  [
    [-155, 210],
    [0, 165],
    [155, 210],
  ],
];

export default makeScene2D(function* (view) {
  const titleSheet = createRef<Rect>();
  const cards = createRefArray<Rect>();
  const codes = createRefArray<Code>();
  const threadGroups = createRefArray<Node>();
  const threadLines = createRefArray<Line>();
  const focusNote = createRef<Rect>();
  const focusNoteText = createRef<Txt>();

  view.fill(noirColors.background);

  view.add(
    <>
      <NoirBackground darkness={0.18} />
      <EvidenceBoard width={1810} height={1010} />

      <NewspaperSheet
        ref={titleSheet}
        width={1100}
        height={125}
        y={-390}
        rotation={-0.8}
        opacity={0}
        scale={0.9}
      >
        <TypewriterText
          text={'ДЕЛО № 05  •  ЦЕПОЧКА ВЫЗОВОВ'}
          width={940}
          y={-37}
          fill={noirColors.fadedInk}
          fontSize={16}
          fontWeight={700}
          letterSpacing={4}
          textAlign={'left'}
        />
        <NewspaperText
          text={'ГДЕ ВОЗНИКЛА ОШИБКА — И ГДЕ ЕЁ ОБРАБОТАТЬ?'}
          width={940}
          y={18}
          fontSize={34}
          fontWeight={700}
          textAlign={'center'}
        />
        {[-465, 465].map(x => (
          <PushPin x={x} y={-50} size={22} />
        ))}
      </NewspaperSheet>

      {functionCases.map(functionCase => (
        <CppEvidenceCard
          ref={cards}
          title={functionCase.title}
          code={functionCase.code}
          codeRef={codes}
          codeFontSize={functionCase.fontSize}
          caseNumber={functionCase.id}
          position={functionCase.position}
          rotation={functionCase.rotation}
          opacity={0}
          scale={0.62}
        />
      ))}

      {callConnections.map(points => (
        <EvidenceThread
          ref={threadGroups}
          lineRef={threadLines}
          points={points}
          pinSize={17}
          threadWidth={5}
          opacity={0}
          end={0}
        />
      ))}

      <EvidenceCaption
        ref={focusNote}
        textRef={focusNoteText}
        text={'throw — сигнал об исключительной ситуации'}
        width={1000}
        height={105}
        y={350}
        rotation={-1.2}
        opacity={0}
        scale={0.92}
      />

      <BlindsShadow width={1920} height={1080} />
    </>,
  );

  yield* beginSlide('example-call-chain');

  yield* all(
    titleSheet().opacity(1, 0.45),
    titleSheet().scale(1, 0.5),
    sequence(
      0.12,
      ...cards.map(card => all(
        card.opacity(1, 0.4),
        card.scale(0.72, 0.5),
      )),
    ),
  );
  yield* sequence(
    0.16,
    ...threadLines.map((line, index) => all(
      threadGroups[index].opacity(1, 0.15),
      line.end(1, 0.55),
    )),
  );

  yield* beginSlide('example-throw');

  cards[3].zIndex(10);
  focusNoteText().text('throw — сигнал об исключительной ситуации');

  yield* all(
    cards[3].position([0, 45], 0.6),
    cards[3].rotation(0, 0.6),
    cards[3].scale(1.08, 0.6),
    codes[3].selection(lines(3), 0.45),
    focusNote().opacity(0.9, 0.45),
    focusNote().scale(1, 0.45),
    ...cards.slice(0, 3).map(card => card.opacity(0.1, 0.4)),
    ...threadGroups.map(thread => thread.opacity(0.12, 0.35)),
  );

  yield* beginSlide('example-handler');

  yield* focusNote().opacity(0, 0.2);
  focusNoteText().text('try / catch — обработчик находится в функции startGame');
  cards[3].zIndex(0);
  cards[0].zIndex(10);

  yield* all(
    codes[3].selection(lines(0, Infinity), 0.3),
    cards[3].position(functionCases[3].position, 0.55),
    cards[3].rotation(functionCases[3].rotation, 0.55),
    cards[3].scale(0.72, 0.55),
    cards[0].position([0, 45], 0.6),
    cards[0].rotation(0, 0.6),
    cards[0].scale(1.08, 0.6),
    cards[0].opacity(1, 0.4),
    codes[0].selection([lines(1), lines(3, 5)], 0.45),
    focusNote().opacity(0.9, 0.45),
    cards[1].opacity(0.1, 0.4),
    cards[2].opacity(0.1, 0.4),
    cards[3].opacity(0.1, 0.4),
  );

  yield* beginSlide('example-ready');
});
