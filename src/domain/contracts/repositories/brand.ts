export interface LoadBrandByNameRepository {
  loadByName: (input: LoadBrandByNameRepository.Input) => Promise<LoadBrandByNameRepository.Output>;
}

export namespace LoadBrandByNameRepository {
  export type Input = {
    name: string;
  };

  export type Output = { id: string; name: string; description: string } | null;
}
