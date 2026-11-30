import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";

const directory = join(process.cwd(), "content");

export function getPages() {
  return readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map(({ name }) => {
      const slug = name.slice(0, -3);
      const { data, content } = matter(readFileSync(join(directory, name), "utf8"));
      const { title, description } = data;

      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ||
          typeof title !== "string" || !title.trim() ||
          typeof description !== "string" || !description.trim()) {
        throw new Error(`Invalid filename or missing title or description in content/${name}`);
      }

      return { slug, title, description, content };
    })
    .sort((a, b) => a.slug.localeCompare(b.slug));
}
