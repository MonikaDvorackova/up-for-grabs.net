import { expect, test } from 'vitest';
import { dataUrlForBase } from './data-url';

test('builds a data URL for root and subdirectory deployments', () => {
  expect(dataUrlForBase('')).toBe('/data.json');
  expect(dataUrlForBase('/')).toBe('/data.json');
  expect(dataUrlForBase('/projects')).toBe('/projects/data.json');
  expect(dataUrlForBase('/projects/')).toBe('/projects/data.json');
});
