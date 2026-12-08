import { z } from "zod"

export const getAllLinkSchema = {
  summary: "Get all links",
  tags: ["links"],
  querystring: z.object({
    page: z.coerce.number().int().positive().optional(),
    pageSize: z.coerce.number().int().positive().max(100).optional(),
  }),
  response: {
    200: z.array(
      z.object({
        id: z.string(),
        shortURL: z.string(),
        originalURL: z.string(),
        visits: z.number(),
      })
    ),
    400: z.object({
      message: z.string(),
    }),
    500: z.object({
      message: z.string(),
    }),
  },
}
