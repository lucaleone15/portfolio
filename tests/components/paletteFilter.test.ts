import { paletteFilter } from '../../src/components/paletteFilter';

test('⌘K: an item a word of which starts with the search comes before a loose match', () => {
  const page = paletteFilter('Contact Contact', 'Contact');
  const loose = paletteFilter('Karting de Vuiteboeuf Communication digitale Communication digitale & création de contenus', 'Contact');
  expect(page).toBeGreaterThan(loose);
  expect(paletteFilter('Fribourg-Gottéron Stratégie digitale', 'gotteron')).toBe(1);
});

test('⌘K: loose matches stay listed, and no match is hidden', () => {
  expect(paletteFilter('MockupLab Produit web', 'mkplab')).toBeGreaterThan(0);
  expect(paletteFilter('MockupLab Produit web', 'zzz')).toBe(0);
});
