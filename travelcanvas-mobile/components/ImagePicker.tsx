import {
  View,
  FlatList,
  Pressable,
  StyleSheet,
  Dimensions,
} from "react-native";
import { Image } from "expo-image";
import { UnsplashPhoto } from "@/types";

const { width } = Dimensions.get("window");
const ITEM_SIZE = (width - 32 - 8) / 3;

interface Props {
  photos: UnsplashPhoto[];
  selectedId: string | null;
  onSelect: (photo: UnsplashPhoto) => void;
}

export default function ImagePicker({ photos, selectedId, onSelect }: Props) {
  return (
    <FlatList
      data={photos}
      keyExtractor={(item) => item.id}
      numColumns={3}
      columnWrapperStyle={styles.row}
      contentContainerStyle={styles.container}
      renderItem={({ item }) => (
        <Pressable
          onPress={() => onSelect(item)}
          style={[styles.item, selectedId === item.id && styles.selected]}
        >
          <Image
            source={{ uri: item.urls.thumb }}
            style={styles.image}
            contentFit="cover"
            transition={150}
          />
          {selectedId === item.id && <View style={styles.overlay} />}
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 4,
  },
  row: {
    gap: 4,
    marginBottom: 4,
  },
  item: {
    width: ITEM_SIZE,
    height: ITEM_SIZE,
    borderRadius: 8,
    overflow: "hidden",
    borderWidth: 3,
    borderColor: "transparent",
  },
  selected: {
    borderColor: "#1a73e8",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(26,115,232,0.25)",
  },
});
