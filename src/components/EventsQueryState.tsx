import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

export function EventsLoadingView() {
  return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color="#2563eb" />
      <Text style={styles.message}>Loading events</Text>
    </View>
  );
}

type EventsErrorViewProps = {
  message: string;
  onRetry: () => void;
};

export function EventsErrorView({ message, onRetry }: EventsErrorViewProps) {
  return (
    <View style={styles.center}>
      <Text style={styles.errorTitle}>Could not load events</Text>
      <Text style={styles.errorDetail}>{message}</Text>
      <Pressable
        onPress={onRetry}
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
      >
        <Text style={styles.buttonText}>Try again</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    backgroundColor: '#f9fafb',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },
  message: {
    fontSize: 16,
    color: '#374151',
    fontWeight: '500',
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
  },
  errorDetail: {
    fontSize: 15,
    color: '#dc2626',
    textAlign: 'center',
  },
  button: {
    minHeight: 44,
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#2563eb',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  buttonPressed: {
    opacity: 0.75,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});
