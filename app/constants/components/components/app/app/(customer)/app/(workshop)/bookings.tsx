
import React, { useCallback, useState } from 'react';
import {
  View, Text, ScrollView, Pressable,
  StyleSheet, ActivityIndicator
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { supabase } from '../../lib/supabase';
import Card from '../../components/Card';
import { theme } from '../../constants/theme';

export default function WorkshopBookings() {
  const [items, setItems] = useState<any[]>([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      setItems([]);
      setLoading(false);
      return;
    }

    const { data: workshop } = await supabase
      .from('workshops')
      .select('id')
      .eq('owner_id', user.id)
      .maybeSingle();

    if (!workshop) {
      setItems([]);
      setLoading(false);
      return;
    }

    let query = supabase
      .from('bookings')
      .select('id,starts_at,ends_at,status,notes,services(name)')
      .eq('workshop_id', workshop.id)
      .order('starts_at', { ascending: true });

    if (filter !== 'all') {
      query = query.eq('status', filter);
    }

    const { data } = await query;
    setItems(data || []);
    setLoading(false);
  }, [filter]);

  useFocusEffect(useCallback(() => {
    load();
  }, [load]));

  const filters = [
    ['all', 'Alle'],
    ['pending', 'Offen'],
    ['confirmed', 'Bestätigt'],
    ['completed', 'Erledigt'],
    ['cancelled', 'Storniert'],
  ];

  return (
    <ScrollView style={styles.screen}
      contentContainerStyle={styles.content}>

      <Text style={styles.logo}>KARVIO 🐾</Text>
      <Text style={styles.title}>Buchungen</Text>
      <Text style={styles.muted}>
        Verwalte deine Werkstatttermine.
      </Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.filters}>
          {filters.map(([key, label]) => (
            <Pressable key={key}
              onPress={() => setFilter(key)}
              style={[
                styles.filter,
                filter === key && styles.activeFilter,
              ]}>
              <Text style={[
                styles.filterText,
                filter === key && styles.activeText,
              ]}>
                {label}
              </Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      {loading ? (
        <ActivityIndicator color={theme.primary} />
      ) : items.length === 0 ? (
        <Card>
          <Text style={styles.cardTitle}>Keine Buchungen vorhanden</Text>
          <Text style={styles.muted}>
            Neue Buchungsanfragen erscheinen hier.
          </Text>
        </Card>
      ) : items.map(item => (
        <Card key={item.id} style={styles.booking}>
          <View style={styles.row}>
            <Text style={styles.cardTitle}>
              {item.services?.name || 'Service'}
            </Text>
            <Text style={styles.status}>{item.status}</Text>
          </View>

          <Text style={styles.muted}>
            {new Date(item.starts_at).toLocaleString('de-DE')}
          </Text>

          <Text style={styles.muted}>
            Ende: {new Date(item.ends_at).toLocaleString('de-DE')}
          </Text>

          {item.notes ? (
            <Text style={styles.notes}>Hinweis: {item.notes}</Text>
          ) : null}

          <Text style={styles.id}>
            Buchungsnummer: {item.id.slice(0, 8).toUpperCase()}
          </Text>
        </Card>
      ))}

      <Pressable style={styles.reload} onPress={load}>
        <Text style={styles.reloadText}>↻ Aktualisieren</Text>
      </Pressable>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.background },
  content: { padding: 20, paddingTop: 60, paddingBottom: 40 },
  logo: { color: theme.primary, fontSize: 23, fontWeight: '900' },
  title: {
    color: 'white', fontSize: 27,
    fontWeight: '900', marginTop: 20,
  },
  muted: { color: theme.muted, fontSize: 13, marginTop: 7 },
  filters: { flexDirection: 'row', gap: 9, marginVertical: 24 },
  filter: {
    borderWidth: 1, borderColor: theme.border,
    borderRadius: 20, paddingHorizontal: 15, paddingVertical: 10,
  },
  activeFilter: {
    backgroundColor: theme.secondary,
    borderColor: theme.secondary,
  },
  filterText: { color: theme.muted, fontSize: 12 },
  activeText: { color: 'white', fontWeight: 'bold' },
  booking: { marginBottom: 12 },
  row: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: { color: 'white', fontWeight: 'bold', fontSize: 15 },
  status: {
    color: theme.primary, fontSize: 11,
    textTransform: 'uppercase',
  },
  notes: { color: 'white', marginTop: 12, fontSize: 13 },
  id: { color: '#777', fontSize: 10, marginTop: 12 },
  reload: { alignItems: 'center', padding: 15 },
  reloadText: { color: theme.primary },
});
