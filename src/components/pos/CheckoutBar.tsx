import { createOrder } from "@/src/feature/orders/orderService";
import { processPayment } from "@/src/feature/payments/paymentService";
import { useOrderStore } from "@/src/store/orderStore";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function CheckoutBar() {
  const { items, clear } = useOrderStore();

  const total = items.reduce((s, i) => s + i.price * i.qty, 0);

  async function handleCheckout(method: "CASH" | "CARD" | "MOBILE_MONEY") {
    if (items.length === 0) return;

    try {
      // 💳 Step 1: process payment
      const payment = (await processPayment(total, method)) as {
        success: boolean;
      };

      if (!payment.success) return;

      // 🧾 Step 2: create order
      const order = createOrder(items, {
        paymentMethod: method,
      });

      console.log("Order saved:", order);

      // 🧹 Step 3: clear cart
      clear();
    } catch (err) {
      console.error("Checkout failed:", err);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.total}>Total: ${total}</Text>

      <TouchableOpacity
        style={[styles.button, styles.cash]}
        onPress={() => handleCheckout("CASH")}
      >
        <Text style={styles.text}>Pay Cash</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.mobile]}
        onPress={() => handleCheckout("MOBILE_MONEY")}
      >
        <Text style={styles.text}>Mobile Money</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.card]}
        onPress={() => handleCheckout("CARD")}
      >
        <Text style={styles.text}>Card</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
  total: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  button: {
    padding: 14,
    borderRadius: 8,
    marginBottom: 8,
  },
  cash: {
    backgroundColor: "#4CAF50",
  },
  mobile: {
    backgroundColor: "#2196F3",
  },
  card: {
    backgroundColor: "#000",
  },
  text: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});
