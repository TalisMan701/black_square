export interface IProduct {
  id: string;
  type: string;
  name: string;
  description: string;
  payload: Payload;
  currency: string;
  price: string;
  isArchived: boolean;
  updatedAt: string;
  createdAt: string;
}

interface Payload {
  tokenTypeName: string;
  count: number;
}
