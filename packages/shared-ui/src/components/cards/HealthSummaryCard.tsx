import React from 'react';
import {View, Text, Pressable, StyleSheet} from 'react-native';

interface HealthSummaryCardProps {
  nextShotName: string;
  daysLeft: number;
  progress: number;
  dueDate: string;
}

export function HealthSummaryCard({nextShotName, daysLeft, progress, dueDate}: HealthSummaryCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.title}>Next Shot Due</Text>
        <View style={styles.pill}>
          <Text style={styles.pillText}>{daysLeft} DAYS LEFT</Text>
        </View>
      </View>
      <Text style={styles.shot}>{nextShotName}</Text>
      <View style={styles.track}>
        <View style={[styles.fill, {width: `${Math.max(0, Math.min(progress, 100))}%`}]} />
      </View>
      <Text style={styles.due}>Due: {dueDate}</Text>
      <Pressable style={styles.button}>
        <Text style={styles.buttonText}>Book Appointment</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {backgroundColor: '#FFFFFF', borderRadius: 20, padding: 18},
  row: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'},
  title: {fontFamily: 'Poppins-Medium', fontSize: 14, color: '#6B7280'},
  pill: {backgroundColor: '#FFE7D1', borderRadius: 14, paddingHorizontal: 10, paddingVertical: 4},
  pillText: {fontFamily: 'Poppins-SemiBold', color: '#FF7F1A', fontSize: 12},
  shot: {fontFamily: 'Poppins-Bold', color: '#111827', fontSize: 28, marginTop: 6},
  track: {height: 10, borderRadius: 8, backgroundColor: '#F3F4F6', marginTop: 16},
  fill: {height: 10, borderRadius: 8, backgroundColor: '#FF7F1A'},
  due: {marginTop: 10, fontFamily: 'Poppins-Medium', color: '#6B7280'},
  button: {marginTop: 16, height: 52, borderRadius: 28, backgroundColor: '#FF7F1A', justifyContent: 'center', alignItems: 'center'},
  buttonText: {fontFamily: 'Poppins-SemiBold', color: '#FFFFFF', fontSize: 22}
});
