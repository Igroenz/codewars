test('return negative', () => { 
  // URL : https://www.codewars.com/kata/55685cd7ad70877c23000102
  // KYU : 8

  // function makeNegative(num) {
  //   if (num !== 0 && num > 0) {
  //     return num * -1;
  //   } else if (num < 0) {
  //     return num;
  //   } else {
  //     return num;
  //   }
  // }

  // const makeNegative = x => x > 0 ? x * -1 : x;

  const makeNegative = (x: number) => -Math.abs(x);

  expect(makeNegative(12)).toBe(-12);
})