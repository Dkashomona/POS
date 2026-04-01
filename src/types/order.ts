import { CartItem } from "./menu";

export type OrderStatus = "PENDING" | "PAID";

export type Order = {
  id: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  createdAt: number;

  // optional (future-ready)
  tableId?: string;
  customerId?: string;
  synced?: boolean;
};
