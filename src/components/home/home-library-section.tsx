import { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { BookOpen, Mic2 } from "lucide-react-native";
import { useRouter } from "expo-router";

import HomeListItem from "@/components/home/home-list-item";
import { BOOKS, KHUTBAT } from "@/constants/library-content";

const LATEST_COUNT = 2;

type HomeTab = "books" | "khutbat";

export default function HomeLibrarySection() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<HomeTab>("books");

  const items =
    activeTab === "books"
      ? BOOKS.slice(0, LATEST_COUNT)
      : KHUTBAT.slice(0, LATEST_COUNT);

  return (
    <View className="mt-6 px-5">
      <View className="flex-row items-center justify-between mb-4">
        <Text className="text-white text-[17px] font-bold">Popular</Text>
        <Pressable
          onPress={() =>
            router.navigate(
              activeTab === "books" ? "/(tabs)/books" : "/(tabs)/khutbat",
            )
          }
        >
          <Text className="text-[#d4af37] text-[13px] font-semibold">
            View all
          </Text>
        </Pressable>
      </View>

      <View className="flex-row rounded-2xl bg-[#141f33] border border-white/10 p-1.5 mb-4">
        <Pressable
          onPress={() => setActiveTab("books")}
          className={`flex-1 flex-row items-center justify-center rounded-xl py-2.5 ${
            activeTab === "books" ? "bg-[#d4af37]" : ""
          }`}
        >
          <BookOpen
            size={15}
            color={activeTab === "books" ? "#0b1424" : "#7686a4"}
          />
          <Text
            className={`text-[13px] font-semibold ml-2 ${
              activeTab === "books" ? "text-[#0b1424]" : "text-[#7686a4]"
            }`}
          >
            Books
          </Text>
        </Pressable>

        <Pressable
          onPress={() => setActiveTab("khutbat")}
          className={`flex-1 flex-row items-center justify-center rounded-xl py-2.5 ${
            activeTab === "khutbat" ? "bg-[#d4af37]" : ""
          }`}
        >
          <Mic2
            size={15}
            color={activeTab === "khutbat" ? "#0b1424" : "#7686a4"}
          />
          <Text
            className={`text-[13px] font-semibold ml-2 ${
              activeTab === "khutbat" ? "text-[#0b1424]" : "text-[#7686a4]"
            }`}
          >
            Khutbat
          </Text>
        </Pressable>
      </View>

      <View className="gap-3">
        {items.map((item) => (
          <HomeListItem key={item.id} item={item} />
        ))}
      </View>
    </View>
  );
}
