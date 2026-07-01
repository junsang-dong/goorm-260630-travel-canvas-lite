import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { useRouter, useFocusEffect } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useCallback, useState } from "react";
import { loadStories } from "@/services/storage";
import { Story } from "@/types";
import { COLORS } from "@/constants";
import StoryCard from "@/components/StoryCard";

export default function HomeScreen() {
  const router = useRouter();
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      loadStories()
        .then(setStories)
        .finally(() => setLoading(false));
    }, [])
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.logo}>TravelCanvas</Text>
        <Pressable
          style={styles.fab}
          onPress={() => router.push("/write")}
        >
          <Ionicons name="add" size={22} color="#fff" />
          <Text style={styles.fabLabel}>New Story</Text>
        </Pressable>
      </View>

      {loading ? (
        <ActivityIndicator
          style={styles.loader}
          color={COLORS.primary}
          size="large"
        />
      ) : stories.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="airplane-outline" size={64} color={COLORS.border} />
          <Text style={styles.emptyTitle}>첫 여행을 기록해보세요</Text>
          <Text style={styles.emptySubtitle}>
            여행 이야기를 쓰면 AI가 분석하고{"\n"}아름다운 이미지를 추천해드려요
          </Text>
          <Pressable
            style={styles.emptyButton}
            onPress={() => router.push("/write")}
          >
            <Text style={styles.emptyButtonText}>+ 새 여행 기록</Text>
          </Pressable>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
        >
          <Text style={styles.sectionTitle}>최근 여행</Text>
          {stories.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.card,
  },
  logo: {
    fontSize: 22,
    fontWeight: "800",
    color: COLORS.primary,
    letterSpacing: -0.5,
  },
  fab: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 4,
  },
  fabLabel: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },
  loader: { flex: 1 },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 40,
    gap: 12,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.text,
    textAlign: "center",
  },
  emptySubtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 22,
  },
  emptyButton: {
    marginTop: 8,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
  },
  emptyButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },
  list: { paddingTop: 16, paddingBottom: 40 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.text,
    marginHorizontal: 20,
    marginBottom: 12,
  },
});
