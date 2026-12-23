"use server";

import { PrismaClient } from "@prisma/client";
import { getLesson } from "@/lib/content";

let prisma: PrismaClient | undefined;

export async function submitQuiz(level: string, lesson: string, answers: number[]) {
  const data = await getLesson(level, lesson);
  if (!data) throw new Error("Materi tidak ditemukan");

  const total = data.quiz.length;
  const score = data.quiz.filter((q, i) => q.answer === answers[i]).length;
  const details = data.quiz.map((question, index) => ({
    question: question.question,
    selected: answers[index],
    correct: question.answer === answers[index],
    correctIndex: question.answer,
    correctOption: question.options[question.answer],
  }));

  let saved = false;
  if (process.env.DATABASE_URL) {
    try {
      prisma ??= new PrismaClient();
      await prisma.attempt.create({ data: { level, lesson, score, total } });
      saved = true;
    } catch (error) {
      console.error(error);
    }
  }
  return { score, total, saved, details };
}
