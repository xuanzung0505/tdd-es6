import { expect } from "chai";
import { isAnagram } from "./anagrams";

describe("", () => {
  it("both strings contain only lowercase alphanumeric letters", () => {
    const s1 = "eyylmao",
      s2 = "ayeylmo";
    const expected = true;
    const actual = isAnagram(s1, s2);
    expect(actual).to.be.equal(expected);
  });
  it("at least a string contains capitalized letters", () => {
    const s1 = "eyylmaOoOo",
      s2 = "ayeylmOOoo";
    const expected = true;
    const actual = isAnagram(s1, s2);
    expect(actual).to.be.equal(expected);
  });
  it("at least a string contains space", () => {
    const s1 = "eyylmao  ",
      s2 = "ayeyl       mo";
    const expected = true;
    const actual = isAnagram(s1, s2);
    expect(actual).to.be.equal(expected);
  });
  it("at least a string contains special characters", () => {
    const s1 = "eyy$%$%lmao",
      s2 = "ayeylmo$%";
    const expected = true;
    const actual = isAnagram(s1, s2);
    expect(actual).to.be.equal(expected);
  });
  it("strings contain uppercase letters, special characters, spaces", () => {
    const s1 = "eyylmaao   o$$??",
      s2 = "$     $AAyeylmoo? ";
    const expected = true;
    const actual = isAnagram(s1, s2);
    expect(actual).to.be.equal(expected);
  });
});
