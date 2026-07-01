import { View, Text, StyleSheet, Pressable, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { COLORS, STORAGE_KEY } from "@/constants";
import { Ionicons } from "@expo/vector-icons";

export default function SettingsScreen() {
  function handleClear() {
    Alert.alert(
      "모든 기록 삭제",
      "저장된 모든 여행 기록이 삭제됩니다. 계속하시겠어요?",
      [
        { text: "취소", style: "cancel" },
        {
          text: "삭제",
          style: "destructive",
          onPress: () => AsyncStorage.removeItem(STORAGE_KEY),
        },
      ]
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>앱 정보</Text>
        <View style={styles.row}>
          <Ionicons name="information-circle-outline" size={20} color={COLORS.textSecondary} />
          <View style={styles.rowBody}>
            <Text style={styles.rowTitle}>TravelCanvas Mobile</Text>
            <Text style={styles.rowSub}>Version 1.0.0 MVP</Text>
          </View>
        </View>
        <View style={styles.row}>
          <Ionicons name="sparkles-outline" size={20} color={COLORS.textSecondary} />
          <View style={styles.rowBody}>
            <Text style={styles.rowTitle}>AI 엔진</Text>
            <Text style={styles.rowSub}>GPT-4o Mini + Unsplash API</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>데이터</Text>
        <Pressable style={[styles.row, styles.danger]} onPress={handleClear}>
          <Ionicons name="trash-outline" size={20} color="#ef4444" />
          <Text style={styles.dangerText}>모든 여행 기록 삭제</Text>
        </Pressable>
      </View>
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
  section: {
    marginTop: 24,
    marginHorizontal: 16,
    backgroundColor: COLORS.card,
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.textSecondary,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  rowBody: { flex: 1 },
  rowTitle: { fontSize: 15, fontWeight: "600", color: COLORS.text },
  rowSub: { fontSize: 13, color: COLORS.textSecondary, marginTop: 2 },
  danger: {},
  dangerText: { fontSize: 15, fontWeight: "600", color: "#ef4444" },
});
