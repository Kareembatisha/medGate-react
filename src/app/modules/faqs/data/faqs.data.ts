export const FAQS = Array.from({ length: 15 }, (_, i) => ({
  id: i + 1,
  question: `faq.question${i + 1}`,
  answer: `faq.answer${i + 1}`,
}));
