import { View, Text, Pressable, StyleSheet } from "react-native";

import {
  CATEGORY_COLORS,
  type LibraryItem,
} from "@/constants/library-content";

type ContentCardProps = {
  item: LibraryItem;
  onPress?: () => void;
};

export default function ContentCard({ item, onPress }: ContentCardProps) {
  const categoryStyle = CATEGORY_COLORS[item.category];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
    >
      <View style={styles.arabicHeader}>
        <View style={styles.accentBar} />
        <Text style={styles.arabicTitle} numberOfLines={2}>
          {item.arabicTitle}
        </Text>
      </View>

      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>

        <View style={styles.footer}>
          <View
            style={[
              styles.categoryPill,
              { backgroundColor: categoryStyle.bg },
            ]}
          >
            <Text style={[styles.categoryText, { color: categoryStyle.text }]}>
              {item.category}
            </Text>
          </View>
          <Text style={styles.meta}>{item.meta}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#141f33",
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: "rgba(255, 255, 255, 0.14)",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.28,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  cardPressed: {
    opacity: 0.92,
    transform: [{ scale: 0.98 }],
  },
  arabicHeader: {
    marginHorizontal: 10,
    marginTop: 10,
    borderRadius: 12,
    backgroundColor: "#1a2840",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
    paddingVertical: 14,
    paddingHorizontal: 12,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  accentBar: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 3,
    backgroundColor: "#d4af37",
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
  },
  arabicTitle: {
    color: "#d4af37",
    fontSize: 17,
    fontWeight: "600",
    textAlign: "center",
    lineHeight: 24,
  },
  body: {
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 12,
  },
  title: {
    color: "#f4f6fa",
    fontSize: 13,
    fontWeight: "700",
    lineHeight: 18,
  },
  description: {
    color: "#8fa3bf",
    fontSize: 11,
    lineHeight: 15,
    marginTop: 5,
    minHeight: 30,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 12,
    gap: 6,
  },
  categoryPill: {
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 4,
    maxWidth: "68%",
  },
  categoryText: {
    fontSize: 9,
    fontWeight: "600",
  },
  meta: {
    color: "#6b7f9e",
    fontSize: 10,
    fontWeight: "500",
    flexShrink: 0,
  },
});
