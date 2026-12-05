export class BrandNotExistsError extends Error {
  constructor() {
    super('Error: brand does not exist');
    this.name = 'BrandNotExistsError';
  }
}
