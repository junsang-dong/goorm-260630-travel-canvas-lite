import { Image } from "expo-image";
import { View, Text, StyleSheet } from "react-native";

interface Props {
  uri: string;
  alt?: string;
  height?: number;
}

export default function HeroImage({ uri, alt, height = 280 }: Props) {
  return (
    <View style={[styles.container, { height }]}>
      <Image
        source={{ uri }}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        accessibilityLabel={alt}
        transition={300}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: "#e2e8f0",
    overflow: "hidden",
  },
});
