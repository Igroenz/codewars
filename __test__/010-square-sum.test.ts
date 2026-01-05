test('should return smallest Int in the array', () => {
  // URL : https://www.codewars.com/kata/515e271a311df0350d00000f
  // KYU : 8

  const squareSum = (array: number[]): number => array.reduce((total: number, num: number) => Math.pow(num, 2) + total, 0);

  expect(squareSum([1,2])).toBe(5);
  expect(squareSum([0, 3, 4, 5])).toBe(50);
  expect(squareSum([])).toBe(0);
})