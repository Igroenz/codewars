test('removes the spaces from the string', () => {
  // URL : https://www.codewars.com/kata/57eae20f5500ad98e50002c5
  // KYU : 8

  const noSpace = (string: string): string => string.replaceAll(" ", "");

  expect(noSpace(" I kh wan")).toBe("Ikhwan");
  expect(noSpace("8 8 Bi fk8h B 8 BB8B B B  B888 c hl8 BhB fd")).toBe("88Bifk8hB8BB8BBBB888chl8BhBfd");
})