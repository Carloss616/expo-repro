import { Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function OkHttpAwaitCrash() {
  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'OkHttp 5 await() crash' }} />
      <Text style={styles.text}>This repro is Android only: open it on an Android device or emulator.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  text: { fontSize: 15 },
});
