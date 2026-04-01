import { Order } from "@/src/types";

let webOrders: Order[] = [];

export function initDB() {
  // no-op for web
}

export function saveOrderOffline(order: Order) {
  webOrders.push(order);
  console.log("Saved in web memory:", webOrders);
}

export function getOrders() {
  return webOrders;
}
