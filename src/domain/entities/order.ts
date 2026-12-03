type OrderData = {
  userId: string;
  status: string;
  value?: number;
};

export class Order {
  userId: string;
  status: string;
  value: number;

  constructor(orderData: OrderData) {
    this.userId = orderData.userId;
    this.status = orderData.status;
    this.value = orderData.value || 0;
  }
}
