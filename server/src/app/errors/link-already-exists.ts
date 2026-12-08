export class LinkAlreadyExists extends Error {
  statusCode = 409

  constructor() {
    super("O Link já existe!")
  }
}
