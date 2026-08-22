import {
  Code,
  Node,
  Rect,
  insert,
  lines,
  makeScene2D,
  replace,
} from '@motion-canvas/2d';
import {
  all,
  beginSlide,
  createRefArray,
  sequence,
} from '@motion-canvas/core';

import {
  colors,
  CppCode,
  SubtitleText,
  TitleText,
} from '../common';

const initialCode = `\
Texture loadTexture(std::string_view path) {
    File file{path};

    return decodeTexture(file);
}`;

const finalCodes = [
  `\
bool loadTexture(std::string_view path, Texture& result) {
    File file{path};
    if (!file.isOpen())
        return false;

    result = decodeTexture(file);
    return true;
}`,
  `\
std::optional<Texture> loadTexture(std::string_view path) {
    File file{path};
    if (!file.isOpen())
        return std::nullopt;

    return decodeTexture(file);
}`,
  `\
Texture loadTexture(std::string_view path) {
    File file{path};
    if (!file.isOpen()) {
        logError(path);
        return missingTexture();
    }

    return decodeTexture(file);
}`,
  `\
Texture loadTexture(std::string_view path) {
    File file{path};
    if (!file.isOpen()) {
        logError(path);
        std::abort();
    }

    return decodeTexture(file);
}`,
] as const;

function fitCodeFontSize(source: string) {
  const codeLines = source.split('\n');
  const longestLine = Math.max(...codeLines.map(line => line.length), 1);
  const sizeByWidth = 680 / (longestLine * 0.62);
  const sizeByHeight = 300 / (codeLines.length * 1.25);

  return Math.max(16, Math.min(25, sizeByWidth, sizeByHeight));
}

const variants = [
  'return-code',
  'special-value',
  'fallback',
  'abort',
] as const;

const cardPositions: [number, number][] = [
  [-405, -195],
  [405, -195],
  [-405, 195],
  [405, 195],
];

function* showReturnCode(code: Code) {
  yield* code.selection(lines(0), 0.25);
  yield* code.code.edit(0.75)`\
${replace('Texture', 'bool')} loadTexture(std::string_view path) {
    File file{path};

    return decodeTexture(file);
}`;

  yield* beginSlide('return-code-output-parameter');

  yield* code.selection(lines(0), 0.25);
  yield* code.code.edit(0.75)`\
bool loadTexture(std::string_view path${insert(', Texture& result')}) {
    File file{path};

    return decodeTexture(file);
}`;

  yield* beginSlide('return-code-error-check');

  yield* code.selection(lines(1, 4), 0.25);
  yield* code.code.edit(0.75)`\
bool loadTexture(std::string_view path, Texture& result) {
    File file{path};
${insert(`    if (!file.isOpen())
        return false;

`)}    return decodeTexture(file);
}`;

  yield* beginSlide('return-code-result');

  yield* code.selection(lines(5), 0.25);
  yield* code.code.edit(0.75)`\
bool loadTexture(std::string_view path, Texture& result) {
    File file{path};
    if (!file.isOpen())
        return false;

    ${replace(
      'return decodeTexture(file);',
      'result = decodeTexture(file);',
    )}
}`;

  yield* beginSlide('return-code-success');

  yield* code.selection(lines(5, 6), 0.25);
  yield* code.code.edit(0.75)`\
bool loadTexture(std::string_view path, Texture& result) {
    File file{path};
    if (!file.isOpen())
        return false;

    result = decodeTexture(file);
${insert('    return true;\n')}}`;

  yield* code.selection(lines(0, Infinity), 0.3);
}

function* showSpecialValue(code: Code) {
  yield* code.selection(lines(0), 0.25);
  yield* code.code.edit(0.75)`\
${replace('Texture', 'std::optional<Texture>')} loadTexture(std::string_view path) {
    File file{path};

    return decodeTexture(file);
}`;

  yield* beginSlide('special-value-error-check');

  yield* code.selection(lines(1, 4), 0.25);
  yield* code.code.edit(0.75)`\
std::optional<Texture> loadTexture(std::string_view path) {
    File file{path};
${insert(`    if (!file.isOpen())
        return std::nullopt;

`)}    return decodeTexture(file);
}`;

  yield* code.selection(lines(0, Infinity), 0.3);
}

