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
import { Image } from "expo-image";
import { loadStories } from "@/services/storage";
import { Story } from "@/types";
import { COLORS } from "@/constants";

export default function TimelineScreen() {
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
        <Text style={styles.headerTitle}>Timeline</Text>
      </View>

      {loading ? (
        <ActivityIndicator
          style={styles.loader}
          color={COLORS.primary}
          size="large"
        />
      ) : stories.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="map-outline" size={64} color={COLORS.border} />
          <Text style={styles.emptyText}>아직 기록된 여행이 없어요</Text>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <Text style={styles.label}>오늘</Text>
          {stories.map((story, index) => (
            <View key={story.id}>
              <View style={styles.lineContainer}>
                <View
                  style={[
                    styles.line,
                    index === stories.length - 1 && styles.lastLine,
                  ]}
                />
                <View style={styles.dot} />
              </View>

              <Pressable
                style={styles.item}
                onPress={() => router.push(`/story/${story.id}`)}
              >
                <Image
                  source={{ uri: story.heroImageThumb || story.heroImage }}
                  style={styles.thumb}
                  contentFit="cover"
                  transition={200}
                />
                <View style={styles.itemBody}>
                  <Text style={styles.itemCity}>
                    {story.city}, {story.country}
                  </Text>
                  <Text style={styles.itemTitle} numberOfLines={1}>
                    {story.title}
                  </Text>
                  <Text style={styles.itemDate}>
                    {new Date(story.createdAt).toLocaleDateString("ko-KR", {
                      month: "short",
                      day: "numeric",
                    })}
                  </Text>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={16}
                  color={COLORS.textSecondary}
                />
              </Pressable>
            </View>
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.card,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: COLORS.text,
  },
  loader: { flex: 1 },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  content: { padding: 20, paddingBottom: 40 },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.textSecondary,
    marginBottom: 12,
  },
  lineContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginLeft: 8,
    height: 24,
  },
  line: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: -100,
    width: 2,
    backgroundColor: COLORS.border,
  },
  lastLine: { bottom: 0 },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.primary,
    marginLeft: -4,
    marginTop: 7,
    zIndex: 1,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderRadius: 12,
    marginLeft: 24,
    marginBottom: 12,
    padding: 12,
    gap: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  thumb: {
    width: 56,
    height: 56,
    borderRadius: 8,
  },
  itemBody: { flex: 1 },
  itemCity: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.primary,
  },
  itemTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.text,
    marginTop: 2,
  },
  itemDate: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
});
