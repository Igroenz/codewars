test('returns argument in descending order', () => {
  // URL : https://www.codewars.com/kata/5467e4d82edf8bbf40000155
  // KYU : 7

  const descendingOrder = (array: number): number => {
    const result = Number(array.toString().split("").sort().reverse().join(""));

    console.log(result);
    
    return result
  };

  expect(descendingOrder(1)).toBe(1);
  expect(descendingOrder(111)).toBe(111);
  expect(descendingOrder(1021)).toBe(2110);
  expect(descendingOrder(123456789)).toBe(987654321);
})