/** Each subject has its own colour and mark, used wherever a course is shown to visitors and students. */
export const SUBJECT_STYLE: Record<string, { glyph: string; bg: string; grades: string }> = {
  Mathematics: { glyph: 'π', bg: 'bg-coral', grades: 'Grade 5 to calculus' },
  Chemistry: { glyph: 'H₂', bg: 'bg-sky', grades: 'Grades 7 to 12' },
  Physics: { glyph: 'λ', bg: 'bg-mint', grades: 'Grades 10 to 12' },
  English: { glyph: 'Aa', bg: 'bg-sun', grades: 'Grades 5 to 12' },
};

export const subjectStyle = (subject: string) => SUBJECT_STYLE[subject] ?? SUBJECT_STYLE.Mathematics;
