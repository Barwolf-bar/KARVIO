
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Card from './Card';
import { theme } from '../constants/theme';

type Props = {
  label: string;
  value: string;
  icon: string;
  detail?: string;
};

export default function StatCard({
  label,
  value,
  icon,
  detail,
}: Props) {
  return (
    <Card style={styles.card}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
      {detail ? <Text style={styles.detail}>{detail}</Text> : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 140,
  },
  icon: {
    fontSize: 24,
    marginBottom: 12,
  },
  value: {
    fontSize: 25,
    fontWeight: '900',
    color: theme.text,
  },
  label: {
    fontSize: 12,
    color: theme.muted,
    marginTop: 5,
  },
  detail: {
    fontSize: 11,
    color: theme.primary,
    marginTop: 8,
  },
});
