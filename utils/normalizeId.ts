/**
 * Normalizes a string to be used as an ID.
 * @param value - The string to normalize.
 * @returns The normalized string.
 */
export function normalizeId(value: string): string {
  const id = value
    .toLowerCase()
    .replace('í', 'i')
    .replace('ã', 'a')
    .replace('â', 'a')
    .replace('á', 'a')
    .replace('ê', 'e')
    .replace('é', 'e')
    .replace('ú', 'u')
    .replace('ó', 'o')
    .replace('ô', 'o')
    .replace('õ', 'o')
    .replace('ç', 'c')
    .replace(/\s/g, '-')
    .replace(/!/g, '')
    .replace(/\./g, '')
  return id
}
