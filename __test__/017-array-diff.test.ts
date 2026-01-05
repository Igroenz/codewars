test('Implement a function that computes the difference between two lists', () => {
  // URL : https://www.codewars.com/kata/523f5d21c841566fde000009
  // KYU : 6

  const arrayDiff = (arr1: number[], arr2: number[]): number[] => {
    // if (arr1.length > 0) {
    //   arr1.forEach((item) => {
    //     !arr2.includes(item) && result.push(item);
    //   })
    // }
    let result: number[] = [];
    
    arr1.forEach((item) => !arr2.includes(item) && result.push(item))
    return result;
  };

  const arrDiff1 = (a: number[], b: number[]) => a.filter(x => !b.includes(x));

  expect(arrayDiff([1,2], [1])).toEqual([2]);
  expect(arrayDiff([1,2,2], [1])).toEqual([2,2]);
  expect(arrayDiff([1,2,2], [])).toEqual([1,2,2]);
  expect(arrayDiff([], [1,2])).toEqual([]);
  expect(arrayDiff([1,2,3], [1,2])).toEqual([3]);
})