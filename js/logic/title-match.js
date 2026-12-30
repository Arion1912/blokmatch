// Compares two titles that students typed, for example "Statistics" and
// "statistcs" (specification, "Matching titles").

export const MIN_SIMILARITY = 0.8;

// Counts the largest number of characters that appear in both texts in the same
// order (the longest common subsequence). Each row of the table looks at one more
// character of textA. A cell has the best count for a first part of textB.
function countInOrder(textA, textB) {
  let previousRow = new Array(textB.length + 1).fill(0);
  for (const character of textA) {
    const row = [0];
    for (let index = 0; index < textB.length; index += 1) {
      const isSame = character === textB[index];
      row.push(isSame ? previousRow[index] + 1 : Math.max(row[index], previousRow[index + 1]));
    }
    previousRow = row;
  }
  return previousRow[textB.length];
}

// Returns a number from 0 (nothing in common) to 1 (the same title).
export function getSimilarity(titleA, titleB) {
  const textA = titleA.trim().toLowerCase();
  const textB = titleB.trim().toLowerCase();
  const longest = Math.max(textA.length, textB.length);
  return longest === 0 ? 0 : countInOrder(textA, textB) / longest;
}

export function isTitleMatch(titleA, titleB) {
  return getSimilarity(titleA, titleB) >= MIN_SIMILARITY;
}
