import { notFound } from "next/navigation";
import { lessons } from "@/content/catalog";
import DatabaseIndexing from "@/lessons/database-indexing";
import { exhibits } from "./registry";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return lessons.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return {
    title:
      lessons.find((lesson) => lesson.slug === slug)?.title ?? "Exhibition",
  };
}
export default async function LessonPage({ params }: Props) {
  const { slug } = await params;
  const lesson = lessons.find((entry) => entry.slug === slug);
  if (!lesson) notFound();
  if (slug === "database-indexing") return <DatabaseIndexing />;
  const load = exhibits[slug];
  if (!load) notFound();
  const { default: Lesson } = await load();
  return <Lesson lesson={lesson} />;
}
