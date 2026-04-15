import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';

const { width, height } = Dimensions.get('window');

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const t = setTimeout(() => navigation.replace('Login'), 2800);
    return () => clearTimeout(t);
  }, []);

  return (
    <View style={styles.container}>
      {/* Starfield-like dots */}
      <LinearGradient
        colors={['#0D0B08', '#1A1208', '#0D0B08']}
        style={StyleSheet.absoluteFill}
      />
      {/* Gold glow at top */}
      <LinearGradient
        colors={['rgba(201,168,76,0.25)', 'transparent']}
        style={[StyleSheet.absoluteFill, { height: height * 0.45 }]}
      />

      {/* Stars */}
      {STARS.map((s, i) => (
        <View key={i} style={[styles.star, { left: s.x, top: s.y, width: s.size, height: s.size, opacity: s.op }]} />
      ))}

      {/* City skyline glow */}
      <LinearGradient
        colors={['transparent', 'rgba(201,168,76,0.12)', 'rgba(201,168,76,0.08)', 'transparent']}
        style={styles.cityGlow}
      />

      {/* City silhouette */}
      <View style={styles.cityRow}>
        {BUILDINGS.map((b, i) => (
          <LinearGradient key={i}
            colors={['rgba(201,168,76,0.15)', 'rgba(201,168,76,0.05)']}
            style={[styles.building, { width: b.w, height: b.h, marginHorizontal: b.gap }]}
          />
        ))}
      </View>

      {/* Reflection */}
      <LinearGradient
        colors={['rgba(201,168,76,0.06)', 'transparent']}
        style={styles.reflection}
      />

      {/* Branding */}
      <View style={styles.brand}>
        <Text style={styles.title}>MtaaConnect</Text>
        <View style={styles.divider} />
        <Text style={styles.subtitle}>Connecting Kenyans Abroad</Text>
      </View>
    </View>
  );
}

// Deterministic stars
const STARS = Array.from({ length: 60 }, (_, i) => ({
  x: ((i * 137.5) % 100) + '%',
  y: ((i * 89.3) % 60) + '%',
  size: (i % 3) + 1,
  op: 0.2 + (i % 5) * 0.12,
}));

const BUILDINGS = [
  { w: 18, h: 90, gap: 2 }, { w: 24, h: 120, gap: 1 }, { w: 14, h: 70, gap: 2 },
  { w: 30, h: 160, gap: 1 }, { w: 20, h: 100, gap: 2 }, { w: 40, h: 200, gap: 0 },
  { w: 22, h: 110, gap: 1 }, { w: 16, h: 80, gap: 2 }, { w: 28, h: 140, gap: 1 },
  { w: 18, h: 95, gap: 2 }, { w: 26, h: 130, gap: 1 }, { w: 14, h: 65, gap: 2 },
];

const styles = StyleSheet.create({
  container: {
    flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center',
  },
  star: { position: 'absolute', borderRadius: 10, backgroundColor: colors.gold },
  cityGlow: {
    position: 'absolute', bottom: height * 0.2, left: 0, right: 0, height: 120,
  },
  cityRow: {
    position: 'absolute', bottom: height * 0.22,
    flexDirection: 'row', alignItems: 'flex-end', paddingHorizontal: 20,
  },
  building: { borderTopLeftRadius: 2, borderTopRightRadius: 2 },
  reflection: {
    position: 'absolute', bottom: 0, left: 0, right: 0, height: height * 0.22,
  },
  brand: { alignItems: 'center', gap: 8, marginBottom: 40 },
  title: {
    fontSize: 48, fontWeight: '700', fontStyle: 'italic',
    color: colors.gold, letterSpacing: 1,
    textShadowColor: 'rgba(201,168,76,0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 15,
  },
  divider: { width: 120, height: 1.5, backgroundColor: colors.gold, opacity: 0.5 },
  subtitle: { color: colors.textSecondary, fontSize: 16, letterSpacing: 0.5 },
});
