import {Layout, makeScene2D, Node, Rect, Txt} from '@motion-canvas/2d';
import {
  all,
  beginSlide,
  createRef,
  createRefArray,
  sequence,
} from '@motion-canvas/core';

import {
  BodyText,
  colors,
  MediaPlaceholder,
  SubtitleText,
  TitleText,
} from '../common';
import eriarsLogo from '../assets/eriars-logo.png';

const planItems = [
  'Что такое исключения и зачем они нужны',
  'Синтаксис try, catch и throw',
  'Раскрутка стека',
  'Пример из реального проекта',
];

const aboutItems = [
  'Иван Макаров',
  'С 2021 работаю в игровой индустрии с UE5 и C++',
  'Обучаю разработчиков и являюсь старшим разработчиком команды Eriars',
];

export default makeScene2D(function* (view) {
  const title = createRef<Txt>();
  const subtitle = createRef<Txt>();
  const content = createRef<Node>();
  const planItemRefs = createRefArray<Txt>();
  const aboutItemRefs = createRefArray<Txt>();
  const aboutMedia = createRef<Rect>();

  view.fill(colors.background);

  // Постоянный каркас сцены. Содержимое слайдов добавляется в content.
  view.add(
    <>
      <TitleText
        ref={title}
        text={'Исключения в C++'}
        opacity={0}
        scale={0.85}
      />

      <SubtitleText
        ref={subtitle}
        text={'Обработка ошибок без потери контроля'}
        y={100}
        opacity={0}
      />

      <Node ref={content} />
    </>,
  );

  yield* beginSlide('title');

  yield* all(
    title().opacity(1, 0.8),
    title().scale(1, 0.8),
  );
  yield* subtitle().opacity(1, 0.6);

  yield* beginSlide('plan');

  const plan = (
    <Layout
      layout
      direction={'column'}
      alignItems={'center'}
      gap={20}
      y={80}
    >
      {planItems.map(text => (
        <BodyText
          ref={planItemRefs}
          text={`- ${text}`}
          opacity={0}
        />
      ))}
    </Layout>
  );

  content().add(plan);

  yield* all(
    title().y(-350, 0.8),
    subtitle().opacity(0, 0.4),
  );
  yield* sequence(
    0.18,
    ...planItemRefs.map(item => item.opacity(1, 0.45)),
  );

  yield* beginSlide('about');

  yield* all(
    title().opacity(0, 0.3),
    plan.opacity(0, 0.3),
  );
  plan.remove();

  const about = (
    <Layout
      layout
      width={1600}
      height={650}
      direction={'row'}
      alignItems={'center'}
      gap={50}
      x={40}
    >
      <Layout
        layout
        width={940}
        height={'100%'}
        direction={'column'}
        alignItems={'start'}
        justifyContent={'center'}
        gap={28}
      >
        <TitleText
          ref={aboutItemRefs}
          text={'Обо мне'}
          opacity={0}
        />

        <SubtitleText
          ref={aboutItemRefs}
          text={aboutItems[0]}
          width={900}
          textAlign={'left'}
          textWrap
          fontWeight={700}
          opacity={0}
        />

        {aboutItems.slice(1).map(text => (
          <BodyText
            ref={aboutItemRefs}
            text={text}
            width={900}
            textAlign={'left'}
            textWrap
            opacity={0}
          />
        ))}
      </Layout>

      <MediaPlaceholder
        ref={aboutMedia}
        src={eriarsLogo}
        opacity={0}
        scale={0.94}
      />
    </Layout>
  );

  content().add(about);

  yield* all(
    about.x(0, 0.55),
    sequence(
      0.14,
      ...aboutItemRefs.map(item => item.opacity(1, 0.45)),
    ),
    aboutMedia().opacity(1, 0.5),
    aboutMedia().scale(1, 0.5),
  );

  // При выбранном соглашении beginSlide стоит перед анимацией. Эта точка
  // удерживает готовый слайд знакомства до следующего нажатия.
  yield* beginSlide('about-ready');
});
