test('should return the square of each digit', () => {
  // URL : https://www.codewars.com/kata/546e2562b03326a88e000020
  // KYU : 7

  // function squareDigits(num) {
  //   let result = [];
  //   for (const x of num.toString()) {
  //     result.push(x ** 2);
  //   }
  //   return parseInt(result.join(""));
  // }

  const squareDigits = (num: number) => parseInt(String(num).split('').map((val: string) => parseInt(val) ** 2).join(''))

  expect(squareDigits(9119)).toBe(811181);
  expect(squareDigits(0)).toBe(0);
})