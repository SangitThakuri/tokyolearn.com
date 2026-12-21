/**
 * Splits a Japanese sentence into reorderable chunks for sentence practice.
 * Without a tokenizer this stays intentionally simple: cut at punctuation,
 * then halve any clause longer than six characters.
 */
export function splitSentence(text: string): string[] {
  const clauses = text
    .split(/(?<=[。、！？])(?!$)/)
    .filter((clause) => clause.length > 0);

  const parts: string[] = [];
  for (const clause of clauses) {
    const characters = [...clause];
    if (characters.length <= 6) {
      parts.push(clause);
      continue;
    }
    const half = Math.ceil(characters.length / 2);
    parts.push(characters.slice(0, half).join(""), characters.slice(half).join(""));
  }

  if (parts.length === 1) {
    const characters = [...parts[0]];
    const half = Math.ceil(characters.length / 2);
    return [characters.slice(0, half).join(""), characters.slice(half).join("")];
  }
  return parts.length > 0 ? parts : [text];
}
