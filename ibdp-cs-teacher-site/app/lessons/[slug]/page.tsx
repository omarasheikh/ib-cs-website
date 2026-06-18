import { getAllLessons, getLessonBySlug, markdownToHtml } from "@/lib/lessons";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return getAllLessons().map((lesson) => ({ slug: lesson.slug }));
}

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const exists = getAllLessons().some((lesson) => lesson.slug === slug);
  if (!exists) notFound();

  const lesson = getLessonBySlug(slug);
  return (
    <article>
      <div className="card">
        <span className="badge">{lesson.level}</span>
        <span className="badge">{lesson.syllabusRef}</span>
        <h1>{lesson.title}</h1>
        <p><strong>Topic:</strong> {lesson.topic}</p>
        {lesson.textbookLinks && <p><strong>Textbook link:</strong> {lesson.textbookLinks}</p>}
      </div>
      <div className="prose" dangerouslySetInnerHTML={{ __html: markdownToHtml(lesson.content) }} />
    </article>
  );
}
