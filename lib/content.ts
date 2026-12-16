import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { z } from "zod";

const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const common = z.object({
  title: z.string().trim().min(1),
  slug,
  order: z.number().int().positive(),
  summary: z.string().trim().min(1),
  estMinutes: z.number().int().positive(),
});
const moduleSchema = common.extend({ part: z.enum(["A", "B"]) });
const lessonSchema = common.extend({
  module: slug,
  lastVerified: z.string().date().nullable(),
  sources: z.array(z.object({
    label: z.string().trim().min(1),
    url: z.string().url().refine((url) => /^https?:\/\//i.test(url)),
  })),
  tags: z.array(z.string().trim().min(1)),
  status: z.enum(["draft", "reviewed"]),
  relatedAreas: z.array(slug).optional(),
}).superRefine((lesson, context) => {
  if (lesson.status !== "reviewed") return;
  if (!lesson.lastVerified) {
    context.addIssue({ code: "custom", path: ["lastVerified"], message: "Reviewed lessons require a verification date." });
  }
  if (!lesson.sources.length) {
    context.addIssue({ code: "custom", path: ["sources"], message: "Reviewed lessons require at least one source." });
  }
});

function readContent<T>(file: string, schema: z.ZodType<T>) {
  const { data, content } = matter(readFileSync(file, "utf8"));
  if (data.lastVerified instanceof Date) {
    data.lastVerified = data.lastVerified.toISOString().slice(0, 10);
  }
  const result = schema.safeParse(data);
  if (!result.success) throw new Error(`${file}: ${result.error.message}`);
  return { metadata: result.data, content };
}

export function getModules() {
  const root = join(process.cwd(), "content", "modules");
  return readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map(({ name }) => {
      const directory = join(root, name);
      const { metadata } = readContent(join(directory, "index.mdx"), moduleSchema);
      if (metadata.slug !== name) throw new Error(`${directory}: module slug must match the folder.`);
      const lessons = readdirSync(directory)
        .filter((file) => file.endsWith(".mdx") && file !== "index.mdx")
        .map((file) => {
          const lesson = readContent(join(directory, file), lessonSchema);
          if (lesson.metadata.module !== name || `${lesson.metadata.slug}.mdx` !== file) {
            throw new Error(`${directory}/${file}: lesson slugs must match the folder and filename.`);
          }
          return { ...lesson.metadata, content: lesson.content };
        })
        .sort((left, right) => left.order - right.order || left.slug.localeCompare(right.slug));
      if (!lessons.length) throw new Error(`${directory}: module requires at least one lesson.`);
      return { ...metadata, lessons };
    })
    .sort((left, right) => left.part.localeCompare(right.part) || left.order - right.order || left.slug.localeCompare(right.slug));
}

export function lessonHref(lesson: { module: string; slug: string }) {
  return `/learn/${lesson.module}/${lesson.slug}/`;
}
