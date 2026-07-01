import AsyncStorage from "@react-native-async-storage/async-storage";
import { Story } from "@/types";
import { STORAGE_KEY } from "@/constants";

export async function loadStories(): Promise<Story[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  return JSON.parse(raw) as Story[];
}

export async function saveStory(story: Story): Promise<void> {
  const stories = await loadStories();
  const updated = [story, ...stories];
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

export async function deleteStory(id: string): Promise<void> {
  const stories = await loadStories();
  const updated = stories.filter((s) => s.id !== id);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

export async function updateStory(updated: Story): Promise<void> {
  const stories = await loadStories();
  const next = stories.map((s) => (s.id === updated.id ? updated : s));
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}
