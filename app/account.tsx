import { useEffect, useState } from 'react';
import { Redirect } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../src/context/AuthContext';
import { signOutUser } from '../src/lib/auth';
import { decodeTokenPayload } from '../src/lib/jwt';

export default function AccountScreen() {
  const { user, status } = useAuth();
  const [expiresInMin, setExpiresInMin] = useState<number | null>(null);

  useEffect(() => {
    if (!user) {
      setExpiresInMin(null);
      return;
    }
    let active = true;
    user.getIdToken().then((token) => {
      if (!active) {
        return;
      }
      const payload = decodeTokenPayload(token);
      setExpiresInMin(Math.round((payload.exp * 1000 - Date.now()) / 60000));
    });
    return () => {
      active = false;
    };
  }, [user]);

  if (status === 'loading') {
    return (
      <View style={styles.center}>
        <Text style={styles.statusText}>Checking sign-in</Text>
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.container}
      contentInsetAdjustmentBehavior="automatic"
    >
      <Text style={styles.heading}>Signed in as {user.email}</Text>
      {expiresInMin !== null && (
        <Text style={styles.tokenText}>Token expires in {expiresInMin} min</Text>
      )}
      <Pressable
        onPress={() => signOutUser()}
        style={({ pressed }) => [styles.signOutButton, pressed && styles.buttonPressed]}
      >
        <Text style={styles.signOutButtonText}>Sign out</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  center: {
    flex: 1,
    backgroundColor: '#f9fafb',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  statusText: {
    fontSize: 16,
    color: '#374151',
    fontWeight: '500',
  },
  container: {
    padding: 24,
    gap: 14,
  },
  heading: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
  tokenText: {
    fontSize: 16,
    color: '#4b5563',
  },
  signOutButton: {
    minHeight: 44,
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#dc2626',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  signOutButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonPressed: {
    opacity: 0.75,
  },
});
