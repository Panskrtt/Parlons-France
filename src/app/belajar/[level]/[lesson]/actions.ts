"use server";

import crypto from "node:crypto";
import { PrismaClient } from "@prisma/client";
import { getCurrentUser } from "@/lib/auth";
import { getLesson } from "@/lib/content";
import { mutateDb } from "@/lib/store";

let prisma: PrismaClient | undefined;

export async function submitQuiz(level: string, lesson: string, answers: number[]) {
  const data = await getLesson(level, lesson);
  if (!data) throw new Error("Lesson not found");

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
  const user = await getCurrentUser();
  if (user) {
    try {
      await mutateDb((db) => {
        db.lessonAttempts.push({
          id: crypto.randomUUID(),
          userId: user.id,
          level,
          lesson,
          lessonTitle: data.title,
          score,
          total,
          createdAt: new Date().toISOString(),
        });
      });
      saved = true;
    } catch (error) {
      console.error("Store save error:", error);
    }
  }

  if (process.env.DATABASE_URL) {
    try {
      prisma ??= new PrismaClient();
      await prisma.attempt.create({
        data: {
          userId: user?.id ?? null,
          level,
          lesson,
          lessonTitle: data.title,
          score,
          total,
        },
      });
      saved = true;
    } catch (error) {
      console.error("Prisma save error:", error);
    }
  }

  return { score, total, saved, signedIn: Boolean(user), details };
}
