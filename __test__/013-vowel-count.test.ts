test('Return the number (count) of vowels in the given string', () => {
  // URL : https://www.codewars.com/kata/54ff3102c1bad923760001f3
  // KYU : 7

  const getCount = (string: string): number => {
    const vowel = string.split("").filter((char: string) => char === "a" || char === "i" || char === "u" || char === "e" || char === "o").length;
    
    const ans1 = (string.match(/[aeiou]/ig) || []).length;
    const ans2 = string.replace(/[^aeiou]/gi, '').length;
    return vowel;
  };

  expect(getCount('abracadabra')).toBe(5);
  expect(getCount('ikhwan')).toBe(2);
  expect(getCount('sundreesoro')).toBe(5);
})