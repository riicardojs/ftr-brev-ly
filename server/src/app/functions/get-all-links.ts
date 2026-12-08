import { db } from "@/infra/db"
import { links } from "@/infra/db/schemas/links"

export async function getAllLinks({
  page = 1,
  pageSize = 100,
}: { page?: number; pageSize?: number } = {}) {
  const allLinks = await db
    .select({
      id: links.id,
      originalURL: links.url,
      shortURL: links.shortURL,
      visits: links.visits,
    })
    .from(links)
    .limit(pageSize)
    .offset((page - 1) * pageSize)

  return allLinks
}
