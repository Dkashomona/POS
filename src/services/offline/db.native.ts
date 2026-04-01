import { Order } from "@/src/types";
import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("resto.db");

export function initDB() {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      data TEXT,
      synced INTEGER
    );
  `);
}

export function saveOrderOffline(order: Order) {
  db.runSync("INSERT INTO orders (id, data, synced) VALUES (?, ?, ?)", [
    order.id,
    JSON.stringify(order),
    0,
  ]);
}

export function getOrders() {
  return db.getAllSync("SELECT * FROM orders");
}
