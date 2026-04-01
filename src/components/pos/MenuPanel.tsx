import { getCategories, getProducts } from "@/src/services/data/menuService";
import { useOrderStore } from "@/src/store/orderStore";
import { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
const categories = getCategories();
const products = getProducts();
export default function MenuPanel() {
  const addItem = useOrderStore((s) => s.addItem);
  const [selectedCategory, setSelectedCategory] = useState(categories[0].id);

  const filteredProducts = products.filter(
    (p) => p.categoryId === selectedCategory,
  );

  return (
    <View style={{ flex: 1 }}>
      {/* 🔥 Categories (ADMIN DRIVEN) */}
      <View style={styles.tabs}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            onPress={() => setSelectedCategory(cat.id)}
            style={[
              styles.tab,
              selectedCategory === cat.id && styles.activeTab,
            ]}
          >
            <Text style={styles.tabText}>{cat.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* 🔥 Products */}
      <FlatList
        data={filteredProducts}
        numColumns={2}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => addItem(item)}>
            <Text style={styles.name}>{item.name}</Text>
            <Text>${item.price}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  tabs: {
    flexDirection: "row",
    marginBottom: 10,
  },
  tab: {
    padding: 10,
    backgroundColor: "#eee",
    marginRight: 5,
    borderRadius: 6,
  },
  activeTab: {
    backgroundColor: "#333",
  },
  tabText: {
    color: "#000",
  },
  card: {
    flex: 1,
    backgroundColor: "#fff",
    margin: 5,
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
    elevation: 2,
  },
  name: {
    fontWeight: "bold",
  },
});
