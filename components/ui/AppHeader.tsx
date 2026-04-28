import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function AppHeader() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.headerContainer, { paddingTop: 10 }]}>
      <View style={styles.logoRow}>
        {/* The Image component replaces the Zap icon */}
        <Image 
          source={require('../../assets/images/icon.png')} 
          style={styles.logoImage}
          resizeMode="contain"
        />
        <Text style={styles.logoText}>TOKUSATSU</Text>
      </View>
      <View style={styles.line} />
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    // Changed to transparent so it doesn't hide your background wallpaper
    backgroundColor: 'transparent', 
    paddingHorizontal: 5,
    paddingBottom: 5,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logoImage: {
    width: 80, // Adjusted size to fit the aesthetic
    height: 50,
    borderRadius: 8,
  },
  logoText: {
    color: '#f8fafc',
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 4,
    fontFamily: 'SpaceMono',
    textShadowColor: 'rgba(99, 102, 241, 0.5)', // Subtle neon glow
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  line: {
    height: 1,
    backgroundColor: 'rgba(30, 41, 59, 0.5)', // Semi-transparent line
    marginTop: 12,
    width: '100%',
  },
});