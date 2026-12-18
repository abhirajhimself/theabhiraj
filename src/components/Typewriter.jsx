import { useState, useEffect } from "react";

function getGraphemes(str) {
  if (typeof Intl !== "undefined" && Intl.Segmenter) {
    const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
    return Array.from(segmenter.segment(str), (s) => s.segment);
  }
  return Array.from(str);
}

export default function Typewriter({
  words,
  typingSpeed = 90,
  deletingSpeed = 50,
  pauseTime = 1700,
}) {
  const [wordIndex, setWordIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const graphemes = getGraphemes(words[wordIndex]);
  const displayed = graphemes.slice(0, charCount).join("");

  useEffect(() => {
    let delay = isDeleting ? deletingSpeed : typingSpeed;

    if (!isDeleting && charCount === graphemes.length) {
      delay = pauseTime;
    } else if (isDeleting && charCount === 0) {
      delay = 320;
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (charCount === graphemes.length) {
          setIsDeleting(true);
        } else {
          setCharCount((prev) => prev + 1);
        }
      } else {
        if (charCount === 0) {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        } else {
          setCharCount((prev) => prev - 1);
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [
    charCount,
    isDeleting,
    wordIndex,
    graphemes.length,
    words.length,
    typingSpeed,
    deletingSpeed,
    pauseTime,
  ]);

  return (
    <span className="typewriter">
      <span>{displayed}</span>
      <span className="typewriter-cursor" aria-hidden="true" />
    </span>
  );
}