import fs from "fs";
import path from "path";

export type LessonMeta = {
  title: string;
  slug: string;
  topic: string;
  syllabusRef: string;
  level: "SL" | "HL" | "SL/HL";
  order: number;
  summary: string;
  textbookLinks?: string;
};

export type Lesson = LessonMeta & { content: string };

const lessonsDirectory = path.join(process.cwd(), "content", "lessons");

function parseFrontMatter(fileContent: string): { meta: Omit<LessonMeta, "slug">; content: string } {
  const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(fileContent);
  if (!match) throw new Error("Lesson markdown must include YAML-style front matter.");

  const frontMatter = match[1];
  const content = match[2];
  const data: Record<string, string> = {};

  frontMatter.split("\n").forEach((line) => {
    const [key, ...rest] = line.split(":");
    data[key.trim()] = rest.join(":").trim().replace(/^"|"$/g, "");
  });

  return {
    meta: {
      title: data.title,
      topic: data.topic,
      syllabusRef: data.syllabusRef,
      level: data.level as LessonMeta["level"],
      order: Number(data.order),
      summary: data.summary,
      textbookLinks: data.textbookLinks
    },
    content
  };
}

export function getAllLessons(): LessonMeta[] {
  const files = fs.readdirSync(lessonsDirectory).filter((file) => file.endsWith(".md"));

  return files
    .map((file) => {
      const slug = file.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(lessonsDirectory, file), "utf8");
      const { meta } = parseFrontMatter(raw);
      return { ...meta, slug };
    })
    .sort((a, b) => a.order - b.order);
}

export function getLessonBySlug(slug: string): Lesson {
  const raw = fs.readFileSync(path.join(lessonsDirectory, `${slug}.md`), "utf8");
  const parsed = parseFrontMatter(raw);
  return { ...parsed.meta, slug, content: parsed.content };
}

export function markdownToHtml(markdown: string): string {
  return markdown
    .replace(/^### (.*$)/gim, "<h3>$1</h3>")
    .replace(/^## (.*$)/gim, "<h2>$1</h2>")
    .replace(/^# (.*$)/gim, "<h1>$1</h1>")
    .replace(/\*\*(.*?)\*\*/gim, "<strong>$1</strong>")
    .replace(/^- (.*$)/gim, "<li>$1</li>")
    .replace(/(<li>[\s\S]*?<\/li>)/gim, "<ul>$1</ul>")
    .replace(/\n\n/gim, "</p><p>")
    .replace(/^(.+)$/gim, "<p>$1</p>")
    .replace(/<p><h/g, "<h")
    .replace(/<\/h([1-3])><\/p>/g, "</h$1>")
    .replace(/<p><ul>/g, "<ul>")
    .replace(/<\/ul><\/p>/g, "</ul>");
}
