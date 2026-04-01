import { Platform } from "react-native";
import type { Order } from "@/src/types";

type OfflineDBModule = {
  initDB: () => void;
  saveOrderOffline: (order: Order) => void;
  getOrders: () => unknown[];
};

function getOfflineDBModule(): OfflineDBModule {
  if (Platform.OS === "web") {
    return require("./db.web") as OfflineDBModule;
  }

  return require("./db.native") as OfflineDBModule;
}

export function initDB() {
  return getOfflineDBModule().initDB();
}

export function saveOrderOffline(order: Order) {
  return getOfflineDBModule().saveOrderOffline(order);
}

export function getOrders() {
  return getOfflineDBModule().getOrders();
}
