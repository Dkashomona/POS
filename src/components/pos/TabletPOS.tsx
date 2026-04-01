import { View } from "react-native";
import CartPanel from "./CartPanel";
import CheckoutBar from "./CheckoutBar";
import MenuPanel from "./MenuPanel";

export default function TabletPOS() {
  return (
    <View style={{ flex: 1, flexDirection: "row" }}>
      <View style={{ flex: 2 }}>
        <MenuPanel />
      </View>

      <View style={{ flex: 1 }}>
        <CartPanel />
        <CheckoutBar />
      </View>
    </View>
  );
}
