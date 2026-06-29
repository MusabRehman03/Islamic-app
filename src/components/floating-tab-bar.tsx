import { View, Text, Pressable } from "react-native";
import { BookOpen, Mic2, Home as HomeIcon } from "lucide-react-native";
import type { LucideIcon } from "lucide-react-native";
import type { BottomTabBarProps } from "expo-router/build/react-navigation/bottom-tabs";

const TAB_CONFIG: Record<string, { label: string; Icon: LucideIcon }> = {
  index: { label: "Home", Icon: HomeIcon },
  books: { label: "Books", Icon: BookOpen },
  khutbat: { label: "Khutbat", Icon: Mic2 },
};

export default function FloatingTabBar({
  state,
  navigation,
  insets,
}: BottomTabBarProps) {
  return (
    <View
      className="absolute left-5 right-5"
      style={{ bottom: Math.max(insets.bottom, 24) }}
    >
      <View
        className="flex-row bg-[#101b2d] rounded-full px-2 py-2 justify-between"
        style={{
          shadowColor: "#000",
          shadowOpacity: 0.35,
          shadowRadius: 18,
          shadowOffset: { width: 0, height: 8 },
          elevation: 10,
        }}
      >
        {state.routes.map((route, index) => {
          const active = state.index === index;
          const config = TAB_CONFIG[route.name] ?? TAB_CONFIG.index;
          const { label, Icon } = config;

          return (
            <Pressable
              key={route.key}
              accessibilityRole="button"
              accessibilityState={active ? { selected: true } : {}}
              accessibilityLabel={label}
              onPress={() => {
                const event = navigation.emit({
                  type: "tabPress",
                  target: route.key,
                  canPreventDefault: true,
                });

                if (!active && !event.defaultPrevented) {
                  navigation.navigate(route.name, route.params);
                }
              }}
              className={`flex-1 items-center py-2.5 rounded-full ${
                active ? "bg-[#d4af37]/15" : ""
              }`}
            >
              <Icon size={20} color={active ? "#d4af37" : "#7686a4"} />
              <Text
                className={`text-[11px] font-semibold mt-1 ${
                  active ? "text-[#d4af37]" : "text-[#7686a4]"
                }`}
              >
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
