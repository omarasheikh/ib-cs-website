import Link from "next/link";
import { getAllLessons } from "@/lib/lessons";

export default function LessonsPage() {
  const lessons = getAllLessons();
  return (
    <section className="card">
      <h1>Lessons</h1>
      <p>Browse lessons by course topic, syllabus reference and SL/HL level.</p>
      <ul className="lesson-list">
        {lessons.map((lesson) => (
          <li key={lesson.slug}>
            <span className="badge">{lesson.level}</span>
            <span className="badge">{lesson.syllabusRef}</span>
            <h2><Link href={`/lessons/${lesson.slug}`}>{lesson.title}</Link></h2>
            <p><strong>{lesson.topic}</strong> — {lesson.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
