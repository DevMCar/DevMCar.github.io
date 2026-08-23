import {
  Circle,
  Line,
  Node,
  Rect,
  Txt,
  makeScene2D,
} from '@motion-canvas/2d';
import {
  all,
  beginSlide,
  createRef,
  createRefArray,
  sequence,
} from '@motion-canvas/core';

import eriarsLogo from '../assets/eriars-logo.png';
import {
  BlindsShadow,
  DossierPage,
  EvidenceBoard,
  EvidencePhoto,
  EvidenceThread,
  NewspaperSheet,
  NewspaperText,
  NoirBackground,
  PushPin,
  RoundSeal,
  RubberStamp,
  TypewriterText,
  noirColors,
  noirFonts,
} from '../noir';

const planItems = [
  {
    text: 'Что такое исключения и зачем они нужны',
    position: [-500, -95] as [number, number],
    pin: [-500, -170] as [number, number],
    rotation: -2.2,
  },
  {
    text: 'Синтаксис try, catch и throw',
    position: [475, -75] as [number, number],
    pin: [475, -150] as [number, number],
    rotation: 1.6,
  },
  {
    text: 'Раскрутка стека',
    position: [-430, 215] as [number, number],
    pin: [-430, 140] as [number, number],
    rotation: 1.4,
  },
  {
    text: 'Пример из реального проекта',
    position: [485, 225] as [number, number],
    pin: [485, 150] as [number, number],
    rotation: -1.8,
  },
] as const;

const planThreadPoints: [number, number][] = [
  [0, -225],
  ...planItems.map(item => item.pin),
];

const dossierFields = [
  ['ИМЯ', 'Иван Макаров'],
  ['СТАЖ', 'игровая индустрия с 2021 года'],
  ['СПЕЦИАЛИЗАЦИЯ', 'C++ / Unreal Engine 5'],
  ['ДОЛЖНОСТЬ', 'старший разработчик Eriars'],
  ['ДЕЯТЕЛЬНОСТЬ', 'обучение разработчиков'],
] as const;

