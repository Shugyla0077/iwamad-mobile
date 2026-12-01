import { StyleSheet, Text } from 'react-native';
import { useHolidays } from '../hooks/useHolidays';

type HolidayNoteProps = {
  date: string;
};

export function HolidayNote({ date }: HolidayNoteProps) {
  const year = Number(date.slice(0, 4));
  const { data, isPending, isError } = useHolidays(year);

  if (isPending) {
    return <Text style={styles.muted}>Checking holidays</Text>;
  }

  if (isError) {
    return <Text style={styles.error}>Holidays unavailable</Text>;
  }

  const holiday = data.find((item) => item.date === date);

  if (holiday) {
    return <Text style={styles.holiday}>Public holiday: {holiday.name}</Text>;
  }

  return <Text style={styles.muted}>Not a public holiday</Text>;
}

const styles = StyleSheet.create({
  muted: {
    fontSize: 15,
    color: '#6b7280',
  },
  error: {
    fontSize: 15,
    color: '#b91c1c',
  },
  holiday: {
    fontSize: 15,
    fontWeight: '600',
    color: '#b45309',
  },
});
