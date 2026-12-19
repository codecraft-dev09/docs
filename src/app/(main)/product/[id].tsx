import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useCart } from "@/features/cart/cart-context";
import { getProduct } from "@/features/products/api";
import type { Product } from "@/features/products/types";

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState(false);
  const { add } = useCart();

  useEffect(() => {
    async function loadProduct() {
      try {
        setProduct(await getProduct(id));
      } catch {
        setError(true);
      }
    }

    void loadProduct();
  }, [id]);

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>‹ Products</Text>
        </Pressable>
        <Pressable onPress={() => router.push("/cart")}>
          <Text style={styles.cart}>Cart</Text>
        </Pressable>
      </View>

      {product ? (
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.imageWrap}>
            <Image
              source={{ uri: product.image }}
              style={styles.image}
              contentFit="contain"
            />
          </View>
          <Text style={styles.category}>{product.category}</Text>
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.rating}>
            ★ {product.rating.rate} · {product.rating.count} reviews
          </Text>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>
          <Text style={styles.description}>{product.description}</Text>
          <Pressable style={styles.button} onPress={() => add(product)}>
            <Text style={styles.buttonText}>Add to cart</Text>
          </Pressable>
        </ScrollView>
      ) : error ? (
        <Text style={styles.message}>Product could not be loaded.</Text>
      ) : (
        <ActivityIndicator style={styles.loading} size="large" />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f7f7f5" },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
  },
  back: { color: "#222", fontSize: 16, fontWeight: "600" },
  cart: { color: "#222", fontSize: 14, fontWeight: "600" },
  content: { padding: 20, paddingBottom: 36 },
  imageWrap: {
    height: 280,
    backgroundColor: "white",
    borderRadius: 18,
    padding: 20,
    marginBottom: 22,
  },
  image: { width: "100%", height: "100%" },
  category: { color: "#777", textTransform: "capitalize", fontSize: 13 },
  title: {
    color: "#171717",
    fontSize: 23,
    lineHeight: 30,
    fontWeight: "700",
    marginTop: 7,
  },
  rating: { color: "#686868", marginTop: 9 },
  price: { color: "#171717", fontSize: 24, fontWeight: "700", marginTop: 17 },
  description: { color: "#555", fontSize: 15, lineHeight: 23, marginTop: 14 },
  button: {
    backgroundColor: "#171717",
    padding: 16,
    alignItems: "center",
    borderRadius: 12,
    marginTop: 24,
  },
  buttonText: { color: "white", fontWeight: "700", fontSize: 15 },
  loading: { marginTop: 60 },
  message: { padding: 20, color: "#8c2e2e" },
});
