test('return the number of litres', () => {
  // URL : https://www.codewars.com/kata/582cb0224e56e068d800003c
  // KYU : 8

  const litres = (time: number): number => Math.floor(0.5 * time);

  expect(litres(2)).toBe(1);
  expect(litres(3)).toBe(1);
  expect(litres(4)).toBe(2);
  expect(litres(1.4)).toBe(0);
  expect(litres(12.3)).toBe(6);
  expect(litres(0.82)).toBe(0);
  expect(litres(11.8)).toBe(5);
  expect(litres(1787)).toBe(893);
})