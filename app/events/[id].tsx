import { Link, Stack, useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ChatPanel } from '../../src/components/ChatPanel';
import { HolidayNote } from '../../src/components/HolidayNote';
import { useEvents } from '../../src/hooks/useEvents';

export default function EventDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, isPending, isError, error, refetch } = useEvents();

  if (isPending) {
    return (
      <>
        <Stack.Screen options={{ title: 'Event' }} />
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#2563eb" />
          <Text style={styles.statusText}>Loading events</Text>
        </View>
      </>
    );
  }

  if (isError) {
    return (
      <>
        <Stack.Screen options={{ title: 'Event' }} />
        <View style={styles.center}>
          <Text style={styles.errorTitle}>Could not load events</Text>
          <Text style={styles.errorMessage}>{error.message}</Text>
          <Pressable
            onPress={() => refetch()}
            style={({ pressed }) => [styles.retryButton, pressed && styles.buttonPressed]}
          >
            <Text style={styles.buttonText}>Try again</Text>
          </Pressable>
        </View>
      </>
    );
  }

  const event = data.find((item) => item.id === Number(id));

  if (!event) {
    return (
      <>
        <Stack.Screen options={{ title: 'Event not found' }} />
        <View style={styles.container}>
          <Text style={styles.title}>Event not found</Text>
          <Text style={styles.detail}>No event with id {id}.</Text>
          <Link href="/events" asChild>
            <Pressable style={styles.button}>
              <Text style={styles.buttonText}>Back to events</Text>
            </Pressable>
          </Link>
        </View>
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: event.title }} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>{event.title}</Text>
        <View style={styles.card}>
          <Text style={styles.detail}>Date: {event.date}</Text>
          <HolidayNote date={event.date} />
          <Text style={styles.detail}>Place: {event.place}</Text>
          <Text style={styles.detail}>Seats: {event.seats}</Text>
        </View>
        <ChatPanel eventId={event.id} eventTitle={event.title} />
        <Link href="/events" asChild>
          <Pressable style={styles.button}>
            <Text style={styles.buttonText}>Back to events</Text>
          </Pressable>
        </Link>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  scrollContent: {
    padding: 24,
    gap: 16,
  },
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    padding: 24,
    gap: 16,
  },
  center: {
    flex: 1,
    backgroundColor: '#f9fafb',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },
  statusText: {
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
  errorMessage: {
    fontSize: 15,
    color: '#b91c1c',
    textAlign: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    padding: 16,
    gap: 10,
  },
  detail: {
    fontSize: 17,
    color: '#374151',
  },
  button: {
    minHeight: 44,
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#2563eb',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  retryButton: {
    minHeight: 44,
    minWidth: 140,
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
