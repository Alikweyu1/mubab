import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

const ScorersScreen = () => (
  <ScrollView style={styles.tabContent} contentContainerStyle={{ padding: 15 }}>
    <Text style={styles.sectionTitle}>⚽ Top Scorers</Text>
    {[
      { rank: 1, name: 'Amani Mwangi', team: 'Stokes FC', goals: 5, initial: 'A' },
      { rank: 2, name: 'Kevin Otieno', team: 'Derby Stars', goals: 4, initial: 'K' },
    ].map((item) => (
      <View key={item.rank} style={styles.scorerCard}>
        <Text style={[styles.rankText, item.rank === 1 && { color: colors.gold }]}>{item.rank}</Text>
        <View style={styles.avatarCircle}><Text style={styles.avatarInitial}>{item.initial}</Text></View>
        <View style={styles.scorerInfo}>
          <Text style={styles.scorerName}>{item.name}</Text>
          <Text style={styles.scorerTeam}>{item.team}</Text>
        </View>
        <View style={styles.goalBadge}><Text style={styles.goalText}>⚽ {item.goals}</Text></View>
      </View>
    ))}
  </ScrollView>
);

const styles = StyleSheet.create({
  tabContent: { flex: 1, backgroundColor: '#0D0B08' },
  sectionTitle: { color: colors.gold, fontSize: 14, fontWeight: '700', marginVertical: 15 },
  scorerCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1A1712', padding: 15, borderRadius: 15, marginBottom: 12 },
  rankText: { color: '#888', fontSize: 16, fontWeight: '800', width: 25, textAlign: 'center' },
  avatarCircle: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#2A241A', justifyContent: 'center', alignItems: 'center', marginHorizontal: 12 },
  avatarInitial: { color: 'white', fontSize: 16, fontWeight: '700' },
  scorerInfo: { flex: 1 },
  scorerName: { color: 'white', fontSize: 15, fontWeight: '700' },
  scorerTeam: { color: '#888', fontSize: 11 },
  goalBadge: { backgroundColor: 'rgba(255, 215, 0, 0.1)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10 },
  goalText: { color: colors.gold, fontSize: 13, fontWeight: '800' },
});

export default ScorersScreen;