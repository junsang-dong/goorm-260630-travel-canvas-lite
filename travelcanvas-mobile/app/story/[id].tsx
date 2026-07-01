import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { loadStories, deleteStory } from "@/services/storage";
import { Story } from "@/types";
import { COLORS } from "@/constants";
import HeroImage from "@/components/HeroImage";

export default function StoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [story, setStory] = useState<Story | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStories()
      .then((stories) => setStory(stories.find((s) => s.id === id) ?? null))
      .finally(() => setLoading(false));
  }, [id]);

  function handleDelete() {
    Alert.alert("여행 기록 삭제", "이 기록을 삭제하시겠어요?", [
      { text: "취소", style: "cancel" },
      {
        text: "삭제",
        style: "destructive",
        onPress: async () => {
          await deleteStory(id);
          router.back();
        },
      },
    ]);
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={COLORS.primary} size="large" />
      </View>
    );
  }

  if (!story) {
    return (
      <View style={styles.center}>
        <Text style={styles.notFound}>기록을 찾을 수 없어요</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 60 }}>
      <HeroImage uri={story.heroImage} alt={story.heroImageAlt} height={320} />

      <View style={styles.body}>
        <Text style={styles.title}>{story.title}</Text>

        <View style={styles.meta}>
          <Ionicons name="location-outline" size={14} color={COLORS.primary} />
          <Text style={styles.location}>
            {story.place ? `${story.place}, ` : ""}
            {story.city}, {story.country}
          </Text>
          <Text style={styles.dot}>·</Text>
          <Text style={styles.date}>
            {new Date(story.createdAt).toLocaleDateString("ko-KR", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </Text>
        </View>

        <View style={styles.summaryBox}>
          <Ionicons name="sparkles" size={14} color={COLORS.primary} />
          <Text style={styles.summary}>{story.summary}</Text>
        </View>

        <Text style={styles.content}>{story.content}</Text>

        <View style={styles.tags}>
          {story.hashtags.map((tag) => (
            <Text key={tag} style={styles.tag}>
              #{tag}
            </Text>
          ))}
        </View>

        <Pressable style={styles.deleteBtn} onPress={handleDelete}>
          <Ionicons name="trash-outline" size={16} color="#ef4444" />
          <Text style={styles.deleteBtnText}>삭제</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  notFound: { fontSize: 16, color: COLORS.textSecondary },
  body: { padding: 20 },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: COLORS.text,
    marginBottom: 10,
    lineHeight: 34,
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 16,
  },
  location: { fontSize: 13, color: COLORS.primary, fontWeight: "600" },
  dot: { color: COLORS.textSecondary, fontSize: 13 },
  date: { fontSize: 13, color: COLORS.textSecondary },
  summaryBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    backgroundColor: COLORS.primaryLight,
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
  },
  summary: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
    fontStyle: "italic",
    lineHeight: 22,
  },
  content: {
    fontSize: 16,
    color: COLORS.text,
    lineHeight: 26,
    marginBottom: 24,
  },
  tags: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 32 },
  tag: {
    fontSize: 13,
    color: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    fontWeight: "600",
  },
  deleteBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    borderWidth: 1,
    borderColor: "#ef4444",
    borderRadius: 12,
    paddingVertical: 12,
  },
  deleteBtnText: { color: "#ef4444", fontSize: 14, fontWeight: "600" },
});
