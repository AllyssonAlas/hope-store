export interface SaveOrderRepository {
  save: (input: SaveOrderRepository.Input) => Promise<SaveOrderRepository.Output>;
}

export namespace SaveOrderRepository {
  export type Input = {
    userId: string;
    status: string;
    value: number;
  };

  export type Output = {
    id: string;
    status: string;
    value: number;
  };
}
