import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "@/constants";

type IconName = React.ComponentProps<typeof Ionicons>["name"];

function tabIcon(focused: boolean, icon: IconName, activeIcon: IconName) {
  return (
    <Ionicons
      name={focused ? activeIcon : icon}
      size={24}
      color={focused ? COLORS.primary : COLORS.textSecondary}
    />
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textSecondary,
        tabBarStyle: {
          borderTopWidth: 1,
          borderTopColor: COLORS.border,
          backgroundColor: COLORS.card,
          paddingBottom: 8,
          height: 60,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ focused }) =>
            tabIcon(focused, "home-outline", "home"),
        }}
      />
      <Tabs.Screen
        name="timeline"
        options={{
          title: "Timeline",
          tabBarIcon: ({ focused }) =>
            tabIcon(focused, "map-outline", "map"),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Settings",
          tabBarIcon: ({ focused }) =>
            tabIcon(focused, "settings-outline", "settings"),
        }}
      />
    </Tabs>
  );
}
