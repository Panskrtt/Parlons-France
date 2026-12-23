import Link from "next/link";
import CustomQuiz from "@/components/CustomQuiz";

export const metadata = {
  title: "Custom Quiz — Parlons",
};

export default function CustomQuizPage() {
  return (
    <article className="custom-quiz-page">
      <Link className="back-link" href="/">All lessons</Link>
      <header className="custom-quiz-header">
        <span className="eyebrow">Independent practice</span>
        <h1>Build your own quiz.</h1>
        <p>Choose a topic, set the number of questions, and practise at your own pace.</p>
      </header>
      <CustomQuiz />
    </article>
  );
}
