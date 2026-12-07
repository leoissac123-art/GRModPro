import { useRouter } from "expo-router";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const WEBSITE = "https://leoissac123-art.github.io/GRModPro/";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.topline}>
          <View style={styles.mark}><Text style={styles.markText}>G</Text></View>
          <Text style={styles.wordmark}>GRMODPRO</Text>
          <View style={styles.status}><View style={styles.dot} /><Text style={styles.statusText}>BETA</Text></View>
        </View>

        <View style={styles.hero}>
          <Text style={styles.eyebrow}>MINECRAFT BEDROCK · COMMUNITY ADD-ONS</Text>
          <Text style={styles.title}>Make your{"\n"}next world{"\n"}<Text style={styles.titleAccent}>different.</Text></Text>
          <Text style={styles.description}>
            Discover add-ons and texture packs with clear release and compatibility notes.
          </Text>
        </View>

        <View style={styles.actions}>
          <Pressable accessibilityRole="button" style={styles.primary} onPress={() => router.push("/discover")}>
            <Text style={styles.primaryText}>Explore add-ons</Text>
            <Text style={styles.arrow}>↗</Text>
          </Pressable>
          <Pressable accessibilityRole="link" style={styles.secondary} onPress={() => Linking.openURL(WEBSITE)}>
            <Text style={styles.secondaryText}>Open GrModPro website</Text>
          </Pressable>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerTitle}>A cleaner way to browse.</Text>
          <Text style={styles.footerText}>The mobile app is a separate native experience from the website.</Text>
          <Text style={styles.version}>GRMODPRO MOBILE · 1.0.0</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F5F5F5" },
  container: { flex: 1, paddingHorizontal: 25, paddingTop: 12, paddingBottom: 18, justifyContent: "space-between" },
  topline: { flexDirection: "row", alignItems: "center", gap: 10 },
  mark: { width: 34, height: 34, borderRadius: 10, backgroundColor: "#111111", alignItems: "center", justifyContent: "center" },
  markText: { color: "#FFFFFF", fontSize: 17, fontWeight: "800" },
  wordmark: { color: "#111111", fontSize: 12, fontWeight: "900", letterSpacing: 2.4 },
  status: { marginLeft: "auto", flexDirection: "row", alignItems: "center", gap: 6, borderWidth: 1, borderColor: "#D7D7D7", borderRadius: 30, paddingHorizontal: 10, paddingVertical: 6 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#C8102E" },
  statusText: { color: "#555555", fontSize: 9, fontWeight: "800", letterSpacing: 1.2 },
  hero: { marginTop: 36 },
  eyebrow: { color: "#777777", fontSize: 10, fontWeight: "800", letterSpacing: 1.6, marginBottom: 22 },
  title: { color: "#111111", fontSize: 54, lineHeight: 57, fontWeight: "800", letterSpacing: -2.8 },
  titleAccent: { color: "#C8102E" },
  description: { color: "#626262", fontSize: 16, lineHeight: 25, marginTop: 22, maxWidth: 330 },
  actions: { gap: 12, marginTop: 28 },
  primary: { minHeight: 58, borderRadius: 12, backgroundColor: "#111111", paddingHorizontal: 18, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  primaryText: { color: "#FFFFFF", fontSize: 15, fontWeight: "700" },
  arrow: { color: "#FFFFFF", fontSize: 21 },
  secondary: { minHeight: 54, borderRadius: 12, borderWidth: 1, borderColor: "#D6D6D6", alignItems: "center", justifyContent: "center", backgroundColor: "#FFFFFF" },
  secondaryText: { color: "#222222", fontSize: 14, fontWeight: "600" },
  footer: { borderTopWidth: 1, borderTopColor: "#DEDEDE", paddingTop: 18, marginTop: 38 },
  footerTitle: { color: "#171717", fontSize: 13, fontWeight: "700" },
  footerText: { color: "#777777", fontSize: 12, lineHeight: 18, marginTop: 5 },
  version: { color: "#999999", fontSize: 9, fontWeight: "700", letterSpacing: 1.4, marginTop: 22 }
});
