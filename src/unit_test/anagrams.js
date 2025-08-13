import { getLetterCount } from "./letter-count";

export const isAnagram = (s1, s2) => {
  if (typeof s1 !== "string" || typeof s2 !== "string")
    return false;

  const cleanedS1 = s1.toLowerCase().replace(/[^a-z0-9]/gi, "");
  const cleanedS2 = s2.toLowerCase().replace(/[^a-z0-9]/gi, "");
  if (cleanedS1.length !== cleanedS2.length) return false;

  const s1LetterCount = getLetterCount(cleanedS1);
  const s2LetterCount = getLetterCount(cleanedS2);
  for (let key in s1LetterCount) {
    if (s2LetterCount[key] !== s1LetterCount[key]) return false;
  }
  return true;
};
