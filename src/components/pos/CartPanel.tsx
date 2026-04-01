import { useOrderStore } from "@/src/store/orderStore";
import { Button, Text, View } from "react-native";

export default function CartPanel() {
  const { items, removeItem } = useOrderStore();

  return (
    <View style={{ padding: 10 }}>
      {items.map((item) => (
        <View key={item.id}>
          <Text>
            {item.name} x{item.qty}
          </Text>
          <Button title="Remove" onPress={() => removeItem(item.id)} />
        </View>
      ))}
    </View>
  );
}
