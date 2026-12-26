import { questions, type Question } from './questions'
import { roleQuestions, specialOf } from './special'

/** Ülke yerine kişi temsil edilen komitelerde sorular karaktere göre değişir. Sayıları aynıdır, notlar yerinde kalır. */
export const questionsFor = (committee?: string): Question[] => { const s = specialOf(committee); return s ? roleQuestions[s] : questions }
