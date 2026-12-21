/** CSS isolation prefixes each design's keyframe names with `dreamz-<slug>-`. */
export function isDesignAnimationName(actualName, sourceName) {
  return actualName === sourceName || actualName.endsWith(`-${sourceName}`);
}
