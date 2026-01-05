test('return the middle character(s) of the string', () => {
  // URL : https://www.codewars.com/kata/56747fd5cb988479af000028
  // KYU : 7

  const getMiddle = (s: string): string => {
    // return s.length % 2 === 0 ? s.slice(s.length / 2 - 1, s.length / 2 + 1) : s[Math.floor(s.length / 2)];
    return s.substring(Math.ceil(s.length/2)-1, Math.floor(s.length/2)+1)
  };

  expect(getMiddle("test")).toBe("es");
  expect(getMiddle("testing")).toBe("t");
  expect(getMiddle("middle")).toBe("dd");
  expect(getMiddle("ikhwan")).toBe("hw");
  expect(getMiddle("A")).toBe("A");
})