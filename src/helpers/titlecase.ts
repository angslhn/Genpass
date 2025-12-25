export default function titlecase(words: string) {
  return words.charAt(0).toUpperCase() + words.slice(1).toLowerCase();
}
