export const getLetterCount = (string) => {
  if (!string) return {};
  const result = {};
  const letters = string.split("");
  letters.forEach((letter) => {
    if (result[letter] !== undefined) result[letter]++;
    else result[letter] = 1;
  });
  return result;
};
