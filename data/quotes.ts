export interface Quote {
  text: string;
  author: string;
}

export const quotes: Quote[] = [
  { text: 'Discipline is choosing between what you want now and what you want most.', author: 'Abraham Lincoln' },
  { text: 'The only bad workout is the one that did not happen.', author: 'Unknown' },
  { text: 'Strength does not come from winning. Your struggles develop your strengths.', author: 'Arnold Schwarzenegger' },
  { text: 'Small daily improvements are the key to staggering long-term results.', author: 'Robin Sharma' },
  { text: 'You do not have to be extreme, just consistent.', author: 'Unknown' },
  { text: 'Take care of your body. It is the only place you have to live.', author: 'Jim Rohn' },
  { text: 'Motivation gets you started. Habit keeps you going.', author: 'Jim Ryun' },
  { text: 'Fall in love with the process and the results will come.', author: 'Eric Thomas' },
];

export function quoteForDay(offset = 0): Quote {
  const index = (new Date().getDate() + offset) % quotes.length;
  return quotes[index];
}
