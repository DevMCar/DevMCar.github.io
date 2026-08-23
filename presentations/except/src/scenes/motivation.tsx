import {
  Code,
  Node,
  Rect,
  Txt,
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
  CppEvidenceCard,
} from '../common';
import {
  BlindsShadow,
  NoirBackground,
  TypewriterText,
  noirColors,
  noirFonts,
} from '../noir';

const initialCode = `\
Texture loadTexture(std::string_view path) {
    File file{path};

    return decodeTexture(file);
}`;

const variants = [
  {
    id: 'return-code',
    title: 'Код возврата',
    position: [-405, -195] as [number, number],
    rotation: -1.8,
    finalCode: `\
bool loadTexture(std::string_view path, Texture& result) {
    File file{path};
    if (!file.isOpen())
        return false;

    result = decodeTexture(file);
    return true;
}`,
    transform: showReturnCode,
  },
  {
    id: 'special-value',
    title: 'Специальное значение',
    position: [405, -195] as [number, number],
    rotation: 1.3,
    finalCode: `\
std::optional<Texture> loadTexture(std::string_view path) {
    File file{path};
    if (!file.isOpen())
        return std::nullopt;

    return decodeTexture(file);
}`,
    transform: showSpecialValue,
  },
  {
    id: 'fallback',
    title: 'Запасной результат',
    position: [-405, 195] as [number, number],
    rotation: 1.1,
    finalCode: `\
Texture loadTexture(std::string_view path) {
    File file{path};
    if (!file.isOpen()) {
        logError(path);
        return missingTexture();
    }

    return decodeTexture(file);
}`,
    transform: showFallback,
  },
  {
    id: 'abort',
    title: 'Завершение программы',
    position: [405, 195] as [number, number],
    rotation: -1.5,
    finalCode: `\
Texture loadTexture(std::string_view path) {
    File file{path};
    if (!file.isOpen()) {
        logError(path);
        std::abort();
    }

    return decodeTexture(file);
}`,
    transform: showAbort,
  },
] as const;

function fitCodeFontSize(source: string) {
  const codeLines = source.split('\n');
  const longestLine = Math.max(...codeLines.map(line => line.length), 1);
  const sizeByWidth = 610 / (longestLine * 0.62);
  const sizeByHeight = 240 / (codeLines.length * 1.25);

  return Math.max(14, Math.min(24, sizeByWidth, sizeByHeight));
}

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

export default makeScene2D(function* (view) {
  const cards = createRefArray<Rect>();
  const cardTitles = createRefArray<Txt>();
  const codes = createRefArray<Code>();

  view.fill(noirColors.background);

  view.add(
    <>
      <NoirBackground darkness={0.2} />

      <Txt
        text={'Как сообщить об ошибке?'}
        y={-465}
        fill={noirColors.lightText}
        fontFamily={noirFonts.newspaper}
        fontSize={64}
        fontWeight={700}
        shadowColor={'#000000'}
        shadowBlur={12}
      />

      <TypewriterText
        text={'Что должна сделать loadTexture, если файл не открылся?'}
        y={-385}
        fill={noirColors.lightText}
        fontSize={27}
        letterSpacing={1}
      />

      <Node y={65}>
        {variants.map((variant, index) => (
          <CppEvidenceCard
            ref={cards}
            title={variant.title}
            titleRef={cardTitles}
            titleOpacity={0}
            code={initialCode}
            codeRef={codes}
            codeFontSize={fitCodeFontSize(initialCode)}
            caseNumber={`№ ${String(index + 1).padStart(2, '0')}`}
            stampRotation={index % 2 === 0 ? -5 : 4}
            position={variant.position}
            rotation={variant.rotation}
            opacity={0}
            scale={0.92}
          />
        ))}
      </Node>

      <BlindsShadow width={1920} height={1080} />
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
    const variant = variants[index];
    const otherCards = cards.filter((_, cardIndex) => cardIndex !== index);

    yield* beginSlide(`${variant.id}-focus`);

    cards[index].zIndex(10);

    yield* all(
      cards[index].position([0, 0], 0.6),
      cards[index].scale(1.35, 0.6),
      cards[index].rotation(0, 0.6),
      cardTitles[index].opacity(1, 0.45),
      ...otherCards.map(card => card.opacity(0.12, 0.4)),
    );

    yield* beginSlide(`${variant.id}-change`);

    yield* all(
      codes[index].fontSize(fitCodeFontSize(variant.finalCode), 1.5),
      codes[index].y(30, 1.5),
      variant.transform(codes[index]),
    );

    yield* beginSlide(`${variant.id}-back`);

    yield* all(
      codes[index].selection(lines(0, Infinity), 0.3),
      cards[index].position(variant.position, 0.6),
      cards[index].scale(1, 0.6),
      cards[index].rotation(variant.rotation, 0.6),
      ...otherCards.map(card => card.opacity(1, 0.4)),
    );

    cards[index].zIndex(0);
  }

  yield* beginSlide('four-approaches-ready');
});
