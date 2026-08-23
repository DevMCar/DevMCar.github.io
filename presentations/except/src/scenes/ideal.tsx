import {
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

import {
  BlindsShadow,
  BlurredArticleText,
  CoffeeStain,
  EvidenceMark,
  EvidenceThread,
  NewspaperClipping,
  NewspaperSheet,
  NewspaperText,
  NoirBackground,
  TypewriterText,
  noirColors,
  noirFonts as fonts,
} from '../noir';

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
    color: noirColors.green,
    position: [-490, 20] as [number, number],
    width: 410,
    height: 82,
    labelOffset: [-20, 68] as [number, number],
    rotation: -1.8,
  },
  {
    id: 'search-miss',
    question: 'Поиск не нашёл элемент',
    answer: 'Обычная ситуация',
    color: noirColors.green,
    position: [0, -105] as [number, number],
    width: 410,
    height: 82,
    labelOffset: [45, 67] as [number, number],
    rotation: 1.3,
  },
  {
    id: 'broken-config',
    question: 'Конфигурационный файл повреждён',
    answer: 'Исключительная ситуация',
    color: noirColors.red,
    position: [490, 20] as [number, number],
    width: 410,
    height: 112,
    labelOffset: [-35, 86] as [number, number],
    rotation: -1.2,
  },
  {
    id: 'server-unavailable',
    question: 'Сервер временно недоступен',
    answer: 'Зависит от контекста',
    color: noirColors.ochre,
    position: [0, 120] as [number, number],
    width: 410,
    height: 82,
    labelOffset: [35, 67] as [number, number],
    rotation: 1.7,
  },
] as const;

