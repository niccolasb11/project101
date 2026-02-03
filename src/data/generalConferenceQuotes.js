/**
 * Sample quotes from October 2024 General Conference of The Church of Jesus Christ of Latter-day Saints.
 * Rotates daily based on date. Add more quotes as desired.
 */
export const GENERAL_CONFERENCE_QUOTES = [
  {
    quote: "Rededicate your lives to Jesus Christ. Now is the time to prepare for His coming and make discipleship your highest priority.",
    speaker: "President Russell M. Nelson",
    source: "October 2024 General Conference",
  },
  {
    quote: "As followers of Christ, let us follow Him by forgoing contention. Blessed are the peacemakers.",
    speaker: "President Dallin H. Oaks",
    source: "October 2024 General Conference",
  },
  {
    quote: "In the temple we find His mercy, find answers to our most vexing questions, and better comprehend the joy of His gospel.",
    speaker: "President Russell M. Nelson",
    source: "October 2024 General Conference",
  },
  {
    quote: "God's commandments provide the guiding and steadying force in one's life.",
    speaker: "President Dallin H. Oaks",
    source: "October 2024 General Conference",
  },
  {
    quote: "The Savior's command to love your enemies is fundamental to following Him.",
    speaker: "President Dallin H. Oaks",
    source: "October 2024 General Conference",
  },
  {
    quote: "The Lord Jesus Christ will come again. Let us love and do good to all, avoid contention, and be peacemakers.",
    speaker: "President Russell M. Nelson & President Dallin H. Oaks",
    source: "October 2024 General Conference",
  },
  {
    quote: "Love one another. Inasmuch as ye have done it unto one of the least of these my brethren, ye have done it unto me.",
    speaker: "The Savior",
    source: "October 2024 General Conference",
  },
];

export function getDailyQuote() {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24),
  );
  const index = dayOfYear % GENERAL_CONFERENCE_QUOTES.length;
  return GENERAL_CONFERENCE_QUOTES[index];
}
