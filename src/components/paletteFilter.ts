import { defaultFilter } from 'cmdk';
import { wordsStart } from '../content/projectSearch';

/**
 * The ⌘K ranking: an item one of whose words starts with each searched word comes first
 * (« Contact » finds the Contact page before « Communication digitale »); cmdk's loose match
 * still lists the others, below.
 */
export function paletteFilter(value: string, search: string, keywords?: string[]): number {
  if (wordsStart(value, search)) return 1;
  return Math.min(defaultFilter(value, search, keywords), 0.99) * 0.5;
}
