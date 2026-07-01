import "../global.css";
import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="story/[id]"
            options={{
              headerShown: true,
              headerTitle: "",
              headerTransparent: true,
              headerBackTitle: "뒤로",
            }}
          />
          <Stack.Screen
            name="write"
            options={{
              headerShown: true,
              headerTitle: "새 여행 기록",
              presentation: "modal",
            }}
          />
          <Stack.Screen
            name="image-picker"
            options={{
              headerShown: true,
              headerTitle: "이미지 선택",
              presentation: "modal",
            }}
          />
        </Stack>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
