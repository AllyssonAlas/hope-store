export interface CreateProductRepository {
  create: (input: CreateProductRepository.Input) => Promise<void>;
}

export namespace CreateProductRepository {
  export type Input = {
    name: string;
    description: string;
    brand: string;
    price: number;
    quantity: number;
  };
}

export interface LoadProductsListByIdRepository {
  loadListById: (input: LoadProductsListByIdRepository.Input) => Promise<LoadProductsListByIdRepository.Output>;
}

export namespace LoadProductsListByIdRepository {
  export type Input = {
    ids: string[];
  };

  export type Output = Array<{
    id: string;
    name: string;
    description: string;
    price: number;
    quantity: number;
  }>;
}
