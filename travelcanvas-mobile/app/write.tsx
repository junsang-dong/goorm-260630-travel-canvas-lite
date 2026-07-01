import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  StyleSheet,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { analyzeTravel } from "@/services/openai";
import { searchPhotos } from "@/services/unsplash";
import { saveStory } from "@/services/storage";
import { AIAnalysis, UnsplashPhoto } from "@/types";
import { COLORS } from "@/constants";
import HeroImage from "@/components/HeroImage";
import ImagePickerGrid from "@/components/ImagePicker";
import { Ionicons } from "@expo/vector-icons";
import * as Crypto from "expo-crypto";

type Step = "write" | "images" | "preview";

export default function WriteScreen() {
  const router = useRouter();

  const [step, setStep] = useState<Step>("write");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState("");

  const [analysis, setAnalysis] = useState<AIAnalysis | null>(null);
  const [photos, setPhotos] = useState<UnsplashPhoto[]>([]);
  const [selectedPhoto, setSelectedPhoto] = useState<UnsplashPhoto | null>(
    null
  );

  async function handleAnalyze() {
    if (!title.trim() || content.trim().length < 50) {
      Alert.alert("입력 확인", "제목과 여행 이야기(50자 이상)를 입력해주세요.");
      return;
    }

    setLoading(true);
    setLoadingMsg("AI가 여행을 분석하고 있어요...");

    try {
      const result = await analyzeTravel(title, content);
      setAnalysis(result);

      setLoadingMsg("Unsplash에서 이미지를 찾고 있어요...");
      const imgs = await searchPhotos(result.searchQuery, 9);
      setPhotos(imgs);
      setStep("images");
    } catch (e: any) {
      Alert.alert("오류", e.message ?? "분석 중 문제가 발생했어요.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSave() {
    if (!analysis || !selectedPhoto) return;

    setLoading(true);
    setLoadingMsg("저장 중...");

    try {
      await saveStory({
        id: Crypto.randomUUID(),
        title,
        content,
        country: analysis.country,
        city: analysis.city,
        place: analysis.place,
        mood: analysis.mood,
        summary: analysis.summary,
        hashtags: analysis.hashtags,
        heroImage: selectedPhoto.urls.regular,
        heroImageThumb: selectedPhoto.urls.thumb,
        heroImageAlt: selectedPhoto.alt_description ?? title,
        createdAt: new Date().toISOString(),
      });
      router.back();
    } catch (e: any) {
      Alert.alert("오류", e.message ?? "저장 중 문제가 발생했어요.");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator color={COLORS.primary} size="large" />
        <Text style={styles.loadingText}>{loadingMsg}</Text>
      </View>
    );
  }

  if (step === "images") {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.stepHeader}>
          <Pressable onPress={() => setStep("write")}>
            <Ionicons name="arrow-back" size={24} color={COLORS.text} />
          </Pressable>
          <Text style={styles.stepTitle}>이미지 선택</Text>
          <Pressable
            disabled={!selectedPhoto}
            onPress={() => selectedPhoto && setStep("preview")}
          >
            <Text
              style={[
                styles.stepAction,
                !selectedPhoto && styles.stepActionDisabled,
              ]}
            >
              다음
            </Text>
          </Pressable>
        </View>

        {analysis && (
          <View style={styles.analysisChips}>
            <Text style={styles.analysisCity}>
              {analysis.city}, {analysis.country}
            </Text>
            <Text style={styles.analysisMood}>{analysis.mood}</Text>
          </View>
        )}

        <ImagePickerGrid
          photos={photos}
          selectedId={selectedPhoto?.id ?? null}
          onSelect={setSelectedPhoto}
        />
      </SafeAreaView>
    );
  }

  if (step === "preview" && analysis && selectedPhoto) {
    return (
      <ScrollView style={styles.safe} contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={styles.stepHeader}>
          <Pressable onPress={() => setStep("images")}>
            <Ionicons name="arrow-back" size={24} color={COLORS.text} />
          </Pressable>
          <Text style={styles.stepTitle}>미리보기</Text>
          <Pressable onPress={handleSave}>
            <Text style={styles.stepAction}>저장</Text>
          </Pressable>
        </View>

        <HeroImage uri={selectedPhoto.urls.regular} alt={title} height={300} />

        <View style={styles.preview}>
          <Text style={styles.previewTitle}>{title}</Text>
          <Text style={styles.previewLocation}>
            {analysis.city}, {analysis.country}
          </Text>
          <Text style={styles.previewSummary}>{analysis.summary}</Text>
          <Text style={styles.previewContent}>{content}</Text>
          <View style={styles.tags}>
            {analysis.hashtags.slice(0, 6).map((tag) => (
              <Text key={tag} style={styles.tag}>
                #{tag}
              </Text>
            ))}
          </View>
        </View>
      </ScrollView>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.safe}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <SafeAreaView style={styles.safe}>
        <ScrollView
          contentContainerStyle={styles.form}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.formLabel}>여행 제목</Text>
          <TextInput
            style={styles.input}
            placeholder="예) 노을 지는 리스본의 골목길"
            placeholderTextColor={COLORS.textSecondary}
            value={title}
            onChangeText={setTitle}
            returnKeyType="next"
          />

          <Text style={styles.formLabel}>
            여행 이야기{" "}
            <Text style={styles.counter}>({content.length}자)</Text>
          </Text>
          <TextInput
            style={[styles.input, styles.textarea]}
            placeholder="여행지에서 있었던 이야기를 300~500자로 자유롭게 작성해주세요..."
            placeholderTextColor={COLORS.textSecondary}
            value={content}
            onChangeText={setContent}
            multiline
            textAlignVertical="top"
          />

          <Pressable style={styles.analyzeBtn} onPress={handleAnalyze}>
            <Ionicons name="sparkles" size={18} color="#fff" />
            <Text style={styles.analyzeBtnText}>AI 이미지 찾기</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.background,
    gap: 16,
  },
  loadingText: {
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: "center",
  },
  stepHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.card,
  },
  stepTitle: { fontSize: 16, fontWeight: "700", color: COLORS.text },
  stepAction: { fontSize: 16, fontWeight: "700", color: COLORS.primary },
  stepActionDisabled: { color: COLORS.border },
  analysisChips: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  analysisCity: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.primary,
  },
  analysisMood: {
    fontSize: 13,
    color: COLORS.textSecondary,
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  form: { padding: 20, gap: 8, paddingBottom: 40 },
  formLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.text,
    marginTop: 12,
    marginBottom: 4,
  },
  counter: { fontWeight: "400", color: COLORS.textSecondary },
  input: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: COLORS.text,
  },
  textarea: { height: 200, lineHeight: 22 },
  analyzeBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 16,
    marginTop: 16,
    gap: 8,
  },
  analyzeBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  preview: { padding: 20 },
  previewTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: COLORS.text,
    marginBottom: 6,
  },
  previewLocation: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.primary,
    marginBottom: 12,
  },
  previewSummary: {
    fontSize: 15,
    color: COLORS.textSecondary,
    fontStyle: "italic",
    lineHeight: 22,
    marginBottom: 16,
    padding: 12,
    backgroundColor: COLORS.primaryLight,
    borderRadius: 10,
  },
  previewContent: {
    fontSize: 15,
    color: COLORS.text,
    lineHeight: 24,
    marginBottom: 20,
  },
  tags: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  tag: {
    fontSize: 13,
    color: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    fontWeight: "600",
  },
});
