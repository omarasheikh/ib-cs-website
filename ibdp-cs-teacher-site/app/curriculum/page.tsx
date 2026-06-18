import Link from "next/link";
import { getAllLessons } from "@/lib/lessons";

export default function CurriculumPage() {
  const lessons = getAllLessons();
  const grouped = lessons.reduce<Record<string, typeof lessons>>((acc, lesson) => {
    acc[lesson.topic] = acc[lesson.topic] || [];
    acc[lesson.topic].push(lesson);
    return acc;
  }, {});

  return (
    <section className="card">
      <h1>Curriculum Map</h1>
      <p>Use this page to match lessons to the IBDP Computer Science 2025 specification.</p>
      {Object.entries(grouped).map(([topic, topicLessons]) => (
        <div key={topic} className="card">
          <h2>{topic}</h2>
          <table>
            <thead><tr><th>Specification ref</th><th>Lesson</th><th>Level</th></tr></thead>
            <tbody>
              {topicLessons.map((lesson) => (
                <tr key={lesson.slug}>
                  <td>{lesson.syllabusRef}</td>
                  <td><Link href={`/lessons/${lesson.slug}`}>{lesson.title}</Link></td>
                  <td>{lesson.level}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </section>
  );
}
