import React from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';

const FixturesScreen = () => (
  <ScrollView style={styles.tabContent} contentContainerStyle={{ padding: 15 }}>
    <Text style={styles.sectionTitle}>🔥 Today's Matches</Text>
    <LinearGradient colors={['#1a6b3d', '#0D0B08']} style={styles.liveCard}>
      <View style={styles.liveBadge}><Text style={styles.liveText}>● LIVE</Text></View>
      <View style={styles.scoreRow}>
        <View style={styles.teamInfo}>
          <View style={styles.teamLogo}><Text style={{fontSize: 20}}>🇰🇪</Text></View>
          <Text style={styles.teamName}>Stokes FC</Text>
        </View>
        <View style={styles.scoreInfo}>
          <Text style={styles.scoreText}>2 — 1</Text>
          <Text style={styles.matchTime}>62'</Text>
        </View>
        <View style={styles.teamInfo}>
          <View style={styles.teamLogo}><Text style={{fontSize: 20}}>🌊</Text></View>
          <Text style={styles.teamName}>Manchester Bay</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.watchBtn}><Text style={styles.watchText}>Watch Updates</Text></TouchableOpacity>
    </LinearGradient>

    <Text style={styles.sectionTitle}>📅 Upcoming Matches</Text>
    <View style={styles.fixtureItem}>
       <View style={styles.fixtureTop}>
          <Text style={styles.fixtureTeam}>🇰🇪 Stokes FC</Text>
          <Text style={styles.fixtureTime}>Sat, 5:00 PM</Text>
       </View>
       <View style={styles.fixtureBottom}>
          <View style={styles.friendlyBadge}><Text style={styles.friendlyText}>Friendly</Text></View>
          <TouchableOpacity style={styles.viewMatchBtn}><Text style={styles.viewMatchText}>View Match</Text></TouchableOpacity>
       </View>
    </View>
  </ScrollView>
);

const styles = StyleSheet.create({
  tabContent: { flex: 1, backgroundColor: '#0D0B08' },
  sectionTitle: { color: colors.gold, fontSize: 14, fontWeight: '700', marginVertical: 15 },
  liveCard: { borderRadius: 15, padding: 20, alignItems: 'center', marginBottom: 20 },
  liveBadge: { backgroundColor: '#FF3B30', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4, marginBottom: 10 },
  liveText: { color: 'white', fontSize: 10, fontWeight: '900' },
  scoreRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%' },
  teamInfo: { alignItems: 'center', flex: 1 },
  teamLogo: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.1)', justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  teamName: { color: 'white', fontSize: 12, fontWeight: '600' },
  scoreInfo: { alignItems: 'center', flex: 1 },
  scoreText: { color: 'white', fontSize: 32, fontWeight: '800' },
  matchTime: { color: colors.gold, fontSize: 12, fontWeight: '600' },
  watchBtn: { marginTop: 15, backgroundColor: 'rgba(255,255,255,0.1)', paddingHorizontal: 25, paddingVertical: 8, borderRadius: 20 },
  watchText: { color: 'white', fontSize: 12, fontWeight: '600' },
  fixtureItem: { backgroundColor: '#1A1712', padding: 15, borderRadius: 12, marginBottom: 12 },
  fixtureTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  fixtureTeam: { color: 'white', fontSize: 14, fontWeight: '600' },
  fixtureTime: { color: '#888', fontSize: 12 },
  fixtureBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  friendlyBadge: { backgroundColor: 'rgba(255, 215, 0, 0.1)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  friendlyText: { color: colors.gold, fontSize: 10, fontWeight: '700' },
  viewMatchBtn: { borderBottomWidth: 1, borderBottomColor: colors.gold },
  viewMatchText: { color: colors.gold, fontSize: 12, fontWeight: '600' },
});

export default FixturesScreen;