export default makeScene2D(function* (view) {
  const title = createRef<Txt>();
  const subtitle = createRef<Txt>();
  const situationLayer = createRef<Node>();
  const situationCards = createRefArray<Rect>();
  const pollNewspaper = createRef<Rect>();
  const pollMarks = createRefArray<Node>();
  const criterion = createRef<Node>();
  const criterionCards = createRefArray<Rect>();
  const criterionConclusion = createRef<Txt>();

  view.fill(noirColors.background);

  view.add(
    <>
      <NoirBackground />

      <Txt
        ref={title}
        text={'Хроника происшествий'}
        y={-440}
        fill={noirColors.lightText}
        fontFamily={fonts.newspaper}
        fontSize={66}
        fontWeight={700}
        letterSpacing={1}
        shadowColor={'#000000'}
        shadowBlur={12}
        opacity={0}
      />

      <Txt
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

      <NewspaperSheet
        ref={pollNewspaper}
        width={1540}
        height={700}
        y={70}
        rotation={-2.8}
        shadowBlur={46}
        shadowOffset={[20, 25]}
        opacity={0}
        scale={0.94}
      >
        <NewspaperText
          text={'ПРОГРАММНЫЙ ВЕСТНИК'}
          width={1380}
          y={-291}
          fontSize={58}
          fontWeight={700}
          letterSpacing={3}
          textAlign={'center'}
        />
        <Rect
          width={1380}
          height={4}
          y={-248}
          fill={noirColors.ink}
        />
        <TypewriterText
          text={'СПЕЦИАЛЬНЫЙ ВЫПУСК  •  ПРОИСШЕСТВИЯ В КОДЕ  •  № 04'}
          width={1380}
          y={-222}
          fontSize={18}
          letterSpacing={2}
          textAlign={'center'}
        />

        <Rect
          width={2}
          height={445}
          x={-245}
          y={48}
          fill={noirColors.ink}
          opacity={0.35}
        />
        <Rect
          width={2}
          height={445}
          x={245}
          y={48}
          fill={noirColors.ink}
          opacity={0.35}
        />

        <NewspaperText
          text={'ПОВСЕДНЕВНЫЕ ДЕЙСТВИЯ'}
          width={410}
          x={-490}
          y={-176}
          fontSize={23}
          fontWeight={700}
          textAlign={'left'}
        />
        <BlurredArticleText
          text={'Редакция продолжает наблюдать за работой приложений. Пользователь открывает окна, выбирает команды и меняет параметры системы.'}
          width={410}
          x={-490}
          y={-100}
        />
        <BlurredArticleText
          text={'Продолжение материала рассказывает о штатных ветках программы, возврате пустого результата и повторении обычных операций.'}
          width={410}
          x={-490}
          y={120}
        />

        <NewspaperText
          text={'ОТЧЁТЫ И НАБЛЮДЕНИЯ'}
          width={410}
          y={-176}
          fontSize={23}
          fontWeight={700}
          textAlign={'left'}
        />
        <BlurredArticleText
          text={'По сведениям отдела качества, большинство операций завершается предсказуемо. Система сообщает результат вызывающему коду.'}
          width={410}
          y={-18}
        />
        <BlurredArticleText
          text={'В остальных разделах выпуска рассматриваются повторные запросы, локальные настройки и обработка результатов.'}
          width={410}
          y={220}
        />

        <NewspaperText
          text={'СРОЧНО В НОМЕР'}
          width={410}
          x={490}
          y={-176}
          fontSize={23}
          fontWeight={700}
          textAlign={'left'}
        />
        <BlurredArticleText
          text={'Новые версии сервисов проходят проверку перед выпуском. Форматы данных сверяются с опубликованными соглашениями.'}
          width={410}
          x={490}
          y={-100}
        />
        <BlurredArticleText
          text={'После обнаружения события программа должна решить, может ли текущая операция быть продолжена без нарушения контракта.'}
          width={410}
          x={490}
          y={120}
        />

        <CoffeeStain
          x={535}
          y={235}
          size={190}
          rotation={-12}
          opacity={0.78}
        />

        {pollCases.map(pollCase => (
            <Node position={pollCase.position}>
              <NewspaperText
                text={pollCase.question}
                width={pollCase.width - 20}
                fontSize={27}
                fontWeight={700}
                lineHeight={33}
                textAlign={'left'}
                textWrap
              />

              <EvidenceMark
                ref={pollMarks}
                width={pollCase.width}
                height={pollCase.height}
                label={pollCase.answer}
                color={pollCase.color}
                labelOffset={pollCase.labelOffset}
                markRotation={pollCase.rotation}
                opacity={0}
                scale={0.82}
              />
            </Node>
        ))}
      </NewspaperSheet>

      <Node
        ref={criterion}
        opacity={0}
      >
        <NewspaperSheet
          ref={criterionCards}
          width={680}
          height={350}
          x={-390}
          y={20}
          rotation={-2}
          shadowBlur={34}
          shadowOffset={[14, 18]}
          scale={0.9}
        >
          <NewspaperText
            text={'КОНТРАКТ ФУНКЦИИ'}
            width={570}
            y={-92}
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
          <TypewriterText
            text={'Какой результат функция обещает вызывающему коду?'}
            width={550}
            y={45}
            fill={noirColors.ink}
            fontSize={31}
            lineHeight={42}
            textAlign={'center'}
            textWrap
          />
        </NewspaperSheet>

        <EvidenceThread
          points={[
            [-65, 20],
            [65, 20],
          ]}
          color={noirColors.red}
        />

        <NewspaperSheet
          ref={criterionCards}
          width={680}
          height={350}
          x={390}
          y={20}
          rotation={1.6}
          shadowBlur={34}
          shadowOffset={[14, 18]}
          scale={0.9}
        >
          <NewspaperText
            text={'КОНТЕКСТ ПРОГРАММЫ'}
            width={570}
            y={-92}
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
          <TypewriterText
            text={'Может ли программа нормально продолжить эту операцию?'}
            width={550}
            y={45}
            fill={noirColors.ink}
            fontSize={31}
            lineHeight={42}
            textAlign={'center'}
            textWrap
          />
        </NewspaperSheet>

        <Txt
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

      <BlindsShadow width={1920} height={1080} />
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

  yield* beginSlide('poll');

  yield* all(
    situationLayer().opacity(0, 0.35),
    title().opacity(0, 0.3),
    subtitle().opacity(0, 0.3),
  );

  title().text('Исключительная ситуация или нет?');
  subtitle().text('Изучите материалы и вынесите вердикт');

  yield* all(
    title().opacity(1, 0.4),
    subtitle().opacity(1, 0.4),
    pollNewspaper().opacity(1, 0.45),
    pollNewspaper().scale(1, 0.55),
    pollNewspaper().rotation(-0.6, 0.55),
  );

  for (let index = 0; index < pollCases.length; index++) {
    const pollCase = pollCases[index];

    yield* beginSlide(`poll-${pollCase.id}-answer`);

    yield* all(
      pollMarks[index].opacity(0.95, 0.25),
      pollMarks[index].scale(1, 0.4),
    );
  }

  yield* beginSlide('ideal-criterion');

  yield* all(
    title().opacity(0, 0.3),
    subtitle().opacity(0, 0.3),
    pollNewspaper().opacity(0, 0.3),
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
