test('should return smallest Int in the array', () => {
  // URL : https://www.codewars.com/kata/55a2d7ebe362935a210000b2
  // KYU : 8

  const findSmallInt = (array: number[]): number => Math.min(...array);

  expect(findSmallInt([34, 15, 88, 2])).toBe(2);
  expect(findSmallInt([34, -345, -1, 100])).toBe(-345);
  expect(findSmallInt([0, 15, -88, 2])).toBe(-88);
  expect(findSmallInt([34, 15, 88, 2, -100])).toBe(-100);
})