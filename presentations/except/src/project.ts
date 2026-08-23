import {makeProject} from '@motion-canvas/core';

import intro from './scenes/intro?scene';
import motivation from './scenes/motivation?scene';
import ideal from './scenes/ideal?scene';
import example from './scenes/example?scene';

export default makeProject({
  scenes: [intro, motivation, ideal, example],
});
