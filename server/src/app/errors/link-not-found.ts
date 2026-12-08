export class LinkNotFound extends Error {
  statusCode = 404

  constructor() {
    super("Link não encontrado!")
  }
}
