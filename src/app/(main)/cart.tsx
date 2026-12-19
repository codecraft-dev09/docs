import { Image } from "expo-image";
import { router } from "expo-router";
import { useMemo, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useCart } from "@/features/cart/cart-context";

export default function CartScreen() {
  const { items, remove, clear } = useCart();
  const total = useMemo(
    () => items.reduce((sum, product) => sum + product.price, 0),
    [items],
  );
  const [orderPlaced, setOrderPlaced] = useState(false);
  const checkout = () => {
    clear();
    setOrderPlaced(true);
  };

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>‹ Back</Text>
        </Pressable>
        <Text style={styles.title}>Your cart</Text>
      </View>
      {items.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>
            {orderPlaced ? "Order placed!" : "Your cart is empty"}
          </Text>

          <Text style={styles.muted}>
            {orderPlaced
              ? "Thanks — your demo order is confirmed."
              : "Add a product to get started."}
          </Text>

          <Pressable
            style={styles.button}
            onPress={() => router.replace("/(main)/(tabs)/products")}
          >
            <Text style={styles.buttonText}>
              {orderPlaced ? "Continue shopping" : "Browse products"}
            </Text>
          </Pressable>
        </View>
      ) : (
        <>
          <FlatList
            data={items}
            keyExtractor={(product, index) => `${product.id}-${index}`}
            contentContainerStyle={styles.list}
            renderItem={({ item, index }) => (
              <View style={styles.line}>
                <Image
                  source={{ uri: item.image }}
                  style={styles.image}
                  contentFit="contain"
                />
                <View style={styles.info}>
                  <Text numberOfLines={2} style={styles.name}>
                    {item.title}
                  </Text>
                  <Text style={styles.muted}>${item.price.toFixed(2)}</Text>
                </View>
                <Pressable onPress={() => remove(index)}>
                  <Text style={styles.remove}>Remove</Text>
                </Pressable>
              </View>
            )}
          />
          <View style={styles.footer}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.total}>${total.toFixed(2)}</Text>
            </View>
            <Pressable style={styles.button} onPress={checkout}>
              <Text style={styles.buttonText}>Checkout</Text>
            </Pressable>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f7f7f5" },
  header: { padding: 20 },
  back: { color: "#555", fontSize: 15, marginBottom: 12 },
  title: { color: "#171717", fontWeight: "700", fontSize: 28 },
  list: { paddingHorizontal: 16 },
  line: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    padding: 12,
    borderRadius: 14,
    marginBottom: 10,
  },
  image: { width: 58, height: 58 },
  info: { flex: 1, marginHorizontal: 12 },
  name: { color: "#222", fontSize: 14, fontWeight: "600", lineHeight: 19 },
  muted: { color: "#777", marginTop: 5 },
  remove: { color: "#9b3b32", fontSize: 12, fontWeight: "600" },
  footer: { padding: 20, backgroundColor: "white" },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  totalLabel: { color: "#555", fontSize: 16 },
  total: { color: "#171717", fontSize: 20, fontWeight: "700" },
  button: {
    backgroundColor: "#171717",
    padding: 16,
    alignItems: "center",
    borderRadius: 12,
  },
  buttonText: { color: "white", fontWeight: "700", fontSize: 15 },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  emptyTitle: { fontSize: 20, color: "#171717", fontWeight: "700" },
});
