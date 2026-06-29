import { useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  StatusBar,
  StyleSheet,
  Dimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Search } from "lucide-react-native";

import ContentCard from "@/components/library/content-card";
import {
  BOOKS,
  KHUTBAT,
  type LibraryItem,
} from "@/constants/library-content";

const HORIZONTAL_PADDING = 20;
const TAB_BAR_HEIGHT = 72;
const GRID_GAP = 12;
const SCREEN_WIDTH = Dimensions.get("window").width;
const CARD_WIDTH =
  (SCREEN_WIDTH - HORIZONTAL_PADDING * 2 - GRID_GAP) / 2;

type LibraryTab = "books" | "khutbat";

type LibraryScreenProps = {
  activeTab: LibraryTab;
};

export default function LibraryScreen({ activeTab }: LibraryScreenProps) {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState("");

  const tabBarOffset = Math.max(insets.bottom, 24) + TAB_BAR_HEIGHT;
  const source = activeTab === "books" ? BOOKS : KHUTBAT;

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return source;

    return source.filter(
      (item) =>
        item.title.toLowerCase().includes(normalized) ||
        item.description.toLowerCase().includes(normalized) ||
        item.arabicTitle.includes(query.trim()) ||
        item.category.toLowerCase().includes(normalized),
    );
  }, [query, source]);

  const placeholder =
    activeTab === "books" ? "Search books..." : "Search khutbat...";

  const renderItem = ({ item }: { item: LibraryItem }) => (
    <View style={[styles.gridItem, { width: CARD_WIDTH }]}>
      <ContentCard item={item} />
    </View>
  );

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" />

      <FlatList
        data={filteredItems}
        keyExtractor={(item) => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingTop: insets.top + 12,
            paddingBottom: tabBarOffset,
          },
        ]}
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={styles.searchBar}>
              <Search size={18} color="#7686a4" />
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder={placeholder}
                placeholderTextColor="#5c6b82"
                style={styles.searchInput}
                autoCorrect={false}
                autoCapitalize="none"
              />
            </View>

            {filteredItems.length === 0 && (
              <Text style={styles.emptyText}>No results found</Text>
            )}
          </View>
        }
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#0b1424",
  },
  header: {
    marginBottom: 16,
  },
  listContent: {
    paddingHorizontal: HORIZONTAL_PADDING,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    height: 48,
    borderRadius: 14,
    backgroundColor: "#141f33",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.07)",
    paddingHorizontal: 16,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    color: "#f4f6fa",
    fontSize: 14,
  },
  columnWrapper: {
    gap: GRID_GAP,
    marginBottom: GRID_GAP,
  },
  gridItem: {
    flexGrow: 0,
  },
  emptyText: {
    color: "#7686a4",
    textAlign: "center",
    fontSize: 14,
    marginTop: 40,
  },
});
