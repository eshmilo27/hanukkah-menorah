export function candleStates(night) {
  if (!Number.isInteger(night) || night < 1 || night > 8) {
    throw new RangeError('Night must be between 1 and 8');
  }
  return [90, 162, 234, 306, 380, 454, 526, 598, 670].map((x, index) => {
    const shamash = index === 4;
    const holidayPosition = index < 4 ? 8 - index : 9 - index;
    return { x, shamash, lit: shamash || holidayPosition <= night };
  });
}
