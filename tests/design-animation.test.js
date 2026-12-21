import assert from 'node:assert/strict';
import test from 'node:test';
import { isDesignAnimationName } from '../src/designs/animation-events.js';
import { isolateDesignCss } from '../scripts/design-css-isolation.mjs';

test('animation event matching supports CSS-isolated keyframe names', () => {
  const css = isolateDesignCss(
    '.opening { animation: opening-content-reveal 1s both; } @keyframes opening-content-reveal { to { opacity: 1; } }',
    'sage-garden',
    ['opening-content-reveal'],
  );

  assert.match(css, /animation: dreamz-sage-garden-opening-content-reveal 1s both/);
  assert.match(css, /@keyframes dreamz-sage-garden-opening-content-reveal/);
  assert.equal(isDesignAnimationName('dreamz-sage-garden-opening-content-reveal', 'opening-content-reveal'), true);
  assert.equal(isDesignAnimationName('dreamz-midnight-elegance-opening-dissolve', 'opening-dissolve'), true);
  assert.equal(isDesignAnimationName('dreamz-sage-garden-opening-enter', 'opening-content-reveal'), false);
  assert.equal(isDesignAnimationName('opening-content-reveal', 'opening-content-reveal'), true);
});
