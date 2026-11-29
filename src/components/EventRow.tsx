import { Pressable, StyleSheet, Text, View } from 'react-native';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import Animated, {
  FadeIn,
  FadeOut,
  LinearTransition,
  ZoomIn,
} from 'react-native-reanimated';
import type { CampusEvent } from '../data/events';

type EventRowProps = {
  event: CampusEvent;
  saved: boolean;
  onPress: () => void;
  onToggleSaved: () => void;
};

export function EventRow({ event, saved, onPress, onToggleSaved }: EventRowProps) {
  return (
    <Animated.View entering={FadeIn} exiting={FadeOut} layout={LinearTransition}>
      <Swipeable
        friction={2}
        rightThreshold={60}
        renderRightActions={(_progress, _translation, swipeable) => (
          <Pressable
            onPress={() => {
              onToggleSaved();
              swipeable.close();
            }}
            style={[styles.action, saved && styles.actionUnsave]}
          >
            <Text style={styles.actionText}>{saved ? 'Unsave' : 'Save'}</Text>
          </Pressable>
        )}
      >
        <Pressable
          onPress={onPress}
          onLongPress={onToggleSaved}
          style={({ pressed }) => [
            styles.row,
            saved && styles.rowSaved,
            pressed && styles.rowPressed,
          ]}
        >
          <View style={styles.header}>
            <Text style={styles.title}>{event.title}</Text>
            {saved && (
              <Animated.Text entering={ZoomIn} style={styles.savedBadge}>
                ★ Saved
              </Animated.Text>
            )}
          </View>
          <Text style={styles.meta}>
            {event.date} · {event.place} · {event.seats} seats
          </Text>
        </Pressable>
      </Swipeable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 60,
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    justifyContent: 'center',
    gap: 4,
  },
  rowSaved: {
    borderColor: '#f59e0b',
    backgroundColor: '#fffbeb',
  },
  rowPressed: {
    backgroundColor: '#dbeafe',
    borderColor: '#93c5fd',
    opacity: 0.85,
  },
  action: {
    minHeight: 44,
    minWidth: 84,
    paddingHorizontal: 18,
    marginLeft: 8,
    borderRadius: 12,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionUnsave: {
    backgroundColor: '#6b7280',
  },
  actionText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    color: '#111827',
    flexShrink: 1,
  },
  savedBadge: {
    fontSize: 13,
    fontWeight: '700',
    color: '#b45309',
  },
  meta: {
    fontSize: 14,
    color: '#4b5563',
  },
});
