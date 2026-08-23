import {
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
  createSignal,
  sequence,
} from '@motion-canvas/core';

import {
  BlurredArticleText,
  BlindsShadow,
  DossierFolder,
  EvidenceEnvelope,
  EvidenceMark,
  EvidenceThread,
  MarkerHighlight,
  NewspaperClipping,
  NewspaperSheet,
  NewspaperText,
  NoirBackground,
  RoundSeal,
  RubberStamp,
  TypewriterText,
  WaxSeal,
  noirColors,
  noirFonts,
} from '../noir';

export default makeScene2D(function* (view) {
  const title = createRef<Txt>();
  const subtitle = createRef<Txt>();
  const mainPaper = createRef<Rect>();
  const clippings = createRefArray<Rect>();
  const marks = createRefArray<Node>();
  const threadGroups = createRefArray<Node>();
  const threadLines = createRefArray<Line>();
  const documentLayer = createRef<Node>();
  const dossier = createRef<Rect>();
  const envelope = createRef<Rect>();
  const markerProgress = createSignal(0);

  view.fill(noirColors.background);

  view.add(
    <>
      <NoirBackground darkness={0.2} />

      <Txt
        ref={title}
        text={'NOIR LAB'}
        y={-465}
        fill={noirColors.lightText}
        fontFamily={noirFonts.newspaper}
        fontSize={60}
        fontWeight={700}
        letterSpacing={8}
        shadowColor={'#000000'}
        shadowBlur={14}
        opacity={0}
      />
      <TypewriterText
        ref={subtitle}
        text={'Временный стенд компонентов • не часть урока'}
        y={-405}
        fill={noirColors.lightText}
        fontSize={22}
        letterSpacing={2}
        opacity={0}
      />

      <NewspaperSheet
        ref={mainPaper}
        width={950}
        height={680}
        x={-360}
        y={75}
        rotation={-2.2}
        opacity={0}
        scale={0.92}
      >
        <TypewriterText
          text={'АРХИВ РЕДАКЦИИ  •  ДОСЬЕ № 17'}
          width={820}
          y={-290}
          fontSize={17}
          letterSpacing={3}
          textAlign={'left'}
        />
        <Rect
          width={820}
          height={3}
          y={-255}
          fill={noirColors.ink}
          opacity={0.75}
        />

        <MarkerHighlight
          points={[
            [-380, -203],
            [-205, -198],
            [-15, -205],
            [185, -197],
            [375, -202],
          ]}
          thickness={58}
          end={markerProgress}
        />
        <NewspaperText
          text={'НЕОБЪЯСНИМЫЕ СОБЫТИЯ В КОДЕ'}
          width={820}
          y={-205}
          fontSize={42}
          fontWeight={700}
          textAlign={'center'}
        />

        <BlurredArticleText
          text={'Редакция получила новые сведения о работе системы. Большая часть операций завершилась штатно, однако некоторые сообщения требуют дополнительного изучения.'}
          width={370}
          x={-215}
          y={-105}
        />
        <BlurredArticleText
          text={'Специалисты проверяют журналы, параметры запуска и состояние внешних ресурсов. Материалы будут добавлены к делу после повторной проверки.'}
          width={370}
          x={215}
          y={-105}
        />
        <BlurredArticleText
          text={'Наблюдение продолжается. Все найденные связи отмечаются непосредственно на документах и сопоставляются с контрактами функций.'}
          width={370}
          x={-215}
          y={210}
        />
        <BlurredArticleText
          text={'Дополнительные показания поступят после анализа поведения программы в различных сценариях и окружениях.'}
          width={370}
          x={215}
          y={225}
        />

        <NewspaperText
          text={'Функция вернула пустой результат'}
          width={390}
          x={-210}
          y={30}
          fontSize={28}
          fontWeight={700}
          lineHeight={34}
          textAlign={'left'}
          textWrap
        />
        <EvidenceMark
          ref={marks}
          width={410}
          height={76}
          x={-210}
          y={30}
          label={'обычная ситуация'}
          color={noirColors.green}
          labelOffset={[30, 65]}
          markRotation={-1.8}
          opacity={0}
          scale={0.84}
        />

        <NewspaperText
          text={'Обязательный ресурс повреждён'}
          width={390}
          x={210}
          y={95}
          fontSize={28}
          fontWeight={700}
          lineHeight={34}
          textAlign={'left'}
          textWrap
        />
        <EvidenceMark
          ref={marks}
          width={410}
          height={76}
          x={210}
          y={95}
          label={'исключительная ситуация'}
          color={noirColors.red}
          labelOffset={[-10, 66]}
          markRotation={1.5}
          opacity={0}
          scale={0.84}
        />
      </NewspaperSheet>

      <NewspaperClipping
        ref={clippings}
        area={'Сетевой отчёт'}
        text={'Формат ответа не совпал с контрактом API'}
        x={525}
        y={-145}
        rotation={2.5}
        scale={0.72}
        opacity={0}
      />
      <NewspaperClipping
        ref={clippings}
        area={'Журнал системы'}
        text={'Операция прервана после ошибки диска'}
        x={510}
        y={220}
        rotation={-1.4}
        scale={0.72}
        opacity={0}
      />

      <EvidenceThread
        ref={threadGroups}
        lineRef={threadLines}
        points={[
          [-570, 105],
          [120, -40],
          [345, -145],
        ]}
        end={0}
        opacity={0}
      />
      <EvidenceThread
        ref={threadGroups}
        lineRef={threadLines}
        points={[
          [-150, 170],
          [110, 300],
          [340, 220],
        ]}
        pinStyle={'dot'}
        end={0}
        opacity={0}
      />

      <Node ref={documentLayer} opacity={0}>
        <DossierFolder
          ref={dossier}
          title={'ДОСЬЕ № 17'}
          subtitle={'ИСКЛЮЧЕНИЯ • ОШИБКИ • ПОКАЗАНИЯ'}
          stamp={'СЕКРЕТНО'}
          x={-390}
          y={75}
          rotation={-7}
          scale={0.86}
        />
        <EvidenceEnvelope
          ref={envelope}
          recipient={'КОМИТЕТУ ПО РАССЛЕДОВАНИЮ'}
          note={'ВСКРЫТЬ ПОСЛЕ ПРОВЕРКИ КОНТРАКТА'}
          x={390}
          y={75}
          rotation={8}
          scale={0.86}
        />
        <EvidenceThread
          points={[
            [-95, 20],
            [0, -65],
            [105, 18],
          ]}
          pinStyle={'pushpin'}
          threadWidth={6}
        />
        <RubberStamp
          text={'Проверено'}
          width={270}
          height={72}
          x={-265}
          y={342}
          rotation={-5}
          color={noirColors.green}
        />
        <RubberStamp
          text={'Отклонено'}
          width={270}
          height={72}
          x={50}
          y={342}
          rotation={4}
          color={noirColors.red}
        />
        <RoundSeal
          size={145}
          topText={'АРХИВ УЛИК'}
          bottomText={'УЧТЕНО'}
          monogram={'A'}
          x={690}
          y={-190}
          rotation={12}
          color={noirColors.fadedInk}
        />
        <WaxSeal size={78} monogram={'C'} x={700} y={300} />
      </Node>

      <BlindsShadow
        x={0}
        y={0}
        width={1920}
        height={1080}
      />
    </>,
  );

  yield* beginSlide('temp-noir-board');

  yield* all(
    title().opacity(1, 0.45),
    subtitle().opacity(0.8, 0.45),
    mainPaper().opacity(1, 0.5),
    mainPaper().scale(1, 0.55),
    sequence(
      0.16,
      ...clippings.map(clipping => all(
        clipping.opacity(1, 0.4),
        clipping.scale(0.78, 0.45),
      )),
    ),
  );

  yield* beginSlide('temp-marker-highlight');
  yield* markerProgress(1, 0.9);

  yield* beginSlide('temp-connections');
  yield* sequence(
    0.18,
    ...threadLines.map((line, index) => all(
      threadGroups[index].opacity(1, 0.2),
      line.end(1, 0.75),
    )),
  );

  yield* beginSlide('temp-marks');
  yield* sequence(
    0.18,
    ...marks.map(mark => all(
      mark.opacity(0.95, 0.25),
      mark.scale(1, 0.4),
    )),
  );

  yield* beginSlide('temp-documents');
  yield* all(
    title().opacity(0, 0.25),
    subtitle().opacity(0, 0.25),
    mainPaper().opacity(0, 0.35),
    ...clippings.map(clipping => clipping.opacity(0, 0.3)),
    ...threadGroups.map(thread => thread.opacity(0, 0.3)),
  );

  title().text('АРХИВ УЛИК');
  subtitle().text('Конверты • досье • печати • крепления');

  yield* all(
    title().opacity(1, 0.4),
    subtitle().opacity(0.8, 0.4),
    documentLayer().opacity(1, 0.4),
    dossier().rotation(-2.5, 0.55),
    dossier().scale(1, 0.55),
    envelope().rotation(2.5, 0.55),
    envelope().scale(1, 0.55),
  );

  yield* beginSlide('temp-ready');
});
