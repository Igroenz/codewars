test('should return YES or NO', () => { 
  // URL : https://www.codewars.com/kata/53369039d7ab3ac506000467
  // KYU: 8

  const boolToWord = (bool: boolean) => bool ? "YES" : "NO";

  expect(boolToWord(true)).toBe("YES");
  expect(boolToWord(false)).toBe("NO");
})