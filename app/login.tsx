import { useState } from 'react';
import { router } from 'expo-router';
import { FirebaseError } from 'firebase/app';
import { Pressable, ScrollView, StyleSheet, Text, TextInput } from 'react-native';
import { authErrorMessage, signIn, signUp } from '../src/lib/auth';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(action: typeof signIn) {
    setError('');
    setBusy(true);
    try {
      await action(email, password);
      if (router.canGoBack()) {
        router.back();
      } else {
        router.replace('/account');
      }
    } catch (e) {
      setError(authErrorMessage(e instanceof FirebaseError ? e.code : ''));
    } finally {
      setBusy(false);
    }
  }

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.container}
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
    >
      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="Email"
        placeholderTextColor="#9ca3af"
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="email-address"
        style={styles.input}
      />
      <TextInput
        value={password}
        onChangeText={setPassword}
        placeholder="Password"
        placeholderTextColor="#9ca3af"
        secureTextEntry
        style={styles.input}
      />
      {error !== '' && <Text style={styles.error}>{error}</Text>}
      <Pressable
        onPress={() => submit(signIn)}
        disabled={busy}
        style={({ pressed }) => [
          styles.primaryButton,
          busy && styles.buttonDisabled,
          pressed && !busy && styles.buttonPressed,
        ]}
      >
        <Text style={styles.primaryButtonText}>Sign in</Text>
      </Pressable>
      <Pressable
        onPress={() => submit(signUp)}
        disabled={busy}
        style={({ pressed }) => [
          styles.secondaryButton,
          busy && styles.buttonDisabled,
          pressed && !busy && styles.buttonPressed,
        ]}
      >
        <Text style={styles.secondaryButtonText}>Create account</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  container: {
    padding: 24,
    gap: 14,
  },
  input: {
    minHeight: 44,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#d1d5db',
    fontSize: 16,
    color: '#111827',
  },
  error: {
    fontSize: 15,
    color: '#dc2626',
    fontWeight: '500',
  },
  primaryButton: {
    minHeight: 44,
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#2563eb',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    minHeight: 44,
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#e5e7eb',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    color: '#111827',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonPressed: {
    opacity: 0.75,
  },
  buttonDisabled: {
    opacity: 0.4,
  },
});
