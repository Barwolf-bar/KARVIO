
import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { supabase } from '../lib/supabase';

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function checkUser() {
      const { data: { session } } =
        await supabase.auth.getSession();

      if (!session) {
        if (active) router.replace('/(auth)/login');
        return;
      }

      const { data: profile, error } = await supabase
        .from('profiles')
        .select('account_type')
        .eq('id', session.user.id)
        .single();

      if (!active) return;

      if (error || !profile) {
        await supabase.auth.signOut();
        router.replace('/(auth)/login');
      } else if (profile.account_type === 'workshop') {
        router.replace('/(workshop)');
      } else if (profile.account_type === 'admin') {
        router.replace('/admin');
      } else {
        router.replace('/(customer)');
      }
    }

    checkUser().finally(() => {
      if (active) setLoading(false);
    });

    return () => { active = false; };
  }, []);

  return (
    <View style={{
      flex: 1,
      backgroundColor: '#09090d',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <ActivityIndicator color="#ed62d5" size="large" />
      <Text style={{ color: 'white', marginTop: 15 }}>
        KARVIO wird geladen ...
      </Text>
    </View>
  );
}
