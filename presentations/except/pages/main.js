import '@motion-canvas/player';

const playerElement = document.querySelector('#player');

let controller = null;
let paused = true;
let started = false;
let navigating = false;

function synchronizePlayerState(state) {
  paused = state.paused;
  playerElement.playing = !state.paused;
  playerElement.updateClass();
}

function connectController() {
  if (!playerElement.player) {
    requestAnimationFrame(connectController);
    return;
  }

  controller = playerElement.player;
  controller.onStateChanged.subscribe(synchronizePlayerState);
}

function togglePresentation() {
  if (!controller) {
    return;
  }

  if (paused) {
    const slides = controller.playback.currentScene?.slides;

    if (!started && !slides?.isWaiting()) {
      return;
    }

    if (slides?.isWaiting()) {
      slides.resume();
    }

    started = true;
    controller.togglePlayback(true);
  } else {
    controller.togglePlayback(false);
  }
}

function advancePresentation() {
  if (paused) {
    togglePresentation();
  }
}

async function showPreviousSlide() {
  if (!controller || navigating) {
    return;
  }

  navigating = true;

  try {
    controller.togglePlayback(false);
    await controller.playback.goBack();
    controller.requestRender();
    started = controller.playback.frame > 0;
  } finally {
    navigating = false;
  }
}

async function toggleFullscreen() {
  if (document.fullscreenElement) {
    await document.exitFullscreen();
  } else {
    await document.documentElement.requestFullscreen();
  }
}

customElements.whenDefined('motion-canvas-player').then(() => {
  const overlay = playerElement.shadowRoot?.querySelector('.overlay');

  overlay?.addEventListener(
    'click',
    event => {
      event.preventDefault();
      event.stopImmediatePropagation();
      togglePresentation();
    },
    true,
  );

  connectController();
});

document.addEventListener('keydown', event => {
  if (event.code === 'Space') {
    event.preventDefault();
    togglePresentation();
  }

  if (event.code === 'ArrowRight') {
    event.preventDefault();
    advancePresentation();
  }

  if (event.code === 'ArrowLeft') {
    event.preventDefault();
    void showPreviousSlide();
  }

  if (event.code === 'KeyF') {
    event.preventDefault();
    void toggleFullscreen();
  }
});

playerElement.addEventListener('dblclick', () => {
  void toggleFullscreen();
});
