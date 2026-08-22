import {
  Circle,
  Img,
  Line,
  Node,
  Rect,
  RectProps,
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

import {
  BodyText,
  SubtitleText,
  TitleText,
} from '../common';
import noirDesk from '../assets/noir/noir-desk.png';
import paperTexture from '../assets/noir/paper-texture.png';

const noirColors = {
  background: '#050505',
  paper: '#d8ccb0',
  ink: '#191611',
  fadedInk: '#5d5548',
  lightText: '#eadfca',
  red: '#8d2424',
  ochre: '#80611f',
  shadow: '#000000cc',
} as const;

const fonts = {
  newspaper: 'Georgia, Times New Roman, serif',
  typewriter: 'Courier New, Consolas, monospace',
  stamp: 'Arial Black, Arial, sans-serif',
} as const;

const exceptionalSituations = [
  {
    area: 'Сохранение',
    text: 'Файл сохранения повреждён и не может быть прочитан',
  },
  {
    area: 'Сетевой API',
    text: 'Сервер вернул JSON, который нарушает заявленный формат',
  },
  {
    area: 'Ресурсы',
    text: 'Обязательный игровой ресурс отсутствует в сборке',
  },
  {
    area: 'Файловая система',
    text: 'Запись данных оборвалась из-за ошибки диска',
  },
] as const;

const situationPositions: [number, number][] = [
  [-410, -135],
  [410, -135],
  [-410, 175],
  [410, 175],
];

const situationRotations = [-2.2, 1.4, 1.1, -1.7] as const;

const pollCases = [
  {
    id: 'file-dialog-cancel',
    question: 'Пользователь отменил выбор файла',
    answer: 'Обычная ситуация',
    color: noirColors.ink,
  },
  {
    id: 'search-miss',
    question: 'Поиск не нашёл элемент',
    answer: 'Обычная ситуация',
    color: noirColors.ink,
  },
  {
    id: 'broken-config',
    question: 'Конфигурационный файл повреждён',
    answer: 'Исключительная ситуация',
    color: noirColors.red,
  },
  {
    id: 'server-unavailable',
    question: 'Сервер временно недоступен',
    answer: 'Зависит от контекста',
    color: noirColors.ochre,
  },
] as const;

const pollPositions: [number, number][] = [
  [-18, 25],
  [14, 38],
  [-10, 51],
  [16, 64],
];

const pollRotations = [-0.8, 0.7, -1.1, 0.9] as const;

interface NewspaperClippingProps extends RectProps {
  area: string;
  text: string;
}

function NewspaperClipping({
  area,
  text,
  ...props
}: NewspaperClippingProps) {
  return (
    <Rect
      width={760}
      height={260}
      fill={noirColors.paper}
      radius={3}
      clip
      shadowColor={noirColors.shadow}
      shadowBlur={28}
      shadowOffset={[14, 18]}
      {...props}
    >
      <Img
        src={paperTexture}
        width={760}
        height={260}
        opacity={0.88}
      />

      <Txt
        text={'ВЫРЕЗКА ИЗ ДЕЛА'}
        width={670}
        y={-101}
        fill={noirColors.fadedInk}
        fontFamily={fonts.typewriter}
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

      <Txt
        text={area.toUpperCase()}
        width={670}
        y={-43}
        fill={noirColors.ink}
        fontFamily={fonts.newspaper}
        fontSize={28}
        fontWeight={700}
        textAlign={'left'}
      />

      <Txt
        text={text}
        width={670}
        y={46}
        fill={noirColors.ink}
        fontFamily={fonts.newspaper}
        fontSize={32}
        lineHeight={42}
        textAlign={'left'}
        textWrap
      />
    </Rect>
  );
}

export default makeScene2D(function* (view) {
  const title = createRef<Txt>();
  const subtitle = createRef<Txt>();
  const situationLayer = createRef<Node>();
  const situationCards = createRefArray<Rect>();
  const pollCards = createRefArray<Rect>();
  const pollStamps = createRefArray<Rect>();
  const criterion = createRef<Node>();
  const criterionCards = createRefArray<Rect>();
  const criterionConclusion = createRef<Txt>();

  view.fill(noirColors.background);

  view.add(
    <>
      <Img
        src={noirDesk}
        width={1920}
        height={1080}
      />

      <Rect
        width={1920}
        height={1080}
        fill={'#000000'}
        opacity={0.12}
      />

      <TitleText
        ref={title}
        text={'Хроника происшествий'}
        y={-440}
        fill={noirColors.lightText}
        fontFamily={fonts.newspaper}
        fontSize={66}
        letterSpacing={1}
        shadowColor={'#000000'}
        shadowBlur={12}
        opacity={0}
      />

      <SubtitleText
        ref={subtitle}
        text={'Материалы из программных дел'}
        y={-355}
        fill={noirColors.lightText}
        fontFamily={fonts.typewriter}
        fontSize={28}
        letterSpacing={2}
        opacity={0}
      />

      <Node ref={situationLayer}>
        {exceptionalSituations.map((situation, index) => (
          <NewspaperClipping
            ref={situationCards}
            area={situation.area}
            text={situation.text}
            position={[
              situationPositions[index][0],
              situationPositions[index][1] - 70,
            ]}
            rotation={situationRotations[index] + 5}
            opacity={0}
            scale={0.9}
          />
        ))}
      </Node>

      {pollCases.map((pollCase, index) => (
        <Rect
          ref={pollCards}
          width={1400}
          height={420}
          position={[
            pollPositions[index][0] + (index % 2 === 0 ? -90 : 90),
            pollPositions[index][1] - 90,
          ]}
          fill={noirColors.paper}
          radius={4}
          clip
          rotation={pollRotations[index] + (index % 2 === 0 ? -5 : 5)}
          shadowColor={noirColors.shadow}
          shadowBlur={42}
          shadowOffset={[18, 24]}
          opacity={0}
          scale={0.93}
        >
          <Img
            src={paperTexture}
            width={1400}
            height={420}
            opacity={0.9}
          />

          <Txt
            text={`ДЕЛО № ${String(index + 1).padStart(2, '0')}  •  ПРОТОКОЛ`}
            width={1260}
            y={-165}
            fill={noirColors.fadedInk}
            fontFamily={fonts.typewriter}
            fontSize={22}
            letterSpacing={4}
            textAlign={'left'}
          />

          <Rect
            width={1260}
            height={3}
            y={-125}
            fill={noirColors.ink}
            opacity={0.7}
          />

          <BodyText
            text={pollCase.question}
            width={1180}
            y={-25}
            fill={noirColors.ink}
            fontFamily={fonts.newspaper}
            fontSize={50}
            fontWeight={700}
            textAlign={'center'}
            textWrap
          />

          <Rect
            ref={pollStamps}
            width={650}
            height={92}
            y={120}
            radius={7}
            stroke={pollCase.color}
            lineWidth={6}
            rotation={-7}
            opacity={0}
            scale={1.35}
          >
            <Txt
              text={pollCase.answer.toUpperCase()}
              fill={pollCase.color}
              fontFamily={fonts.stamp}
              fontSize={34}
              fontWeight={900}
              letterSpacing={2}
              textAlign={'center'}
            />
          </Rect>
        </Rect>
      ))}

      <Node
        ref={criterion}
        opacity={0}
      >
        <Rect
          ref={criterionCards}
          width={680}
          height={350}
          x={-390}
          y={20}
          fill={noirColors.paper}
          radius={3}
          clip
          rotation={-2}
          shadowColor={noirColors.shadow}
          shadowBlur={34}
          shadowOffset={[14, 18]}
          scale={0.9}
        >
          <Img
            src={paperTexture}
            width={680}
            height={350}
            opacity={0.9}
          />
          <Txt
            text={'КОНТРАКТ ФУНКЦИИ'}
            width={570}
            y={-92}
            fill={noirColors.ink}
            fontFamily={fonts.newspaper}
            fontSize={38}
            fontWeight={700}
            textAlign={'center'}
          />
          <Rect
            width={560}
            height={2}
            y={-52}
            fill={noirColors.ink}
          />
          <Txt
            text={'Какой результат функция обещает вызывающему коду?'}
            width={550}
            y={45}
            fill={noirColors.ink}
            fontFamily={fonts.typewriter}
            fontSize={31}
            lineHeight={42}
            textAlign={'center'}
            textWrap
          />
        </Rect>

        <Line
          points={[
            [-65, 20],
            [65, 20],
          ]}
          stroke={noirColors.red}
          lineWidth={7}
          shadowColor={'#00000099'}
          shadowBlur={8}
        />
        <Circle
          x={-65}
          y={20}
          size={22}
          fill={noirColors.red}
          shadowColor={'#000000aa'}
          shadowBlur={8}
        />
        <Circle
          x={65}
          y={20}
          size={22}
          fill={noirColors.red}
          shadowColor={'#000000aa'}
          shadowBlur={8}
        />

        <Rect
          ref={criterionCards}
          width={680}
          height={350}
          x={390}
          y={20}
          fill={noirColors.paper}
          radius={3}
          clip
          rotation={1.6}
          shadowColor={noirColors.shadow}
          shadowBlur={34}
          shadowOffset={[14, 18]}
          scale={0.9}
        >
          <Img
            src={paperTexture}
            width={680}
            height={350}
            opacity={0.9}
          />
          <Txt
            text={'КОНТЕКСТ ПРОГРАММЫ'}
            width={570}
            y={-92}
            fill={noirColors.ink}
            fontFamily={fonts.newspaper}
            fontSize={38}
            fontWeight={700}
            textAlign={'center'}
          />
          <Rect
            width={560}
            height={2}
            y={-52}
            fill={noirColors.ink}
          />
          <Txt
            text={'Может ли программа нормально продолжить эту операцию?'}
            width={550}
            y={45}
            fill={noirColors.ink}
            fontFamily={fonts.typewriter}
            fontSize={31}
            lineHeight={42}
            textAlign={'center'}
            textWrap
          />
        </Rect>

        <BodyText
          ref={criterionConclusion}
          text={'Одинаковое событие в разных функциях может означать разное'}
          width={1500}
          y={315}
          fill={noirColors.lightText}
          fontFamily={fonts.typewriter}
          fontSize={30}
          letterSpacing={1}
          textAlign={'center'}
          textWrap
          shadowColor={'#000000'}
          shadowBlur={10}
          opacity={0}
        />
      </Node>
    </>,
  );

  yield* beginSlide('ideal-situations');

  yield* all(
    title().opacity(1, 0.5),
    subtitle().opacity(1, 0.5),
    situationCards[0].position(situationPositions[0], 0.55),
    situationCards[0].rotation(situationRotations[0], 0.55),
    situationCards[0].opacity(1, 0.45),
    situationCards[0].scale(1, 0.55),
  );

  for (let index = 1; index < situationCards.length; index++) {
    yield* beginSlide(`ideal-situation-${index + 1}`);
    yield* all(
      situationCards[index].position(situationPositions[index], 0.55),
      situationCards[index].rotation(situationRotations[index], 0.55),
      situationCards[index].opacity(1, 0.45),
      situationCards[index].scale(1, 0.55),
    );
  }

  for (let index = 0; index < pollCases.length; index++) {
    const pollCase = pollCases[index];

    yield* beginSlide(`poll-${pollCase.id}-question`);

    if (index === 0) {
      yield* all(
        situationLayer().opacity(0, 0.35),
        title().opacity(0, 0.3),
        subtitle().opacity(0, 0.3),
      );

      title().text('Исключительная ситуация или нет?');
      subtitle().text('Изучите материалы и вынесите вердикт');
    }

    yield* all(
      title().opacity(1, 0.4),
      subtitle().opacity(1, 0.4),
      pollCards[index].position(pollPositions[index], 0.5),
      pollCards[index].opacity(1, 0.4),
      pollCards[index].scale(1, 0.5),
      pollCards[index].rotation(pollRotations[index], 0.5),
    );

    yield* beginSlide(`poll-${pollCase.id}-answer`);

    yield* all(
      pollStamps[index].opacity(0.88, 0.25),
      pollStamps[index].scale(1, 0.35),
      pollStamps[index].rotation(-2.5, 0.35),
    );
  }

  yield* beginSlide('ideal-criterion');

  yield* all(
    title().opacity(0, 0.3),
    subtitle().opacity(0, 0.3),
    ...pollCards.map(card => card.opacity(0, 0.3)),
  );

  title().text('Что считать исключительной ситуацией?');

  yield* all(
    title().opacity(1, 0.45),
    criterion().opacity(1, 0.45),
    sequence(
      0.15,
      ...criterionCards.map(card => card.scale(1, 0.45)),
    ),
  );

  yield* criterionConclusion().opacity(1, 0.45);

  yield* beginSlide('ideal-ready');
});
