import {makeProject} from '@motion-canvas/core';

import intro from './scenes/intro?scene';
import motivation from './scenes/motivation?scene';

export default makeProject({
  scenes: [intro, motivation],
});
