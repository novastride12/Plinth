import { redirect } from "next/navigation";
import { getModules } from "../../../../../lib/content";

type Params = { module: string; lesson: string };

export function generateStaticParams(): Params[] {
  return getModules().flatMap(({ slug, lessons }) => lessons.map((lesson) => ({ module: slug, lesson: lesson.slug })));
}

export const dynamicParams = false;

export default async function LegacyLessonPage({ params }: { params: Promise<Params> }) {
  const { module } = await params;
  redirect(`/guide/#${module}`);
}
