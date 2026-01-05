test('even or odd', () => { 
  // URL: https://www.codewars.com/kata/53da3dbb4a5168369a0000fe
  // KYU : 8

  // function evenOrOdd(number) {
  //   if (number % 2 === 0) {
  //     return "Even"
  //   } else {
  //     return "Odd"
  //   }
  // }

  const evenOrOdd = (x: number) => x % 2 === 0 ? "Even" : "Odd";

  expect(evenOrOdd(7)).toBe("Odd")
})