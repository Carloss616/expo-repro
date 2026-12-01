import { Link, Stack, useLocalSearchParams } from 'expo-router';
import { Platform, Pressable, ScrollView, StyleSheet, Text } from 'react-native';

const DEEP_LINK = '/issues/router-anchor-params/detail/1';
const STEPS = [
  `1. Open ${DEEP_LINK} as a fresh page load on web: the button below does it.`,
  '2. The detail screen opens with this screen under it, from unstable_settings.anchor.',
  '3. Press back.',
];
const EXPECTED =
  'Expected: this screen has no params, as it does after an in-app push and back. Actual: it shows { id: "1" }, the detail\'s route param, and the URL becomes /issues/router-anchor-params?id=1.';

export default function AnchorScreen() {
  const params = useLocalSearchParams();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Stack.Screen options={{ title: 'Anchor params' }} />
      {STEPS.map((step) => (
        <Text key={step} style={styles.text}>
          {step}
        </Text>
      ))}
      <Text style={styles.text}>{EXPECTED}</Text>

      <Text style={styles.label}>{"This screen's useLocalSearchParams()"}</Text>
      <Text style={styles.code}>
        {JSON.stringify(params)}
      </Text>

      {Platform.OS === 'web' && (
        <Pressable style={styles.button} onPress={() => window.location.assign(DEEP_LINK)}>
          <Text style={styles.buttonText}>Load the deep link (fresh page load)</Text>
        </Pressable>
      )}
      <Link href={DEEP_LINK} asChild>
        <Pressable style={styles.secondary}>
          <Text style={styles.buttonText}>Push the same link in-app (works)</Text>
        </Pressable>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12 },
  text: { fontSize: 15 },
  label: { marginTop: 8, fontSize: 13, color: '#6b6b70', textTransform: 'uppercase' },
  code: { fontFamily: Platform.select({ ios: 'Menlo', default: 'monospace' }), fontSize: 16 },
  button: { padding: 12, borderRadius: 10, backgroundColor: '#007aff', alignItems: 'center' },
  secondary: { padding: 12, borderRadius: 10, backgroundColor: '#8e8e93', alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16 },
});
