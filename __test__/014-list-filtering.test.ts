test('returns a new list with the strings filtered out', () => {
  // URL : https://www.codewars.com/kata/53dbd5315a3c69eed20002dd
  // KYU : 7

  const filter_list = (array: (string | number)[]): number[] => {
    return array.filter(item => typeof item === 'number') as number[];
  };

  expect(filter_list([1,2,'a','b'])).toEqual([1,2]);
  expect(filter_list([1,'a','b',0,15])).toEqual([1,0,15]);
  expect(filter_list([1,2,'aasf','1','123',123])).toEqual([1,2,123]);
})