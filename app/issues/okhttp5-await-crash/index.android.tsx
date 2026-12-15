import { Stack } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import OkHttpAwait from '../../../modules/okhttp-await';

const STEPS = [
  "This app lifts OkHttp to 5.5.1 (okhttp-bom in modules/okhttp-await), as any app does that uses a library built on OkHttp 5. Expo and React Native build against 4.9.2.",
  "1. Tap the button. It runs expo-modules-core's Call.await() on an OkHttp 5 client and cancels the coroutine just before the response arrives, as when a screen unmounts while its request finishes (a cancelled @expo/ui Image load, for example).",
  '2. Watch logcat.',
];
const EXPECTED =
  'Expected: the late response is closed and nothing happens. Actual: the app crashes with NoClassDefFoundError: okhttp3.internal.Util, from the cancellation handler in OkHttpCoroutinesExtensions.kt.';

export default function OkHttpAwaitCrash() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Stack.Screen options={{ title: 'OkHttp 5 await() crash' }} />
      {STEPS.map((step) => (
        <Text key={step} style={styles.text}>
          {step}
        </Text>
      ))}
      <Text style={styles.text}>{EXPECTED}</Text>

      <Pressable style={styles.button} onPress={() => OkHttpAwait.awaitCancelledCall()}>
        <Text style={styles.buttonText}>Cancel a call as its response arrives</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12 },
  text: { fontSize: 15 },
  button: { padding: 12, borderRadius: 10, backgroundColor: '#007aff', alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16 },
});
