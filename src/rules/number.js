export const NO_NUMBER = 'This result has no number yet. How much, how many, how fast or how often?';

const MONTH = '(?:jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec|january|february|march|april|june|july|august|september|october|november|december)\\.?';
const DATES = [
  /\b\d{4}-\d{1,2}-\d{1,2}\b/g,
  /\b\d{1,2}[/.]\d{1,2}[/.](?:\d{4}|\d{2})\b/g,
  new RegExp(`\\b\\d{1,2}(?:st|nd|rd|th)?\\s+${MONTH}\\s+\\d{4}\\b`, 'gi'),
  new RegExp(`\\b${MONTH}\\s+\\d{1,2}(?:st|nd|rd|th)?,?\\s+\\d{4}\\b`, 'gi'),
];
// A year on its own: not money, not part of a longer number, not a percentage or multiple.
const YEAR = /(?<![\p{L}\p{N}_$€£¥₹]|\p{N}[.,])(?:19[5-9]\d|20\d\d)(?![\p{L}\p{N}_%]|[.,]\p{N})/gu;
const V_LABEL = /\bv\d+(?:\.\d+)*\b/gi;
// "Python 3.12": a dotted version straight after a capitalised word, but not "Grew 2.5x".
const DOTTED = /(?<![\p{L}\p{N}])(\p{Lu}[\p{L}\p{N}+#.-]*\s+)\d+(?:\.\d+)+(?![\p{N}%]|x\b)/gu;
const WORDS = /\b(?:two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|dozen|hundred|thousand|million|half|third|quarter|double|triple|twice|zero)\b/i;

export function hasNumber(result) {
  let text = result ?? '';
  for (const date of DATES) text = text.replace(date, ' ');
  text = text.replace(V_LABEL, ' ').replace(DOTTED, '$1 ').replace(YEAR, ' ');
  return /\p{Nd}/u.test(text) || WORDS.test(text);
}