function* showFallback(code: Code) {
  yield* code.selection(lines(1, 4), 0.25);
  yield* code.code.edit(0.75)`\
Texture loadTexture(std::string_view path) {
    File file{path};
${insert(`    if (!file.isOpen()) {
        return missingTexture();
    }

`)}    return decodeTexture(file);
}`;

  yield* beginSlide('fallback-log');

  yield* code.selection(lines(2, 4), 0.25);
  yield* code.code.edit(0.75)`\
Texture loadTexture(std::string_view path) {
    File file{path};
    if (!file.isOpen()) {
${insert('        logError(path);\n')}        return missingTexture();
    }

    return decodeTexture(file);
}`;

  yield* code.selection(lines(0, Infinity), 0.3);
}

function* showAbort(code: Code) {
  yield* code.selection(lines(1, 4), 0.25);
  yield* code.code.edit(0.75)`\
Texture loadTexture(std::string_view path) {
    File file{path};
${insert(`    if (!file.isOpen()) {
        std::abort();
    }

`)}    return decodeTexture(file);
}`;

  yield* beginSlide('abort-log');

  yield* code.selection(lines(2, 4), 0.25);
  yield* code.code.edit(0.75)`\
Texture loadTexture(std::string_view path) {
    File file{path};
    if (!file.isOpen()) {
${insert('        logError(path);\n')}        std::abort();
    }

    return decodeTexture(file);
}`;

  yield* code.selection(lines(0, Infinity), 0.3);
}

const transformations = [
  showReturnCode,
  showSpecialValue,
  showFallback,
  showAbort,
];

export default makeScene2D(function* (view) {
  const cards = createRefArray<Rect>();
  const codes = createRefArray<Code>();

  view.fill(colors.background);

  view.add(
    <>
      <TitleText
        text={'Как сообщить об ошибке?'}
        y={-465}
      />

      <SubtitleText
        text={'Что должна сделать loadTexture, если файл не открылся?'}
        y={-385}
        fontSize={34}
      />

      <Node y={65}>
        {variants.map((_, index) => (
          <Rect
            ref={cards}
            layout
            alignItems={'start'}
            justifyContent={'center'}
            width={760}
            height={360}
            padding={24}
            position={cardPositions[index]}
            radius={24}
            fill={colors.panel}
            stroke={colors.accent}
            lineWidth={3}
            opacity={0}
            scale={0.92}
            clip
          >
            <CppCode
              ref={codes}
              code={initialCode}
              width={'100%'}
              fontSize={fitCodeFontSize(initialCode)}
            />
          </Rect>
        ))}
      </Node>
    </>,
  );

  yield* beginSlide('four-identical-pieces');

  yield* sequence(
    0.12,
    ...cards.map(card =>
      all(
        card.opacity(1, 0.45),
        card.scale(1, 0.45),
      ),
    ),
  );

  for (let index = 0; index < variants.length; index++) {
    const variantId = variants[index];
    const otherCards = cards.filter((_, cardIndex) => cardIndex !== index);

    yield* beginSlide(`${variantId}-focus`);

    cards[index].zIndex(10);

    yield* all(
      cards[index].position([0, 0], 0.6),
      cards[index].scale(1.35, 0.6),
      ...otherCards.map(card => card.opacity(0.12, 0.4)),
    );

    yield* beginSlide(`${variantId}-change`);

    yield* all(
      codes[index].fontSize(fitCodeFontSize(finalCodes[index]), 1.5),
      transformations[index](codes[index]),
    );

    yield* beginSlide(`${variantId}-back`);

    yield* all(
      codes[index].selection(lines(0, Infinity), 0.3),
      cards[index].position(cardPositions[index], 0.6),
      cards[index].scale(1, 0.6),
      ...otherCards.map(card => card.opacity(1, 0.4)),
    );

    cards[index].zIndex(0);
  }

  yield* beginSlide('four-approaches-ready');
});
