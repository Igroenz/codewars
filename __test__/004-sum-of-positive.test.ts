test('sum of positive', () => { 
  // URL : https://www.codewars.com/kata/5715eaedb436cf5606000381
  // KYU : 8

  // function positiveSum(arr) {
  //   let result = 0
  //   for (let i = 0; i < arr.length; i++) {
  //     if (arr[i] >= 0) {
  //       result += arr[i]
  //     }
  //   }
  //   return result;
  // }

  // const positiveSum = arr => {
  //   return arr.filter(x => x >= 0).reduce((a, b) => a + b, 0);
  // }

  // const positiveSum = arr => arr.filter(el => el >= 0).reduce((acc, curr) => acc + curr, 0);

  // jawaban orang
  const positiveSum = (arr: number[]) => arr.reduce((sum: number, n: number) => n > 0 ? sum + n : sum, 0);
  expect(positiveSum([1, -4, 7, 12])).toBe(20);
  expect(positiveSum([-1, -2, -3, -4])).toBe(0);
})