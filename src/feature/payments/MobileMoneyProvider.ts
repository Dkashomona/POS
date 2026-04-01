import { Alert } from "react-native";

export class MobileMoneyProvider {
  async pay(amount: number) {
    return new Promise((resolve) => {
      Alert.alert("Mobile Money", `Confirm payment of $${amount}`, [
        { text: "Cancel", onPress: () => resolve({ success: false }) },
        {
          text: "Confirm",
          onPress: () =>
            resolve({
              success: true,
              transactionId: "mm_" + Date.now(),
            }),
        },
      ]);
    });
  }
}