export default makeScene2D(function* (view) {
  const titleSheet = createRef<Rect>();
  const subtitle = createRef<Txt>();
  const planLayer = createRef<Node>();
  const planNotes = createRefArray<Rect>();
  const planThreadGroups = createRefArray<Node>();
  const planThreads = createRefArray<Line>();
  const aboutDossier = createRef<Rect>();
  const aboutItemRefs = createRefArray<Txt>();
  const aboutMedia = createRef<Rect>();
  const aboutStamp = createRef<Rect>();
  const aboutSeal = createRef<Circle>();
  const signature = createRef<Txt>();

  view.fill(noirColors.background);

  view.add(
    <>
      <NoirBackground darkness={0.18} />
      <EvidenceBoard width={1810} height={1010} />

      <NewspaperSheet
        ref={titleSheet}
        width={1180}
        height={230}
        y={-650}
        rotation={-4}
        opacity={0}
        scale={0.86}
      >
        <TypewriterText
          text={'УЧЕБНОЕ ДЕЛО № 01  •  ЯЗЫК C++'}
          width={1010}
          y={-82}
          fontSize={17}
          letterSpacing={4}
          textAlign={'left'}
        />
        <Rect
          width={1010}
          height={3}
          y={-55}
          fill={noirColors.ink}
          opacity={0.75}
        />
        <NewspaperText
          text={'ИСКЛЮЧЕНИЯ В C++'}
          width={1010}
          y={-5}
          fontSize={65}
          fontWeight={700}
          letterSpacing={2}
          textAlign={'center'}
        />
        <TypewriterText
          ref={subtitle}
          text={'Обработка ошибок без потери контроля'}
          width={930}
          y={66}
          fill={noirColors.ink}
          fontSize={22}
          fontWeight={700}
          letterSpacing={2}
          textAlign={'center'}
          opacity={0}
        />
        <RubberStamp
          text={'C++'}
          width={150}
          height={58}
          x={455}
          y={68}
          rotation={-8}
        />

        {[-490, 490].map(x => (
          <PushPin
            x={x}
            y={-105}
            size={25}
            color={noirColors.red}
            highlightOpacity={0.78}
          />
        ))}
      </NewspaperSheet>

      <Node ref={planLayer}>
        {planItems.map((item, index) => (
          <NewspaperSheet
            ref={planNotes}
            width={610}
            height={150}
            position={item.position}
            rotation={item.rotation}
            opacity={0}
            scale={0.82}
          >
            <TypewriterText
              text={`ДЕЛО № ${String(index + 1).padStart(2, '0')}`}
              width={520}
              y={-49}
              fill={noirColors.fadedInk}
              fontSize={15}
              fontWeight={700}
              letterSpacing={4}
              textAlign={'left'}
            />
            <Rect
              width={520}
              height={2}
              y={-27}
              fill={noirColors.ink}
              opacity={0.45}
            />
            <NewspaperText
              text={item.text}
              width={520}
              y={22}
              fill={noirColors.ink}
              fontSize={27}
              fontWeight={700}
              lineHeight={36}
              textAlign={'center'}
              textWrap
            />
          </NewspaperSheet>
        ))}

        {planItems.map((_, index) => (
          <EvidenceThread
            ref={planThreadGroups}
            lineRef={planThreads}
            points={[
              planThreadPoints[index],
              planThreadPoints[index + 1],
            ]}
            pinStyle={'pushpin'}
            threadWidth={5}
            pinSize={18}
            opacity={0}
            end={0}
          />
        ))}
      </Node>

      <DossierPage
        ref={aboutDossier}
        width={1500}
        height={800}
        y={55}
        folderColor={'#947043'}
        tabWidth={320}
        rotation={-4}
        opacity={0}
        scale={0.92}
      >
        <RubberStamp
          ref={aboutStamp}
          text={'ДОСЬЕ № 21'}
          width={650}
          height={132}
          x={225}
          y={-245}
          rotation={-8}
          opacity={0}
        />

        <EvidencePhoto
          ref={aboutMedia}
          src={eriarsLogo}
          caption={'КОМАНДА ERIARS'}
          width={350}
          height={245}
          x={-490}
          y={-220}
          rotation={-6}
          opacity={0}
          scale={0.9}
        />

        <TypewriterText
          ref={aboutItemRefs}
          text={'АНКЕТНЫЕ ДАННЫЕ'}
          width={800}
          x={230}
          y={-105}
          fill={noirColors.ink}
          fontSize={22}
          fontWeight={700}
          letterSpacing={4}
          textAlign={'left'}
          opacity={0}
        />
        <Rect
          width={820}
          height={3}
          x={200}
          y={-72}
          fill={noirColors.ink}
          opacity={0.55}
        />

        {dossierFields.map(([label, value], index) => (
          <TypewriterText
            ref={aboutItemRefs}
            text={`${label.padEnd(16, ' ')}:  ${value}`}
            width={1160}
            x={30}
            y={-28 + index * 61}
            fill={noirColors.ink}
            fontSize={27}
            textAlign={'left'}
            opacity={0}
          />
        ))}

        <RoundSeal
          ref={aboutSeal}
          size={178}
          topText={'КОМАНДА ERIARS'}
          bottomText={'РАЗРАБОТКА'}
          monogram={'E'}
          x={525}
          y={270}
          rotation={11}
          color={noirColors.ink}
          opacity={0}
          scale={1.25}
        />
        <Txt
          ref={signature}
          text={'И. Макаров'}
          x={245}
          y={292}
          fill={noirColors.ink}
          fontFamily={noirFonts.handwritten}
          fontSize={43}
          rotation={-5}
          opacity={0}
        />
        <Rect
          width={420}
          height={2}
          x={245}
          y={325}
          fill={noirColors.ink}
          opacity={0.5}
        />
      </DossierPage>

      <BlindsShadow width={1920} height={1080} />
    </>,
  );

  yield* beginSlide('title');

  yield* all(
    titleSheet().opacity(1, 0.65),
    titleSheet().y(-340, 0.75),
    titleSheet().scale(1, 0.75),
    titleSheet().rotation(-1.2, 0.75),
  );
  yield* subtitle().opacity(1, 0.5);

  yield* beginSlide('plan');

  yield* sequence(
    0.22,
    ...planNotes.map((note, index) => all(
      note.opacity(1, 0.35),
      note.scale(1, 0.45),
      planThreadGroups[index].opacity(1, 0.12),
      planThreads[index].end(1, 0.55),
    )),
  );

  yield* beginSlide('about');

  yield* all(
    titleSheet().opacity(0, 0.3),
    planLayer().opacity(0, 0.3),
  );

  yield* all(
    aboutDossier().opacity(1, 0.45),
    aboutDossier().scale(1, 0.55),
    aboutDossier().rotation(-0.8, 0.55),
    aboutStamp().opacity(0.9, 0.35),
    aboutMedia().opacity(1, 0.45),
    aboutMedia().scale(1, 0.5),
    sequence(
      0.1,
      ...aboutItemRefs.map(item => item.opacity(1, 0.35)),
    ),
  );
  yield* all(
    aboutSeal().opacity(0.76, 0.3),
    aboutSeal().scale(1, 0.4),
    signature().opacity(0.9, 0.35),
  );

  yield* beginSlide('about-ready');
});
