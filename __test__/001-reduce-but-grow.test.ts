test('reduce but grow', () => {
  // KYU : 8

  // function grow(x) {
  //   let result = x[0];
  //   for (let i = 1; i < x.length; i++) {
  //     result *= x[i]
  //   }
  //   return result
  // }

  // function grow(x) {
  //   return x.reduce((acc, curr) => acc * curr);
  // }

  const grow = (x: number[]) => x.reduce((acc, curr) => acc * curr);

  expect(grow([2, 2])).toBe(4);
})