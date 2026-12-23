import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

export type MemoryState = "unknown" | "uncertain" | "known";

export type StoredUser = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
};

export type PublicUser = Omit<StoredUser, "passwordHash">;

export type StoredSession = {
  tokenHash: string;
  userId: string;
  expiresAt: string;
  createdAt: string;
};

export type LessonAttempt = {
  id: string;
  userId: string;
  level: string;
  lesson: string;
  lessonTitle: string;
  score: number;
  total: number;
  createdAt: string;
};

export type CustomQuizAttempt = {
  id: string;
  userId: string;
  topics: string[];
  difficulty: string;
  score: number;
  total: number;
  weakTopics: string[];
  createdAt: string;
};

export type VocabRecord = {
  state: MemoryState;
  reviews: number;
  lastSeen: number;
};

export type VocabMap = Record<string, VocabRecord>;

type Database = {
  users: StoredUser[];
  sessions: StoredSession[];
  lessonAttempts: LessonAttempt[];
  customQuizAttempts: CustomQuizAttempt[];
  vocabProgress: Record<string, VocabMap>;
};

const DB_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DB_DIR, "parlons-db.json");

function emptyDb(): Database {
  return {
    users: [],
    sessions: [],
    lessonAttempts: [],
    customQuizAttempts: [],
    vocabProgress: {},
  };
}

let writeQueue: Promise<unknown> = Promise.resolve();

async function readDb(): Promise<Database> {
  try {
    const raw = await readFile(DB_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<Database>;
    return {
      users: Array.isArray(parsed.users) ? parsed.users : [],
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
      lessonAttempts: Array.isArray(parsed.lessonAttempts) ? parsed.lessonAttempts : [],
      customQuizAttempts: Array.isArray(parsed.customQuizAttempts) ? parsed.customQuizAttempts : [],
      vocabProgress: parsed.vocabProgress && typeof parsed.vocabProgress === "object" ? parsed.vocabProgress : {},
    };
  } catch {
    return emptyDb();
  }
}

async function writeDb(db: Database): Promise<void> {
  await mkdir(DB_DIR, { recursive: true });
  const tmpPath = `${DB_PATH}.${process.pid}.${crypto.randomBytes(4).toString("hex")}.tmp`;
  await writeFile(tmpPath, JSON.stringify(db, null, 2), "utf8");
  await rename(tmpPath, DB_PATH);
}

export async function mutateDb<T>(fn: (db: Database) => T | Promise<T>): Promise<T> {
  const next = writeQueue.then(async () => {
    const db = await readDb();
    const result = await fn(db);
    await writeDb(db);
    return result;
  });
  writeQueue = next.catch(() => undefined);
  return next;
}

export async function queryDb<T>(fn: (db: Database) => T | Promise<T>): Promise<T> {
  await writeQueue.catch(() => undefined);
  const db = await readDb();
  return fn(db);
}

export function toPublicUser(user: StoredUser): PublicUser {
  const { passwordHash: _passwordHash, ...pub } = user;
  void _passwordHash;
  return pub;
}

export function buildHistorySummary(db: Database, userId: string) {
  const lessonAttempts = db.lessonAttempts
    .filter((item) => item.userId === userId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const customQuizAttempts = db.customQuizAttempts
    .filter((item) => item.userId === userId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const vocabMap = db.vocabProgress[userId] ?? {};
  const vocabEntries = Object.values(vocabMap);
  const vocabKnown = vocabEntries.filter((w) => w.state === "known").length;
  const vocabUncertain = vocabEntries.filter((w) => w.state === "uncertain").length;
  const vocabUnknown = vocabEntries.filter((w) => w.state === "unknown").length;
  const vocabReviews = vocabEntries.reduce((sum, w) => sum + (w.reviews || 0), 0);

  const uniqueLessons = new Set(lessonAttempts.map((a) => `${a.level}/${a.lesson}`)).size;
  const allQuizzes = [
    ...lessonAttempts.map((a) => ({ score: a.score, total: a.total })),
    ...customQuizAttempts.map((a) => ({ score: a.score, total: a.total })),
  ];
  const totalQuestions = allQuizzes.reduce((sum, q) => sum + q.total, 0);
  const totalCorrect = allQuizzes.reduce((sum, q) => sum + q.score, 0);
  const avgScore = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  return {
    stats: {
      uniqueLessons,
      lessonAttemptsCount: lessonAttempts.length,
      customQuizCount: customQuizAttempts.length,
      avgScore,
      vocabKnown,
      vocabUncertain,
      vocabUnknown,
      vocabReviews,
    },
    lessonAttempts,
    customQuizAttempts,
    vocabProgress: vocabMap,
  };
}
