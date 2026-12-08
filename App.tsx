import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { BoodooProvider, Button, Card } from 'boodoo/react-native';

export default function App() {
  const [dark, setDark] = useState(false);

  return (
    <BoodooProvider theme={dark ? 'dark' : 'light'}>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style={dark ? 'light' : 'dark'} />
        <ScrollView contentContainerStyle={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>Boodoo React Native</Text>
            <Text style={styles.subtitle}>
              Native components powered by Boodoo design tokens.
            </Text>
          </View>

          <Card style={styles.card}>
            <Text style={styles.cardTitle}>Cross-Platform Tokens</Text>
            <Text style={styles.cardText}>
              Share colors, spacing, and typography between web and mobile.
            </Text>
          </Card>

          <Button
            title={dark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            onPress={() => setDark((prev) => !prev)}
          />
        </ScrollView>
      </SafeAreaView>
    </BoodooProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    padding: 20,
    gap: 16,
  },
  header: {
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.75,
  },
  card: {
    padding: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 6,
  },
  cardText: {
    fontSize: 14,
    opacity: 0.8,
  },
});
