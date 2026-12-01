import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

export default function DetailScreen() {
  const params = useLocalSearchParams();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: `Detail ${params.id}` }} />
      <Text style={styles.text}>Press back: the anchor screen under this one should have no params.</Text>
      <Text style={styles.code}>{JSON.stringify(params)}</Text>
      <Pressable style={styles.button} onPress={() => router.back()}>
        <Text style={styles.buttonText}>Back</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12 },
  text: { fontSize: 15 },
  code: { fontFamily: Platform.select({ ios: 'Menlo', default: 'monospace' }), fontSize: 16 },
  button: { padding: 12, borderRadius: 10, backgroundColor: '#007aff', alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16 },
});
