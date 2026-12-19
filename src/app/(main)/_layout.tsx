import { Stack } from "expo-router";
import { CartProvider } from "@/features/cart/cart-context";

export default function MainLayout() {
  return (
    <CartProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </CartProvider>
  );
}
