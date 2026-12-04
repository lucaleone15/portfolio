import { featuredProjects } from '../../src/content/featured';
import type { Project } from '../../src/types';

const p = (id: string, featured?: boolean) => ({ id, featured }) as Project;

test('the featured projects come in their order, at most four', () => {
  const list = [p('a', true), p('b'), p('c', true), p('d', true), p('e', true), p('f', true)];
  expect(featuredProjects(list).map((x) => x.id)).toEqual(['a', 'c', 'd', 'e']);
  expect(featuredProjects(list, 2).map((x) => x.id)).toEqual(['a', 'c']);
});

test('with none featured, the home shows the first four', () => {
  expect(featuredProjects([p('a'), p('b'), p('c'), p('d'), p('e')]).map((x) => x.id)).toEqual(['a', 'b', 'c', 'd']);
});

test('two featured projects are shown alone, without padding', () => {
  expect(featuredProjects([p('a'), p('b', true), p('c'), p('d', true)]).map((x) => x.id)).toEqual(['b', 'd']);
});
