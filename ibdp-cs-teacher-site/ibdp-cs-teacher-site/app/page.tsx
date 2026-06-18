import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <h1>IBDP Computer Science</h1>
        <p>A lesson-by-lesson learning hub for the 2025 syllabus, first assessment 2027.</p>
        <p><Link href="/lessons">Start with lessons →</Link></p>
      </section>
      <section className="grid">
        <div className="card"><h2>For SL and HL</h2><p>Lessons are labelled SL, HL, or SL/HL so students can find the correct material.</p></div>
        <div className="card"><h2>Mapped to the specification</h2><p>Each lesson includes a topic and syllabus reference for easy course tracking.</p></div>
        <div className="card"><h2>Markdown content</h2><p>Lesson content lives in simple Markdown files in <code>content/lessons</code>.</p></div>
      </section>
    </>
  );
}
