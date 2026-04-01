import { saveOrderOffline } from "@/src/services/offline/db";
import { addToQueue } from "@/src/services/sync/syncQueue";
import { CartItem, Order } from "@/src/types";

// ✅ Extendable options
type CreateOrderOptions = {
  autoSync?: boolean;
  tableId?: string;
  customerId?: string;
  paymentMethod?: "CASH" | "CARD" | "MOBILE_MONEY";
};

// ✅ Cross-platform safe ID generator
function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
}

export function createOrder(
  items: CartItem[],
  options: CreateOrderOptions = {},
): Order {
  const {
    autoSync = true,
    tableId,
    customerId,
    paymentMethod = "CASH",
  } = options;

  // ✅ Prevent invalid orders
  if (!items || items.length === 0) {
    throw new Error("Cannot create order with empty items");
  }

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const order: Order = {
    id: generateId(), // ✅ fixed
    items,
    total,
    status: "PENDING",
    createdAt: Date.now(),
    synced: false,

    // optional fields
    tableId,
    customerId,
  };

  // ✅ Always save locally first (offline-first rule)
  saveOrderOffline(order);

  // ✅ Queue for sync
  if (autoSync) {
    addToQueue({
      id: order.id,
      type: "CREATE_ORDER",
      payload: {
        ...order,
        paymentMethod, // extend payload without polluting Order type
      },
    });
  }

  return order;
}
