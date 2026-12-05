type ProductData = {
  id?: string;
  name: string;
  description: string;
  brand: string;
  price: number;
  quantity: number;
};

export class Product {
  id?: string;
  name: string;
  description: string;
  brand: string;
  price: number;
  quantity: number;

  constructor(productData: ProductData) {
    this.id = productData.id;
    this.name = productData.name;
    this.description = productData.description;
    this.brand = productData.brand;
    this.price = productData.price;
    this.quantity = productData.quantity;
  }
}
