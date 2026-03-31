export default function pickSecretWord(words, length, allowDuplicates) {
  const filtered = words.filter(word => {
    if (word.length !== length) return false;

    if (!allowDuplicates) {
      const uniqueLetters = new Set(word);
      return uniqueLetters.size === word.length;
    }

    return true;
  });

  if (filtered.length === 0) {
    return null;
  }

  const randomIndex = Math.floor(Math.random() * filtered.length);
  return filtered[randomIndex];
}