/** Colour sums on plain "#rrggbb" strings. Kept clear of three.js, so a saved profile can be read before the engine has arrived. */
const linear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);

/** Relative brightness, 0..1. No colour counts as white. */
export const luminance = (hex?: string) => {
  if (!hex) return 1;
  const n = parseInt(hex.slice(1), 16);
  return 0.2126 * linear((n >> 16) / 255) + 0.7152 * linear(((n >> 8) & 255) / 255) + 0.0722 * linear((n & 255) / 255);
};
/** Dark or light lettering, whichever reads on this background. */
export const inkOn = (hex: string) => (luminance(hex) > 0.28 ? '#15191f' : '#f6f4ec');
