import { addCategory, addProduct } from "@/src/services/data/menuService";
import { useState } from "react";
import { Button, Text, TextInput, View } from "react-native";

export default function AdminScreen() {
  const [catName, setCatName] = useState("");
  const [prodName, setProdName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [categoryId, setCategoryId] = useState("");

  function handleAddCategory() {
    addCategory({
      id: Date.now().toString(),
      name: catName,
    });

    setCatName("");
  }

  function handleAddProduct() {
    addProduct({
      id: Date.now().toString(),
      name: prodName,
      price: Number(price),
      image,
      categoryId,
    });

    setProdName("");
    setPrice("");
    setImage("");
    setCategoryId("");
  }

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>Add Category</Text>

      <TextInput
        placeholder="Category Name"
        value={catName}
        onChangeText={setCatName}
      />
      <Button title="Add Category" onPress={handleAddCategory} />

      <Text style={{ marginTop: 20, fontSize: 18 }}>Add Product</Text>

      <TextInput
        placeholder="Name"
        value={prodName}
        onChangeText={setProdName}
      />

      <TextInput placeholder="Price" value={price} onChangeText={setPrice} />

      <TextInput
        placeholder="Image URL"
        value={image}
        onChangeText={setImage}
      />

      <TextInput
        placeholder="Category ID"
        value={categoryId}
        onChangeText={setCategoryId}
      />

      <Button title="Add Product" onPress={handleAddProduct} />
    </View>
  );
}
