import getHealthStatus from '../getHealthStatus';

test.each([
  [{ name: 'Маг', health: 100 }, 'healthy'],
  [{ name: 'Воин', health: 50 }, 'wounded'],
  [{ name: 'Лучник', health: 15 }, 'wounded'],
  [{ name: 'Маг', health: 5 }, 'critical'],
  [{ name: 'Воин', health: 0 }, 'critical'],
])('testing getHealthStatus func with %o health', (character, expeсted) => {
  const result = getHealthStatus(character);
  expect(result).toBe(expeсted);
});