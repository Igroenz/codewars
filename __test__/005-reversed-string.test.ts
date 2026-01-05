test('should return reversed string', () => { 
  // URL : https://www.codewars.com/kata/5168bb5dfe9a00b126000018
  // KYU : 8

  // function solution(str) {
  //   let arr = []
  //   for (let i = str.length; i >= 0; i--) {
  //     arr.push(str[i])
  //   }
  //   return arr.join("")
  // }

  // const solution = str => str.split("").reverse().join("");

  // Jawaban orang
  function solution(str: string): string {
    return str.length > 0 ? solution(str.substring(1)) + str.charAt(0) : '';
  }

  expect(solution('world')).toBe('dlrow')

})