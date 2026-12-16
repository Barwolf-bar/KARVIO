
import React, { useState } from 'react';
import {
  View, Text, TextInput, Pressable,
  StyleSheet, Alert
} from 'react-native';
import { router } from 'expo-router';
import { supabase } from '../../lib/supabase';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function login() {
    if (!email.trim() || !password) {
      Alert.alert('KARVIO', 'Bitte Zugangsdaten eingeben.');
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    setLoading(false);

    if (error) {
      Alert.alert('Anmeldung fehlgeschlagen', error.message);
      return;
    }

    router.replace('/');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>KARVIO 🐾</Text>
      <Text style={styles.subtitle}>Dein Fahrzeug. Dein Service.</Text>

      <Text style={styles.heading}>Willkommen zurück</Text>

      <TextInput
        style={styles.input}
        placeholder="E-Mail-Adresse"
        placeholderTextColor="#888"
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Passwort"
        placeholderTextColor="#888"
        secureTextEntry
        autoComplete="current-password"
        value={password}
        onChangeText={setPassword}
      />

      <Pressable
        style={styles.button}
        onPress={login}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Anmeldung läuft ...' : 'Anmelden'}
        </Text>
      </Pressable>

      <Pressable onPress={() => router.push('/(auth)/register')}>
        <Text style={styles.link}>Noch kein Konto? Registrieren</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#09090d',
    justifyContent: 'center',
    padding: 25,
  },
  logo: {
    color: '#ed62d5',
    fontSize: 38,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 3,
  },
  subtitle: {
    color: '#aaa',
    textAlign: 'center',
    marginBottom: 45,
  },
  heading: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 25,
  },
  input: {
    backgroundColor: '#171720',
    color: 'white',
    borderColor: '#633b70',
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#bd4bcf',
    borderRadius: 12,
    padding: 17,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  link: {
    color: '#ed75d9',
    textAlign: 'center',
    marginTop: 25,
  },
});
