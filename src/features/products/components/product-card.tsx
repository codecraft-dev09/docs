import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View } from "react-native";

import type { Product } from "../types";

type ProductCardProps = {
  product: Product;
  onPress: () => void;
};

export function ProductCard({ product, onPress }: ProductCardProps) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.card}>
      <Image
        source={{ uri: product.image }}
        style={styles.image}
        contentFit="contain"
      />
      <View style={styles.details}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.title} numberOfLines={2}>
          {product.title}
        </Text>
        <Text style={styles.price}>${product.price.toFixed(2)}</Text>
      </View>
      <Text style={styles.arrow}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
  },
  image: { width: 68, height: 68 },
  details: { flex: 1, marginHorizontal: 12 },
  category: { color: "#777", fontSize: 11, textTransform: "capitalize" },
  title: {
    color: "#222",
    fontWeight: "600",
    fontSize: 14,
    lineHeight: 19,
    marginTop: 3,
  },
  price: { color: "#171717", fontWeight: "700", marginTop: 6 },
  arrow: { color: "#999", fontSize: 25 },
});
