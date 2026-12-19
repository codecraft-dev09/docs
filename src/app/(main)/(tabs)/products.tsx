import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useCart } from "@/features/cart/cart-context";
import { getProducts } from "@/features/products/api";
import { ProductCard } from "@/features/products/components/product-card";
import type { Product } from "@/features/products/types";

export default function ProductsScreen() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { items } = useCart();

  useEffect(() => {
    async function loadProducts() {
      try {
        setProducts(await getProducts());
      } catch {
        setError(
          "Products could not be loaded. Check your connection and try again.",
        );
      } finally {
        setLoading(false);
      }
    }

    void loadProducts();
  }, []);

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>FAKE STORE</Text>
          <Text style={styles.title}>Products</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push("/cart")}
          style={styles.cartButton}
        >
          <Text style={styles.cartText}>Cart ({items.length})</Text>
        </Pressable>
      </View>

      {loading ? (
        <ActivityIndicator style={styles.loading} size="large" color="#222" />
      ) : null}

      {error ? <Text style={styles.message}>{error}</Text> : null}

      <FlatList
        data={products}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => router.push(`/product/${item.id}`)}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f7f7f5" },
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  eyebrow: {
    color: "#777",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.4,
  },
  title: { color: "#171717", fontSize: 28, fontWeight: "700", marginTop: 3 },
  cartButton: {
    backgroundColor: "#171717",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
  },
  cartText: { color: "white", fontSize: 13, fontWeight: "600" },
  list: { paddingHorizontal: 16, paddingBottom: 24 },
  loading: { marginTop: 32 },
  message: { color: "#8c2e2e", padding: 20 },
});
