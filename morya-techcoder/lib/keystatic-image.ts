export function uniqueImageFilename(originalFilename: string): string {
  return `${globalThis.crypto.randomUUID()}-${originalFilename}`;
}
