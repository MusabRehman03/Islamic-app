import { View, Text, Pressable } from "react-native";

import {
  CATEGORY_COLORS,
  type LibraryItem,
} from "@/constants/library-content";

type HomeListItemProps = {
  item: LibraryItem;
  onPress?: () => void;
};

export default function HomeListItem({ item, onPress }: HomeListItemProps) {
  const categoryStyle = CATEGORY_COLORS[item.category];

  return (
    <Pressable
      onPress={onPress}
      className="flex-row rounded-2xl bg-[#141f33] border border-white/10 overflow-hidden active:opacity-90"
    >
      <View className="w-1 bg-[#d4af37]" />

      <View className="flex-1 px-3.5 py-3.5">
        <View className="flex-row items-start justify-between gap-2">
          <View className="flex-1">
            <Text className="text-[#d4af37] text-[13px] font-semibold" numberOfLines={1}>
              {item.arabicTitle}
            </Text>
            <Text className="text-white text-[14px] font-bold mt-1" numberOfLines={1}>
              {item.title}
            </Text>
          </View>
          <Text className="text-[#6b7f9e] text-[11px] font-medium mt-0.5">
            {item.meta}
          </Text>
        </View>

        <Text className="text-[#8fa3bf] text-[12px] mt-1.5 leading-4" numberOfLines={2}>
          {item.description}
        </Text>

        <View className="mt-2.5 self-start rounded-full px-2.5 py-1" style={{ backgroundColor: categoryStyle.bg }}>
          <Text className="text-[10px] font-semibold" style={{ color: categoryStyle.text }}>
            {item.category}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
