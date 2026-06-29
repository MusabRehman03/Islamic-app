import React from "react";
import { View, Text, ScrollView, StatusBar } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { LucideIcon } from "lucide-react-native";
import {
  Sunrise,
  Sun,
  Cloud,
  Sunset,
  Moon,
} from "lucide-react-native";

import HomeHero from "@/components/home/home-hero";
import HomeLibrarySection from "@/components/home/home-library-section";

const HORIZONTAL_PADDING = 20;
const HEADER_TOP_OFFSET = 12;
const TAB_BAR_HEIGHT = 72;

const CARD_SHADOW = {
  shadowColor: "#000",
  shadowOpacity: 0.18,
  shadowRadius: 22,
  shadowOffset: { width: 0, height: 12 },
  elevation: 8,
} as const;

type Prayer = {
  name: string;
  time: string;
  Icon: LucideIcon;
  active?: boolean;
};

const prayers: Prayer[] = [
  { name: "Fajr", time: "04:35", Icon: Sunrise },
  { name: "Dhuhr", time: "12:20", Icon: Sun, active: true },
  { name: "Asr", time: "03:45", Icon: Cloud },
  { name: "Maghrib", time: "07:15", Icon: Sunset },
  { name: "Isha", time: "08:45", Icon: Moon },
];

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const tabBarOffset = Math.max(insets.bottom, 24) + TAB_BAR_HEIGHT;

  const nextPrayer = prayers.find((p) => p.active) ?? prayers[0];

  return (
    <View className="flex-1 bg-[#0b1424]">
      <StatusBar barStyle="light-content" />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: tabBarOffset + 16 }}
        showsVerticalScrollIndicator={false}
      >
        <HomeHero
          paddingTop={insets.top + HEADER_TOP_OFFSET}
          paddingHorizontal={HORIZONTAL_PADDING}
          nextPrayerName={nextPrayer.name}
        />

        <View
          className="bg-white rounded-3xl flex-row justify-between -mt-6"
          style={{
            marginHorizontal: HORIZONTAL_PADDING,
            paddingHorizontal: 10,
            paddingVertical: 18,
            ...CARD_SHADOW,
          }}
        >
          {prayers.map(({ name, time, Icon, active }) => (
            <View key={name} className="items-center flex-1">
              <View
                className={`w-10 h-10 rounded-full items-center justify-center mb-2 ${
                  active ? "bg-[#fbeecb]" : "bg-[#f3f4f6]"
                }`}
              >
                <Icon size={17} color={active ? "#b9852f" : "#7c889a"} />
              </View>
              <Text
                className={`text-[10px] font-semibold ${
                  active ? "text-[#b9852f]" : "text-[#8a93a3]"
                }`}
              >
                {name}
              </Text>
              <Text className="text-[12px] font-bold mt-0.5 text-[#1c1b17]">
                {time}
              </Text>
            </View>
          ))}
        </View>

        <HomeLibrarySection />
      </ScrollView>
    </View>
  );
}
