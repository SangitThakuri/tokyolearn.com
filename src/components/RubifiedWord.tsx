/** A Japanese word with its kana reading shown as furigana. */
export function RubifiedWord({
  word,
  reading,
  className,
  rtClassName = "",
}: {
  word: string;
  reading: string;
  className?: string;
  rtClassName?: string;
}) {
  return (
    <span lang="ja" className={className}>
      <ruby>
        {word}
        <rt className={rtClassName}>{reading}</rt>
      </ruby>
    </span>
  );
}
