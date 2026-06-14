import { createHash } from 'crypto';

/**
 * Hashes a question with company context to generate a cache key
 */
export function hashQuestion(companyId: string, versionId: string, question: string): string {
  const normalizedQuestion = question.trim().toLowerCase();
  const input = `${companyId}:${versionId}:${normalizedQuestion}`;
  return createHash('sha256').update(input).digest('hex');
}

/**
 * Format bytes into readable file size (e.g. KB, MB)
 */
export function formatBytes(bytes: number, decimals: number = 2): string {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];

  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

/**
 * Cleans text content (removes extra spaces, normalizes line breaks)
 */
export function cleanText(text: string): string {
  return text
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n\s*\n/g, '\n\n')
    .trim();
}

/**
 * Validates if a string is a valid URL
 */
export function isValidUrl(urlString: string): boolean {
  try {
    new URL(urlString);
    return true;
  } catch (_e) {
    return false;
  }
}
