import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const DISCOVER_URL = "https://leoissac123-art.github.io/GRModPro/discover.html";

export default function DiscoverScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.kicker}>GRMODPRO / DISCOVER</Text>
        <Text style={styles.title}>Find your next add-on.</Text>
        <Text style={styles.body}>
          The native catalog connection is the next development step. For now, open the live website catalog to browse the published listings and their release notes.
        </Text>
        <Pressable accessibilityRole="link" style={styles.button} onPress={() => Linking.openURL(DISCOVER_URL)}>
          <Text style={styles.buttonText}>Open add-on catalog ↗</Text>
        </Pressable>
        <Text style={styles.note}>Website and app remain separate projects. Downloads open from the official GrModPro website.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F5F5F5" },
  container: { flex: 1, padding: 26, justifyContent: "center" },
  kicker: { color: "#C8102E", fontSize: 10, fontWeight: "800", letterSpacing: 1.8, marginBottom: 18 },
  title: { color: "#111111", fontSize: 36, lineHeight: 40, fontWeight: "800", letterSpacing: -1.5 },
  body: { color: "#626262", fontSize: 15, lineHeight: 24, marginTop: 18 },
  button: { backgroundColor: "#111111", borderRadius: 12, minHeight: 56, alignItems: "center", justifyContent: "center", marginTop: 28 },
  buttonText: { color: "#FFFFFF", fontSize: 14, fontWeight: "700" },
  note: { color: "#888888", fontSize: 12, lineHeight: 18, marginTop: 22 }
});
