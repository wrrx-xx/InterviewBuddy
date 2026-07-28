import type { Question } from './types';

export const questions: Question[] = [
  { id: 1, text: 'Tell me about yourself.', category: 'Behavioral', sampleAnswer: 'Focus on your professional journey, not your life story. Structure it as: current role, key experience, why you\'re here.' },
  { id: 2, text: 'What is your greatest weakness?', category: 'Behavioral', sampleAnswer: 'Pick a real weakness, then show what you\'re actively doing to improve it. Avoid fake weaknesses like "I work too hard."' },
  { id: 3, text: 'Describe a time you resolved a conflict at work.', category: 'Behavioral', sampleAnswer: 'Use the STAR method: Situation, Task, Action, Result. Be specific about your role.' },
  { id: 4, text: 'What is the difference between let, const, and var?', category: 'Technical', sampleAnswer: 'var is function-scoped and hoisted; let and const are block-scoped. const cannot be reassigned.' },
  { id: 5, text: 'Explain how a hash map works.', category: 'Technical', sampleAnswer: 'A hash map uses a hash function to map keys to array indices, giving average O(1) lookup, insert, and delete.' },
];