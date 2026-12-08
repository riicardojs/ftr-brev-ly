import { getAllLinks } from "@/app/functions/get-all-links"
import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod"
import { getAllLinkSchema } from "../swagger/get-all-links-schema"

export const getAllLinkRoute: FastifyPluginAsyncZod = async server => {
  server.get("/links", { schema: getAllLinkSchema }, async (request, reply) => {
    const { page, pageSize } = request.query
    const links = await getAllLinks({ page, pageSize })

    return reply.status(200).send(links)
  })
}
